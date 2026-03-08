"use client";

import React, { useRef, useEffect, useCallback, useState } from "react";

interface TetrisGameProps {
    opacity?: number;
    cellSize?: number;
    isManualOverride?: boolean;
    onInteractionChange?: (active: boolean) => void;
}

// ─── Constants ───────────────────────────────────────────────
// Grid size will be calculated dynamically based on canvas size
const COLORS = {
    // Enhanced tetromino colors
    ORANGE: '#FF6B35', // Vibrant orange-red
    GREEN: '#4ECDC4',  // Teal-green
    YELLOW: '#FFE66D', // Warm yellow
    PURPLE: '#A8E6CF', // Soft mint
    BLUE: '#88D8B0',   // Sea green
    RED: '#FF8B94',    // Coral red
    PINK: '#FFAAA5',   // Soft pink
    // UI colors
    GRID: '#1A1A1A',
    BACKGROUND: '#F4F0EA',
    WINDOW_FRAME: '#1A1A1A',
    TEXT: '#1A1A1A',
    // Flash colors
    FLASH_GREEN: '#39FF14',
    // UI accent colors
    BUTTON_PRIMARY: '#FF6B35',
    BUTTON_SUCCESS: '#4ECDC4',
    BUTTON_DANGER: '#FF8B94',
    BUTTON_SECONDARY: '#E5E5E5'
};

const SPEEDS = {
    SLOW: 800,
    NORMAL: 500,
    FAST: 200
};

// Grid size options
const GRID_SIZE_OPTIONS = [
    { name: 'FULL', scale: 1.0 },
    { name: 'LARGE', scale: 0.8 },
    { name: 'MEDIUM', scale: 0.6 },
    { name: 'SMALL', scale: 0.4 },
    { name: 'TINY', scale: 0.25 }
];

// ─── Tetromino Shapes ────────────────────────────────────────
const TETROMINOES = [
    // Standard I piece
    {
        shape: [
            [1, 1, 1, 1]
        ],
        color: COLORS.BLUE,
        name: 'I'
    },
    // Standard O piece
    {
        shape: [
            [1, 1],
            [1, 1]
        ],
        color: COLORS.YELLOW,
        name: 'O'
    },
    // Standard T piece
    {
        shape: [
            [0, 1, 0],
            [1, 1, 1]
        ],
        color: COLORS.PURPLE,
        name: 'T'
    },
    // Standard S piece
    {
        shape: [
            [1, 1, 0],
            [0, 1, 1]
        ],
        color: COLORS.GREEN,
        name: 'S'
    },
    // Standard Z piece
    {
        shape: [
            [0, 1, 1],
            [1, 1, 0]
        ],
        color: COLORS.RED,
        name: 'Z'
    },
    // Standard L piece
    {
        shape: [
            [1, 0, 0],
            [1, 1, 1]
        ],
        color: COLORS.ORANGE,
        name: 'L'
    },
    // Standard J piece
    {
        shape: [
            [0, 0, 1],
            [1, 1, 1]
        ],
        color: COLORS.BLUE,
        name: 'J'
    },
    // Additional variations for more variety
    // Plus/Cross piece
    {
        shape: [
            [0, 1, 0],
            [1, 1, 1],
            [0, 1, 0]
        ],
        color: COLORS.PINK,
        name: 'PLUS'
    },
    // Long Z piece
    {
        shape: [
            [1, 1, 0, 0],
            [0, 1, 1, 1]
        ],
        color: COLORS.RED,
        name: 'LONG_Z'
    },
    // Long S piece
    {
        shape: [
            [0, 0, 1, 1],
            [1, 1, 1, 0]
        ],
        color: COLORS.GREEN,
        name: 'LONG_S'
    },
    // U piece
    {
        shape: [
            [1, 0, 1],
            [1, 1, 1]
        ],
        color: COLORS.PURPLE,
        name: 'U'
    },
    // Corner piece
    {
        shape: [
            [1, 1],
            [1, 0],
            [1, 0]
        ],
        color: COLORS.ORANGE,
        name: 'CORNER'
    },
    // Small T
    {
        shape: [
            [1, 1, 1],
            [0, 1, 0]
        ],
        color: COLORS.YELLOW,
        name: 'T_FLIP'
    },
    // Y piece
    {
        shape: [
            [0, 1],
            [1, 1],
            [0, 1]
        ],
        color: COLORS.PINK,
        name: 'Y'
    },
    // Single block (rare)
    {
        shape: [
            [1]
        ],
        color: COLORS.BLUE,
        name: 'SINGLE'
    }
];

interface Piece {
    shape: number[][];
    color: string;
    x: number;
    y: number;
}

export default function TetrisGame({
    opacity = 0.07,
    cellSize = 24,
    isManualOverride = false,
    onInteractionChange,
}: TetrisGameProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [gameMode, setGameMode] = useState<'attract' | 'manual'>('attract');
    const [score, setScore] = useState(0);
    const [lines, setLines] = useState(0);
    const [level, setLevel] = useState(1);
    const [speed, setSpeed] = useState<'SLOW' | 'NORMAL' | 'FAST'>('NORMAL');
    const [gridSize, setGridSize] = useState<string>('FULL');
    const [showMessage, setShowMessage] = useState<string | null>(null);
    const [isMobile, setIsMobile] = useState(false);
    
    // Responsive cell size calculation
    const getResponsiveCellSize = useCallback(() => {
        if (typeof window === 'undefined') return cellSize;
        const width = window.innerWidth;
        if (width < 640) return Math.max(12, Math.floor(width / 25)); // Mobile
        if (width < 1024) return Math.max(16, Math.floor(width / 35)); // Tablet
        return cellSize; // Desktop
    }, [cellSize]);
    
    const gameStateRef = useRef<{
        grid: (string | null)[][];
        currentPiece: Piece | null;
        lastDropTime: number;
        lastRenderTime: number;
        animId: number;
        gameOver: boolean;
        lineFlashTime: number;
        flashingLines: number[];
        gridWidth: number;
        gridHeight: number;
        fullCanvasWidth: number;
        fullCanvasHeight: number;
        offsetX: number;
        offsetY: number;
        pieceBag: number[];
        bagIndex: number;
        needsRedraw: boolean;
        currentCellSize: number;
    }>({} as any);

    // Mobile detection
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Better randomization using a "bag" system for more even distribution
    const createPieceBag = useCallback((): number[] => {
        const bag = [];
        // Add each piece type multiple times for better distribution
        for (let i = 0; i < TETROMINOES.length; i++) {
            bag.push(i);
        }
        // Shuffle the bag using Fisher-Yates algorithm
        for (let i = bag.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [bag[i], bag[j]] = [bag[j], bag[i]];
        }
        return bag;
    }, []);

    const createNewPiece = useCallback((gridWidth: number): Piece => {
        const state = gameStateRef.current;
        
        // Initialize bag if empty or not exists
        if (!state.pieceBag || state.bagIndex >= state.pieceBag.length) {
            state.pieceBag = createPieceBag();
            state.bagIndex = 0;
        }
        
        // Get next piece from bag
        const tetrominoIndex = state.pieceBag[state.bagIndex];
        state.bagIndex++;
        
        const tetromino = TETROMINOES[tetrominoIndex];
        return {
            shape: tetromino.shape,
            color: tetromino.color,
            x: Math.floor(gridWidth / 2) - Math.floor(tetromino.shape[0].length / 2),
            y: 0
        };
    }, [createPieceBag]);

    const isValidPosition = useCallback((piece: Piece, grid: (string | null)[][], gridWidth: number, gridHeight: number, dx = 0, dy = 0): boolean => {
        const newX = piece.x + dx;
        const newY = piece.y + dy;
        
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x]) {
                    const boardX = newX + x;
                    const boardY = newY + y;
                    
                    if (boardX < 0 || boardX >= gridWidth || boardY >= gridHeight) {
                        return false;
                    }
                    
                    if (boardY >= 0 && grid[boardY][boardX]) {
                        return false;
                    }
                }
            }
        }
        return true;
    }, []);

    const placePiece = useCallback((piece: Piece, grid: (string | null)[][]) => {
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x]) {
                    const boardY = piece.y + y;
                    const boardX = piece.x + x;
                    if (boardY >= 0) {
                        grid[boardY][boardX] = piece.color;
                    }
                }
            }
        }
    }, []);

    const rotatePiece = useCallback((shape: number[][]): number[][] => {
        const rotated = shape[0].map((_, i) => shape.map(row => row[i]).reverse());
        return rotated;
    }, []);

    const clearLines = useCallback((grid: (string | null)[][], gridWidth: number, gridHeight: number) => {
        const linesToClear: number[] = [];
        
        for (let y = 0; y < gridHeight; y++) {
            if (grid[y].every(cell => cell !== null)) {
                linesToClear.push(y);
            }
        }
        
        if (linesToClear.length > 0) {
            // Flash effect
            gameStateRef.current.flashingLines = linesToClear;
            gameStateRef.current.lineFlashTime = performance.now();
            
            setTimeout(() => {
                const newGrid = grid.filter((_, index) => !linesToClear.includes(index));
                const emptyLines = Array(linesToClear.length).fill(null).map(() => Array(gridWidth).fill(null));
                gameStateRef.current.grid = [...emptyLines, ...newGrid];
                gameStateRef.current.flashingLines = [];
                
                setLines(prev => prev + linesToClear.length);
                setScore(prev => prev + linesToClear.length * 100 * level);
                setLevel(prev => Math.floor((lines + linesToClear.length) / 10) + 1);
            }, 100);
        }
        
        return linesToClear.length;
    }, [level, lines]);

    // AI logic for attract mode
    const findBestPosition = useCallback((piece: Piece, grid: (string | null)[][], gridWidth: number, gridHeight: number): { x: number, rotation: number } => {
        let bestX = piece.x;
        let bestRotation = 0;
        let bestScore = -Infinity;
        
        for (let rotation = 0; rotation < 4; rotation++) {
            let currentShape = piece.shape;
            for (let r = 0; r < rotation; r++) {
                currentShape = rotatePiece(currentShape);
            }
            
            const testPiece = { ...piece, shape: currentShape };
            
            for (let x = 0; x < gridWidth; x++) {
                testPiece.x = x;
                
                if (isValidPosition(testPiece, grid, gridWidth, gridHeight)) {
                    // Drop to lowest position
                    while (isValidPosition(testPiece, grid, gridWidth, gridHeight, 0, 1)) {
                        testPiece.y++;
                    }
                    
                    // Simple scoring: prefer lower positions and avoid creating holes
                    let score = testPiece.y * 10;
                    
                    // Count holes this would create
                    const tempGrid = grid.map(row => [...row]);
                    placePiece(testPiece, tempGrid);
                    
                    let holes = 0;
                    for (let col = 0; col < gridWidth; col++) {
                        let foundBlock = false;
                        for (let row = 0; row < gridHeight; row++) {
                            if (tempGrid[row][col]) {
                                foundBlock = true;
                            } else if (foundBlock) {
                                holes++;
                            }
                        }
                    }
                    score -= holes * 50;
                    
                    if (score > bestScore) {
                        bestScore = score;
                        bestX = x;
                        bestRotation = rotation;
                    }
                }
            }
        }
        
        return { x: bestX, rotation: bestRotation };
    }, [isValidPosition, placePiece, rotatePiece]);

    const handleInput = useCallback((key: string) => {
        if (gameMode !== 'manual') return;
        
        const state = gameStateRef.current;
        if (!state.currentPiece || state.gameOver) return;
        
        const piece = state.currentPiece;
        
        switch (key) {
            case 'ArrowLeft':
            case 'a':
            case 'A':
                if (isValidPosition(piece, state.grid, state.gridWidth, state.gridHeight, -1, 0)) {
                    piece.x--;
                }
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                if (isValidPosition(piece, state.grid, state.gridWidth, state.gridHeight, 1, 0)) {
                    piece.x++;
                }
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                if (isValidPosition(piece, state.grid, state.gridWidth, state.gridHeight, 0, 1)) {
                    piece.y++;
                }
                break;
            case 'ArrowUp':
            case 'w':
            case 'W':
                const rotatedShape = rotatePiece(piece.shape);
                const testPiece = { ...piece, shape: rotatedShape };
                if (isValidPosition(testPiece, state.grid, state.gridWidth, state.gridHeight)) {
                    piece.shape = rotatedShape;
                }
                break;
        }
    }, [gameMode, isValidPosition, rotatePiece]);

    const switchToManualMode = useCallback(() => {
        if (gameMode === 'attract') {
            setGameMode('manual');
            setShowMessage('> USER_INTERVENTION_DETECTED');
            setTimeout(() => setShowMessage(null), 2000);
            onInteractionChange?.(true);
        }
    }, [gameMode, onInteractionChange]);

    const startManualGame = useCallback(() => {
        setGameMode('manual');
        setShowMessage(null);
        onInteractionChange?.(true);
    }, [onInteractionChange]);

    const resetGame = useCallback(() => {
        const state = gameStateRef.current;
        if (state) {
            state.grid = Array(state.gridHeight).fill(null).map(() => Array(state.gridWidth).fill(null));
            state.gameOver = false;
            state.currentPiece = null;
            state.pieceBag = createPieceBag(); // Reset piece bag for variety
            state.bagIndex = 0;
        }
        setScore(0);
        setLines(0);
        setLevel(1);
        setShowMessage(null);
        if (gameMode === 'manual') {
            setGameMode('attract');
            onInteractionChange?.(false);
        }
    }, [gameMode, onInteractionChange, createPieceBag]);

    const backToAttractMode = useCallback(() => {
        setGameMode('attract');
        setGridSize('FULL'); // Reset to full size when returning to attract mode
        setShowMessage(null); // Clear any overlay messages
        onInteractionChange?.(false);
    }, [onInteractionChange]);

    // Effect to handle external mode changes (from parent component)
    useEffect(() => {
        if (isManualOverride && gameMode === 'attract') {
            setGameMode('manual');
            setShowMessage(null); // Clear any overlay messages
        } else if (!isManualOverride && gameMode === 'manual') {
            setGameMode('attract');
            setGridSize('FULL');
            setShowMessage(null); // Clear any overlay messages
        }
    }, [isManualOverride, gameMode]);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        const parent = canvas.parentElement;
        if (!parent) return;

        // Initialize or resize game state
        const initializeGame = () => {
            const dpr = Math.max(window.devicePixelRatio || 1, 1);
            const w = parent.clientWidth;
            const h = parent.clientHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.imageSmoothingEnabled = false;

            // Get responsive cell size
            const responsiveCellSize = getResponsiveCellSize();

            // Get scale factor based on current grid size setting
            const currentScale = GRID_SIZE_OPTIONS.find(option => option.name === gridSize)?.scale || 1.0;
            
            // Full canvas grid dimensions
            const fullGridWidth = Math.floor(w / responsiveCellSize);
            const fullGridHeight = Math.floor(h / responsiveCellSize);
            
            // Scaled grid dimensions (centered)
            const scaledGridWidth = Math.max(8, Math.floor(fullGridWidth * currentScale));
            const scaledGridHeight = Math.max(12, Math.floor(fullGridHeight * currentScale));
            
            // Calculate offset to center the scaled grid
            const offsetX = Math.floor((fullGridWidth - scaledGridWidth) / 2);
            const offsetY = Math.floor((fullGridHeight - scaledGridHeight) / 2);
            
            // Only reinitialize if dimensions changed significantly or game mode changed
            if (!gameStateRef.current.grid || 
                Math.abs(gameStateRef.current.gridWidth - scaledGridWidth) > 2 ||
                Math.abs(gameStateRef.current.gridHeight - scaledGridHeight) > 2 ||
                Math.abs(gameStateRef.current.currentCellSize - responsiveCellSize) > 2 ||
                !gameStateRef.current.fullCanvasWidth) {
                
                gameStateRef.current = {
                    grid: Array(scaledGridHeight).fill(null).map(() => Array(scaledGridWidth).fill(null)),
                    currentPiece: null,
                    lastDropTime: 0,
                    lastRenderTime: 0,
                    animId: 0,
                    gameOver: false,
                    lineFlashTime: 0,
                    flashingLines: [],
                    gridWidth: scaledGridWidth,
                    gridHeight: scaledGridHeight,
                    fullCanvasWidth: fullGridWidth,
                    fullCanvasHeight: fullGridHeight,
                    offsetX: offsetX,
                    offsetY: offsetY,
                    pieceBag: createPieceBag(),
                    bagIndex: 0,
                    needsRedraw: true,
                    currentCellSize: responsiveCellSize
                };
            } else {
                // Just update dimensions
                gameStateRef.current.gridWidth = scaledGridWidth;
                gameStateRef.current.gridHeight = scaledGridHeight;
                gameStateRef.current.fullCanvasWidth = fullGridWidth;
                gameStateRef.current.fullCanvasHeight = fullGridHeight;
                gameStateRef.current.offsetX = offsetX;
                gameStateRef.current.offsetY = offsetY;
                gameStateRef.current.currentCellSize = responsiveCellSize;
                gameStateRef.current.needsRedraw = true;
            }
        };

        initializeGame();

        const dropSpeed = gameMode === 'attract' ? SPEEDS.NORMAL : SPEEDS[speed];
        
        const gameLoop = (currentTime: number) => {
            const state = gameStateRef.current;
            if (!state) return;
            
            if (currentTime - state.lastDropTime >= dropSpeed && state.flashingLines.length === 0) {
                if (!state.currentPiece) {
                    state.currentPiece = createNewPiece(state.gridWidth);
                    
                    // Check game over
                    if (!isValidPosition(state.currentPiece, state.grid, state.gridWidth, state.gridHeight)) {
                        state.gameOver = true;
                        setShowMessage('GAME_OVER');
                        return;
                    }
                }
                
                // AI logic - always runs regardless of manual mode
                // This keeps the background game going even in manual mode
                if (state.currentPiece && !state.gameOver) {
                    const bestMove = findBestPosition(state.currentPiece, state.grid, state.gridWidth, state.gridHeight);
                    
                    // Only apply AI moves if we're in attract mode
                    if (gameMode === 'attract') {
                        // Rotate piece
                        for (let r = 0; r < bestMove.rotation; r++) {
                            state.currentPiece.shape = rotatePiece(state.currentPiece.shape);
                        }
                        
                        // Move to best x position
                        state.currentPiece.x = bestMove.x;
                    }
                }
                
                // Drop piece (happens in both modes)
                if (state.currentPiece && isValidPosition(state.currentPiece, state.grid, state.gridWidth, state.gridHeight, 0, 1)) {
                    state.currentPiece.y++;
                } else if (state.currentPiece) {
                    placePiece(state.currentPiece, state.grid);
                    clearLines(state.grid, state.gridWidth, state.gridHeight);
                    state.currentPiece = null;
                }
                
                state.lastDropTime = currentTime;
            }
            
            // Render game
            const gridPixelWidth = state.gridWidth * cellSize;
            const gridPixelHeight = state.gridHeight * cellSize;
            const offsetPixelX = state.offsetX * cellSize;
            const offsetPixelY = state.offsetY * cellSize;
            
            // Clear canvas
            ctx.fillStyle = COLORS.BACKGROUND;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Draw grid lines (only if manual mode and reasonably sized grid)
            if (gameMode === 'manual' && state.gridWidth <= 50 && state.gridHeight <= 50) {
                ctx.strokeStyle = COLORS.GRID;
                ctx.lineWidth = 1;
                ctx.globalAlpha = 0.3;
                
                for (let x = 0; x <= state.gridWidth; x++) {
                    ctx.beginPath();
                    ctx.moveTo(offsetPixelX + x * cellSize, offsetPixelY);
                    ctx.lineTo(offsetPixelX + x * cellSize, offsetPixelY + gridPixelHeight);
                    ctx.stroke();
                }
                
                for (let y = 0; y <= state.gridHeight; y++) {
                    ctx.beginPath();
                    ctx.moveTo(offsetPixelX, offsetPixelY + y * cellSize);
                    ctx.lineTo(offsetPixelX + gridPixelWidth, offsetPixelY + y * cellSize);
                    ctx.stroke();
                }
                
                ctx.globalAlpha = 1;
            }
            
            // Draw placed pieces
            for (let y = 0; y < state.gridHeight; y++) {
                for (let x = 0; x < state.gridWidth; x++) {
                    const cell = state.grid[y][x];
                    if (cell) {
                        const isFlashing = state.flashingLines.includes(y) && 
                                         currentTime - state.lineFlashTime < 100;
                        ctx.fillStyle = isFlashing ? COLORS.FLASH_GREEN : cell;
                        ctx.fillRect(offsetPixelX + x * cellSize, offsetPixelY + y * cellSize, cellSize, cellSize);
                    }
                }
            }
            
            // Draw current piece
            if (state.currentPiece && !state.gameOver) {
                ctx.fillStyle = state.currentPiece.color;
                for (let y = 0; y < state.currentPiece.shape.length; y++) {
                    for (let x = 0; x < state.currentPiece.shape[y].length; x++) {
                        if (state.currentPiece.shape[y][x]) {
                            const pixelX = offsetPixelX + (state.currentPiece.x + x) * cellSize;
                            const pixelY = offsetPixelY + (state.currentPiece.y + y) * cellSize;
                            ctx.fillRect(pixelX, pixelY, cellSize, cellSize);
                        }
                    }
                }
            }
            
            gameStateRef.current.animId = requestAnimationFrame(gameLoop);
        };
        
        gameStateRef.current.animId = requestAnimationFrame(gameLoop);
        
        // Handle resizing
        const resizeObs = new ResizeObserver(() => {
            initializeGame();
        });
        resizeObs.observe(parent);
        
        return () => {
            resizeObs.disconnect();
            cancelAnimationFrame(gameStateRef.current.animId);
        };
    }, [cellSize, gameMode, speed, gridSize, createNewPiece, isValidPosition, placePiece, clearLines, findBestPosition, rotatePiece, onInteractionChange]);

    // Event listeners
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
                e.preventDefault();
                if (gameMode === 'attract') {
                    // Don't automatically switch to manual mode on key press
                    // Let user choose from overlay
                    return;
                }
                handleInput(e.key);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleInput, gameMode]);

    // Resize canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        // Canvas sizing is now handled in the main game loop
    }, []);

    const activeOpacity = isManualOverride ? Math.max(opacity, 0.9) : opacity;
    const canvasParent = canvasRef.current?.parentElement;

    return (
        <div className="relative w-full h-full">
            {/* Game Canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                style={{
                    opacity: activeOpacity,
                    imageRendering: "pixelated",
                    transition: "opacity 0.5s ease",
                }}
                onClick={() => {
                    if (gameMode === 'attract') {
                        setShowMessage('GAME_MENU');
                    }
                }}
            />

            {/* Centered Game Menu Overlay */}
            {showMessage === 'GAME_MENU' && gameMode === 'attract' && (
                <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none bg-black bg-opacity-50">
                    <div 
                        className={`bg-gray-200 border-4 border-black p-6 pointer-events-auto ${isMobile ? 'mx-4 max-w-sm w-full' : 'min-w-80'}`}
                        style={{ 
                            boxShadow: '8px 8px 0px #000000',
                            imageRendering: 'pixelated'
                        }}
                    >
                        {/* Header Bar */}
                        <div 
                            className="bg-gray-300 border-2 border-black flex items-center px-2 py-1 mb-4 -mx-6 -mt-6"
                            style={{ 
                                boxShadow: '2px 2px 0px #000000',
                                imageRendering: 'pixelated'
                            }}
                        >
                            <div className="flex gap-2">
                                <div className="w-3 h-3 bg-red-500 border border-black"></div>
                                <div className="w-3 h-3 bg-yellow-400 border border-black"></div>
                                <div className="w-3 h-3 bg-green-500 border border-black"></div>
                            </div>
                            <span className={`ml-3 ${isMobile ? 'text-xs' : 'text-xs'} font-mono font-bold`}>
                                {isMobile ? 'TETRIS.EXE' : 'SYSTEM_DATA_STACKER.EXE'}
                            </span>
                        </div>

                        <div className={`font-mono ${isMobile ? 'text-sm' : 'text-sm'} font-bold space-y-4`}>
                            <div className="text-center mb-6">
                                <div className={`${isMobile ? 'text-lg' : 'text-lg'} mb-2`}>🎮 TETRIS CONTROL PANEL</div>
                                <div className={`${isMobile ? 'text-xs' : 'text-xs'} text-gray-600`}>
                                    {isMobile ? 'Tap to interact' : 'Click to interact with the game'}
                                </div>
                            </div>
                            
                            {/* Game Mode Buttons */}
                            <div className="space-y-3">
                                <button
                                    onClick={startManualGame}
                                    className={`block w-full ${isMobile ? 'px-3 py-2 text-sm' : 'px-4 py-3 text-sm'} border-4 border-black font-mono font-bold text-white hover:opacity-90 transition-opacity`}
                                    style={{ 
                                        backgroundColor: COLORS.BUTTON_PRIMARY,
                                        boxShadow: '4px 4px 0px #000000',
                                        imageRendering: 'pixelated'
                                    }}
                                >
                                    ▶ START MANUAL PLAY
                                </button>
                                
                                <button
                                    onClick={() => setShowMessage(null)}
                                    className={`block w-full ${isMobile ? 'px-3 py-2 text-sm' : 'px-4 py-3 text-sm'} border-4 border-black font-mono font-bold hover:opacity-90 transition-opacity`}
                                    style={{ 
                                        backgroundColor: COLORS.BUTTON_SECONDARY,
                                        color: COLORS.TEXT,
                                        boxShadow: '4px 4px 0px #000000',
                                        imageRendering: 'pixelated'
                                    }}
                                >
                                    👁 CONTINUE WATCHING
                                </button>
                            </div>

                            {/* Controls Info */}
                            <div className={`mt-6 ${isMobile ? 'text-xs' : 'text-xs'} bg-gray-100 p-3 border-2 border-black`}>
                                <div className="font-bold mb-2">CONTROLS:</div>
                                {isMobile ? (
                                    <>
                                        <div>Touch controls included</div>
                                        <div>Tap: Rotate • Swipe: Move</div>
                                    </>
                                ) : (
                                    <>
                                        <div>← → : Move left/right</div>
                                        <div>↓ : Soft drop</div>
                                        <div>↑ : Rotate piece</div>
                                        <div>WASD also supported</div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Manual Game UI Overlay */}
            {gameMode === 'manual' && (
                <div className={`absolute top-4 z-10 pointer-events-none ${isMobile ? 'left-4 right-4' : 'right-4'}`}>
                    {/* Scorecard */}
                    <div 
                        className="bg-gray-200 border-4 border-black p-4 mb-4 pointer-events-auto"
                        style={{ 
                            boxShadow: '4px 4px 0px #000000',
                            imageRendering: 'pixelated'
                        }}
                    >
                        <div className={`font-mono ${isMobile ? 'text-xs' : 'text-sm'} font-bold ${isMobile ? 'flex justify-between' : 'space-y-2'}`}>
                            <div>SCORE: {score}</div>
                            <div>LINES: {lines}</div>
                            <div>LEVEL: {level}</div>
                        </div>
                    </div>

                    {/* Desktop Controls */}
                    {!isMobile && (
                        <>
                            {/* Speed Controls */}
                            <div 
                                className="bg-gray-200 border-4 border-black p-4 mb-4 pointer-events-auto"
                                style={{ 
                                    boxShadow: '4px 4px 0px #000000',
                                    imageRendering: 'pixelated'
                                }}
                            >
                                <div className="font-mono text-xs font-bold mb-2">SPEED:</div>
                                <div className="space-y-2">
                                    {(['SLOW', 'NORMAL', 'FAST'] as const).map((speedOption) => (
                                        <button
                                            key={speedOption}
                                            onClick={() => setSpeed(speedOption)}
                                            className={`block w-full px-3 py-2 border-2 border-black font-mono text-xs font-bold transition-opacity hover:opacity-90`}
                                            style={{ 
                                                backgroundColor: speed === speedOption ? COLORS.BUTTON_PRIMARY : COLORS.BUTTON_SECONDARY,
                                                color: speed === speedOption ? 'white' : COLORS.TEXT,
                                                boxShadow: '2px 2px 0px #000000',
                                                imageRendering: 'pixelated'
                                            }}
                                        >
                                            {speedOption}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Grid Size Controls */}
                            <div 
                                className="bg-gray-200 border-4 border-black p-4 mb-4 pointer-events-auto"
                                style={{ 
                                    boxShadow: '4px 4px 0px #000000',
                                    imageRendering: 'pixelated'
                                }}
                            >
                                <div className="font-mono text-xs font-bold mb-2">GRID SIZE:</div>
                                <div className="space-y-2">
                                    {GRID_SIZE_OPTIONS.map((sizeOption) => (
                                        <button
                                            key={sizeOption.name}
                                            onClick={() => setGridSize(sizeOption.name)}
                                            className={`block w-full px-3 py-2 border-2 border-black font-mono text-xs font-bold transition-opacity hover:opacity-90`}
                                            style={{ 
                                                backgroundColor: gridSize === sizeOption.name ? COLORS.BUTTON_SUCCESS : COLORS.BUTTON_SECONDARY,
                                                color: gridSize === sizeOption.name ? 'white' : COLORS.TEXT,
                                                boxShadow: '2px 2px 0px #000000',
                                                imageRendering: 'pixelated'
                                            }}
                                        >
                                            {sizeOption.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Back to Attract Mode */}
                            <button
                                onClick={backToAttractMode}
                                className="block w-full px-3 py-2 border-2 border-black font-mono text-xs font-bold text-white hover:opacity-90 transition-opacity pointer-events-auto"
                                style={{ 
                                    backgroundColor: COLORS.BUTTON_DANGER,
                                    boxShadow: '2px 2px 0px #000000',
                                    imageRendering: 'pixelated'
                                }}
                            >
                                EXIT MANUAL MODE
                            </button>
                        </>
                    )}

                    {/* Mobile Controls - simplified and moved to bottom */}
                    {isMobile && (
                        <button
                            onClick={backToAttractMode}
                            className="block w-full px-3 py-2 border-2 border-black font-mono text-xs font-bold text-white hover:opacity-90 transition-opacity pointer-events-auto"
                            style={{ 
                                backgroundColor: COLORS.BUTTON_DANGER,
                                boxShadow: '2px 2px 0px #000000',
                                imageRendering: 'pixelated'
                            }}
                        >
                            EXIT
                        </button>
                    )}
                </div>
            )}

            {/* Mobile Touch Controls for Manual Game */}
            {isMobile && gameMode === 'manual' && (
                <div className="absolute bottom-4 left-4 right-4 z-20 pointer-events-auto">
                    <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
                        <button
                            onClick={() => {
                                const event = new KeyboardEvent('keydown', { code: 'ArrowLeft' });
                                window.dispatchEvent(event);
                            }}
                            className="col-start-1 p-4 border-4 border-black bg-gray-200 hover:bg-gray-300 active:bg-gray-400 transition-all font-black text-lg select-none"
                            style={{ 
                                boxShadow: '4px 4px 0px #000000',
                                imageRendering: 'pixelated'
                            }}
                        >
                            ←
                        </button>
                        <button
                            onClick={() => {
                                const event = new KeyboardEvent('keydown', { code: 'ArrowUp' });
                                window.dispatchEvent(event);
                            }}
                            className="col-start-2 p-4 border-4 border-black bg-gray-200 hover:bg-gray-300 active:bg-gray-400 transition-all font-black text-lg select-none"
                            style={{ 
                                boxShadow: '4px 4px 0px #000000',
                                imageRendering: 'pixelated'
                            }}
                        >
                            ↻
                        </button>
                        <button
                            onClick={() => {
                                const event = new KeyboardEvent('keydown', { code: 'ArrowRight' });
                                window.dispatchEvent(event);
                            }}
                            className="col-start-3 p-4 border-4 border-black bg-gray-200 hover:bg-gray-300 active:bg-gray-400 transition-all font-black text-lg select-none"
                            style={{ 
                                boxShadow: '4px 4px 0px #000000',
                                imageRendering: 'pixelated'
                            }}
                        >
                            →
                        </button>
                        <button
                            onClick={() => {
                                const event = new KeyboardEvent('keydown', { code: 'ArrowDown' });
                                window.dispatchEvent(event);
                            }}
                            className="col-start-2 col-span-1 p-4 border-4 border-black bg-gray-200 hover:bg-gray-300 active:bg-gray-400 transition-all font-black text-lg select-none"
                            style={{ 
                                boxShadow: '4px 4px 0px #000000',
                                imageRendering: 'pixelated'
                            }}
                        >
                            ↓
                        </button>
                    </div>
                </div>
            )}
            
            {/* Game Over Overlay */}
            {showMessage === 'GAME_OVER' && (
                <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none bg-black bg-opacity-70">
                    <div 
                        className="bg-gray-200 border-4 border-black p-6 pointer-events-auto min-w-80"
                        style={{ 
                            boxShadow: '8px 8px 0px #000000',
                            imageRendering: 'pixelated'
                        }}
                    >
                        {/* Header Bar */}
                        <div 
                            className="bg-red-500 border-2 border-black flex items-center px-2 py-1 mb-4 -mx-6 -mt-6"
                            style={{ 
                                boxShadow: '2px 2px 0px #000000',
                                imageRendering: 'pixelated'
                            }}
                        >
                            <div className="flex gap-2">
                                <div className="w-3 h-3 bg-red-600 border border-black"></div>
                                <div className="w-3 h-3 bg-red-600 border border-black"></div>
                                <div className="w-3 h-3 bg-red-600 border border-black"></div>
                            </div>
                            <span className="ml-3 text-xs font-mono font-bold text-white">SYSTEM_ERROR.EXE</span>
                        </div>

                        <div className="font-mono font-bold space-y-4 text-center">
                            <div className="text-2xl text-red-600 mb-4">⚠ GAME OVER ⚠</div>
                            
                            {/* Final Score */}
                            <div className="bg-gray-100 p-4 border-2 border-black text-left">
                                <div className="text-lg mb-2">FINAL STATS:</div>
                                <div>SCORE: {score}</div>
                                <div>LINES: {lines}</div>
                                <div>LEVEL: {level}</div>
                            </div>
                            
                            {/* Reset Button */}
                            <button
                                onClick={resetGame}
                                className="block w-full px-6 py-4 border-4 border-black font-mono text-lg font-bold text-white hover:opacity-90 transition-opacity"
                                style={{ 
                                    backgroundColor: COLORS.BUTTON_SUCCESS,
                                    boxShadow: '4px 4px 0px #000000',
                                    imageRendering: 'pixelated'
                                }}
                            >
                                🔄 RESET SYSTEM
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* System Messages */}
            {showMessage && showMessage !== 'GAME_MENU' && showMessage !== 'GAME_OVER' && (
                <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
                    <div 
                        className="bg-black text-green-500 px-6 py-3 border-4 border-green-500 font-mono font-bold"
                        style={{ 
                            boxShadow: '4px 4px 0px #39FF14',
                            imageRendering: 'pixelated'
                        }}
                    >
                        {showMessage}
                    </div>
                </div>
            )}
        </div>
    );
}