"use client";

import dynamic from "next/dynamic";

const GameOfLifeCanvas = dynamic(
    () => import("@/components/GameOfLifeCanvas"),
    { ssr: false }
);

export default function GameOfLifeBg() {
    return <GameOfLifeCanvas opacity={0.07} cellSize={16} isManualOverride />;
}
