import reading from "@/lib/reading.json";
import CacheDemo from "./CacheDemo";
import { AttentionSketch, BatchSketch, MemoryWall } from "./sketches";

export function Paging() {
  return (
    <>
      <p>First of all, to understand <a href={reading[0].url}>this paper</a>, we have to set the stage.</p>
      <p>
        We already have a trained LLM. You open a chat, type in a question, hit
        enter and wait for the answer to show up, one token at a time. That part
        is called <strong>inference</strong>. Most of our interaction with LLMs
        happens on this side of things, and there’s an entire field dedicated to
        making it faster and cheaper.
      </p>
      <p>
        Now say you’re the one serving this model. I ask you for the capital of
        France. Someone else pastes their entire backend into the chat and asks
        you to debug it. Both requests land on the same GPU.
      </p>
      <p className="ink">How much memory do you set aside for each of us?</p>
      <p>
        You know how long my question is. Good luck figuring out how long the
        answer is going to be. Keep that in mind. We’ll come back to it.
      </p>

      <h2><mark>What do I mean by “memory bound”?</mark></h2>
      <p>
        See, if I ask you to multiply two matrices, you need to do two things.
        Get the numbers to the units doing the math, and then actually do the
        math. Whichever one takes longer sets a limit on how fast you can go.
        That’s what I mean by <strong>bound</strong>.
      </p>
      <p>
        If the GPU is busy doing math and you could really use more of those
        units, you’re compute bound. If those units keep waiting for data to
        arrive, you’re memory bandwidth bound.
      </p>
      <p>
        And if you’ve ever taken an introductory course in computer architecture,
        you probably know which of the two has been a pain in the ass for years.
      </p>
      <MemoryWall />
      <p>
        Look at how far apart those lines get. In the period the authors
        studied, peak compute roughly tripled every two years. The rate at which
        you could move data out of DRAM grew by about 1.6× in the same time.
      </p>
      <p>
        When the model first reads a long prompt, it can do a lot of math
        in parallel. This phase, called <strong>prefill</strong>, can be compute
        bound. Then comes <strong>decode</strong>. To generate one more token for
        a single user, you can end up reading gigabytes of model weights for
        very little math per byte. Now bandwidth starts to hurt.
      </p>
      <p>
        There’s another way memory can screw you over. Say you have the
        bandwidth, but there’s nowhere left to put the next user’s data.
        That’s a <strong>capacity</strong> problem. This is where the paper comes in.
      </p>

      <h2><mark>Okay, what exactly is a KV cache?</mark></h2>
      <p>
        Let’s go back to my question. Say the prompt is “The capital of France
        is” and the model generates “Paris”. Now it has to figure out what
        comes after “Paris”. For simplicity, let’s pretend each word is one token.
      </p>
      <p>
        Zoom into one attention head in one layer. When we feed “Paris” back
        in, the head takes the numbers representing that token and multiplies
        them by three learned matrices. Out come three lists of numbers called
        the <strong>query</strong>, <strong>key</strong> and <strong>value</strong>.
      </p>
      <p>
        Think of the query as “what am I looking for?”, the key as “what do I
        have that might match?” and the value as “here’s the information you
        can take from me.”
      </p>
      <AttentionSketch />
      <p>
        The query for “Paris” gets compared with every key up to and including
        its own. We scale those scores and run them through softmax to get
        weights that add up to one. If “France” gets a weight of 0.4, then
        0.4 times the value vector for “France” goes into the sum for this head.
        Repeat that for every token and add it all up.
      </p>
      <p>
        Now here’s the fun part. Did anything about the earlier representation of “France” change when we
        added “Paris”? In a causal model, “France” couldn’t look ahead at
        “Paris” in the first place. Its key and value are exactly what they
        were a step ago. So why the hell would we calculate them again?
      </p>
      <p>
        We save those keys and values across the layers. That’s the
        <strong> KV cache</strong>. The next token brings its own query, so
        we can let the old query go. We still have to read the cached keys
        and values to do attention.
      </p>

      <h2><mark>How big can two vectors possibly get?</mark></h2>
      <p>
        Take OPT-13B, one of the models in the paper. Each layer has 40 heads,
        each head has 128 numbers per key and another 128 per value, and
        there are 40 layers. At two bytes per number in FP16, here’s the bill
        for <em>one token</em>.
      </p>
      <figure>
        <div className="sketch">
          <div>2 × 40 heads × 128 numbers</div>
          <div>× 40 layers × 2 bytes</div>
          <div className="mt-3"><mark>819,200 bytes per token</mark></div>
          <div className="ink mt-3">2,048 tokens → 1.56 GiB</div>
        </div>
        <figcaption>The first 2 counts K and V. The last 2 is the size of one FP16 number. The bill changes with the model.</figcaption>
      </figure>
      <p>
        That’s one request. Put ten such full-length requests on the GPU and
        you’re at about 15.6 GiB for the cache alone. We haven’t even counted
        the model weights yet.
      </p>

      <h2><mark>Why serve ten people together anyway?</mark></h2>
      <p>
        See, you and I are using the same model. If the GPU has already gone
        through the trouble of fetching a chunk of its weights, it might as
        well use that chunk for both of us while it’s handy. Group a bunch
        of requests together and you get a <strong>batch</strong>.
      </p>
      <p>
        You care about how long you wait for your answer. That’s latency.
        Whoever is paying for the GPU also cares about how many requests it
        can finish per second. That’s throughput. Batching helps with the
        second one. Waiting around for a batch to fill can hurt the first.
      </p>
      <BatchSketch />
      <p>
        In a fixed batch, I get my “Paris” and I’m done. The guy debugging his
        backend is still going strong. If we wait for the entire batch to
        finish before admitting anyone else, my spot sits empty.
      </p>
      <p>
        So check who’s done after every step. Kick me out, bring in the next
        person and keep the debugging request going. That’s <strong>continuous
        batching</strong>. The <a href="https://www.usenix.org/conference/osdi22/presentation/yu">Orca paper</a>{" "}
        calls this scheduling one iteration at a time.
      </p>
      <p>
        Great. C can take my place. <em>Where are you going to put C’s KV cache?</em>
      </p>

      <h2><mark>Free memory, and still no room</mark></h2>
      <p>
        Say we reserve space for 2,048 tokens for my tiny geography question
        because that’s how long the sequence <em>could</em> get. While I’m
        using six spots, 2,042 are sitting there waiting for a very long
        explanation of Paris. Nobody else gets to use them. That’s waste
        inside my allocation, or <strong>internal fragmentation</strong>.
      </p>
      <p>
        Fine, reserve less. Now requests finish at different times and leave
        holes all over GPU memory. Say there’s room for four tokens here
        and another four over there. Someone needs six spots in a row.
        You have eight free and you still can’t fit six. That’s
        <strong> external fragmentation</strong>.
      </p>
      <p>
        This gets pretty ridiculous. In Figure 2 of the paper, the authors
        found that only <strong>20.4% to 38.2%</strong> of the KV cache space
        in the systems they profiled actually held token data.
      </p>

      <h2><mark>Wait, didn’t we do this in OS?</mark></h2>
      <p>
        When you allocate an array in a program, you get to pretend the
        whole thing sits in one neat stretch of memory. The OS and hardware
        quietly map its virtual pages to physical frames that can be all
        over the place.
      </p>
      <p>
        The authors basically went, “Why can’t we do the same thing with
        the KV cache?” And that’s how we get <strong>PagedAttention</strong>.
        The serving engine they built around this idea is{" "}
        <a href="https://github.com/vllm-project/vllm">vLLM</a>.
      </p>
      <p>
        The trick is to separate the order of the tokens from their
        physical addresses in GPU memory. In OS terms, each sequence gets
        its own virtual address space. Here we’ll call its pages
        <strong> logical blocks</strong>. The chunks of GPU memory that
        actually hold the keys and values are the <strong>physical blocks</strong>.
      </p>
      <p>
        Let’s go back to “The capital of France is Paris”. Each word
        below stands for its cached keys and values. We’ll use
        blocks of four tokens each and number the physical slots from 1.
      </p>
      <p>
        “The capital of France” fills slot 3. “is Paris” goes into slot 1.
        How do we remember which came first? Give this request a tiny list called a
        <strong> block table</strong>. Write down [3, 1].
      </p>
      <p className="ink">Add “in Western Europe” one word at a time. Watch when the table actually changes.</p>
      <CacheDemo />
      <p>
        “in” and “Western” fill the two empty spots in slot 1. When we get
        to “Europe”, we grab slot 2. Our table now reads [3, 1, 2]. We didn’t
        have to move any of the earlier words’ keys or values.
      </p>
      <h2><mark>How does attention find “France”?</mark></h2>
      <p>
        “France” was our fourth token. Count from zero and its index is
        3. Divide 3 by our block size of 4. The quotient is 0, so look up
        the first entry in the table. It says slot 3. The remainder is 3,
        so go to the fourth position in that slot. There’s “France”.
      </p>
      <p>
        For “is”, the index is 4. Same math gives us the second entry in the
        table and offset 0. We’ve jumped all the way back to slot 1 just
        by moving one token forward.
      </p>
      <p>
        vLLM manages that table for each sequence. The GPU code that runs
        attention uses it to find the blocks, score the keys and mix the values
        across the whole sequence. The model still sees the same history.
        We’ve changed where that history lives.
      </p>
      <p>
        There’s still some waste. After “Europe”, we have three empty spots at
        the end. With four tokens per block, that’s the most we can waste
        in the last block of a sequence. Compare that with the 2,042 spots
        we were holding for my six tokens earlier.
      </p>
      <p>
        And say you ask for two possible answers to the same prompt. Both
        sequences can point to the same prompt blocks. If one needs to write
        into a partially filled block they share, vLLM first gives it a
        private copy. Yep, <strong>copy-on-write</strong> from OS shows up here too.
      </p>

      <h2><mark>So did I get “Paris” any faster?</mark></h2>
      <p>
        If I’m the only person on the server, saving those slots might do
        absolutely nothing for my wait time. But remember C, who was stuck
        in the queue? If C’s cache now fits, C can start while that backend
        is still being debugged. That’s where someone can actually feel
        the difference.
      </p>
      <p>
        In their 2023 benchmarks, the authors reported <strong>2–4× the
        throughput at comparable latency</strong> against systems including
        FasterTransformer and Orca. Same GPU budget, more people getting
        their replies. Turns out the guy debugging his backend can use all that space we
        were saving for my 2,048-token essay on the capital of France.
      </p>
      <p>Original paper · <a href={reading[0].url}>{reading[0].title}</a> by {reading[0].author}</p>
    </>
  );
}
