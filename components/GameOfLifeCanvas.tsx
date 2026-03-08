"use client";

import React, { useRef, useEffect, useCallback } from "react";

interface GameOfLifeCanvasProps {
    opacity?: number;
    cellSize?: number;
    isManualOverride?: boolean;
    /** Fires when user starts/stops interacting (drawing on canvas) */
    onInteractionChange?: (active: boolean) => void;
}

// ─── Constants ───────────────────────────────────────────────
const TICK_INTERVAL = 100;
const STILL_LIFE_THRESHOLD = 60;
const MANUAL_PAUSE_MS = 3000;
const TRAIL_GENERATIONS = 2;
const SEED_DENSITY = 0.15;

export default function GameOfLifeCanvas({
    opacity = 0.07,
    cellSize = 16,
    isManualOverride = false,
    onInteractionChange,
}: GameOfLifeCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const stateRef = useRef<{
        cols: number;
        rows: number;
        grid: Uint8Array;
        nextGrid: Uint8Array;
        unchangedCount: number;
        lastTickTime: number;
        manualPauseUntil: number;
        animId: number;
        isDrawing: boolean;
        lastDrawCell: { c: number; r: number } | null;
    } | null>(null);

    const getColors = useCallback(() => {
        const style = getComputedStyle(document.documentElement);
        const bg = style.getPropertyValue("--bg").trim() || "#F4F0EA";
        const border = style.getPropertyValue("--border").trim() || "#1A1A1A";
        return { bg, cell: border };
    }, []);

    const seed = useCallback((grid: Uint8Array) => {
        for (let i = 0; i < grid.length; i++) {
            grid[i] = Math.random() < SEED_DENSITY ? 1 : 0;
        }
    }, []);

    const idx = (c: number, r: number, cols: number) => r * cols + c;

    const countNeighbors = useCallback(
        (grid: Uint8Array, c: number, r: number, cols: number, rows: number) => {
            let count = 0;
            for (let dc = -1; dc <= 1; dc++) {
                for (let dr = -1; dr <= 1; dr++) {
                    if (dc === 0 && dr === 0) continue;
                    const nc = (c + dc + cols) % cols;
                    const nr = (r + dr + rows) % rows;
                    if (grid[idx(nc, nr, cols)] === 1) count++;
                }
            }
            return count;
        },
        []
    );

    const step = useCallback(
        (grid: Uint8Array, nextGrid: Uint8Array, cols: number, rows: number): boolean => {
            let changed = false;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const i = idx(c, r, cols);
                    const alive = grid[i] === 1;
                    const neighbors = countNeighbors(grid, c, r, cols, rows);

                    if (alive) {
                        if (neighbors === 2 || neighbors === 3) {
                            nextGrid[i] = 1;
                        } else {
                            nextGrid[i] = 2;
                            changed = true;
                        }
                    } else if (grid[i] >= 2) {
                        nextGrid[i] = grid[i] + 1 <= TRAIL_GENERATIONS + 1 ? grid[i] + 1 : 0;
                        changed = true;
                    } else {
                        if (neighbors === 3) {
                            nextGrid[i] = 1;
                            changed = true;
                        } else {
                            nextGrid[i] = 0;
                        }
                    }
                }
            }
            return changed;
        },
        [countNeighbors]
    );

    // ─── Main loop ────────────────────────────────────────────
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const parent = canvas.parentElement;
        if (!parent) return;
        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        const resize = () => {
            const dpr = Math.max(window.devicePixelRatio || 1, 1);
            const w = parent.clientWidth;
            const h = parent.clientHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const cols = Math.ceil(w / cellSize);
            const rows = Math.ceil(h / cellSize);
            const grid = new Uint8Array(cols * rows);
            seed(grid);

            stateRef.current = {
                cols, rows, grid,
                nextGrid: new Uint8Array(cols * rows),
                unchangedCount: 0, lastTickTime: 0, manualPauseUntil: 0,
                animId: 0, isDrawing: false, lastDrawCell: null,
            };
        };

        resize();

        const render = (now: number) => {
            const s = stateRef.current;
            if (!s) return;
            const { cols, rows, grid } = s;
            const colors = getColors();
            const paused = now < s.manualPauseUntil;

            if (!paused && now - s.lastTickTime >= TICK_INTERVAL) {
                s.lastTickTime = now;
                const changed = step(grid, s.nextGrid, cols, rows);
                const tmp = s.grid; s.grid = s.nextGrid; s.nextGrid = tmp;
                if (!changed) {
                    s.unchangedCount++;
                    if (s.unchangedCount >= STILL_LIFE_THRESHOLD) { seed(s.grid); s.unchangedCount = 0; }
                } else { s.unchangedCount = 0; }
            }

            ctx.fillStyle = colors.bg;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const currentGrid = s.grid;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const v = currentGrid[idx(c, r, cols)];
                    if (v === 0) continue;
                    const x = c * cellSize;
                    const y = r * cellSize;
                    ctx.fillStyle = colors.cell;
                    if (v === 1) { ctx.globalAlpha = 1; }
                    else { ctx.globalAlpha = Math.max(0, 1 - (v - 1) / (TRAIL_GENERATIONS + 1)); }
                    ctx.fillRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1);
                }
            }
            ctx.globalAlpha = 1;
            s.animId = requestAnimationFrame(render);
        };

        stateRef.current!.animId = requestAnimationFrame(render);
        const resizeObs = new ResizeObserver(resize);
        resizeObs.observe(parent);

        return () => {
            resizeObs.disconnect();
            if (stateRef.current) cancelAnimationFrame(stateRef.current.animId);
        };
    }, [cellSize, getColors, seed, step]);

    // ─── Interaction ──────────────────────────────────────────
    useEffect(() => {
        if (!isManualOverride) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const getCellCoords = (e: MouseEvent | Touch) => {
            const rect = canvas.getBoundingClientRect();
            return {
                c: Math.floor((e.clientX - rect.left) / cellSize),
                r: Math.floor((e.clientY - rect.top) / cellSize),
            };
        };

        const toggleCell = (c: number, r: number) => {
            const s = stateRef.current;
            if (!s || c < 0 || c >= s.cols || r < 0 || r >= s.rows) return;
            s.grid[idx(c, r, s.cols)] = s.grid[idx(c, r, s.cols)] === 1 ? 0 : 1;
            s.manualPauseUntil = performance.now() + MANUAL_PAUSE_MS;
        };

        const onDown = (e: MouseEvent) => {
            const s = stateRef.current; if (!s) return;
            s.isDrawing = true;
            const { c, r } = getCellCoords(e);
            toggleCell(c, r);
            s.lastDrawCell = { c, r };
            onInteractionChange?.(true);
        };
        const onMove = (e: MouseEvent) => {
            const s = stateRef.current; if (!s || !s.isDrawing) return;
            const { c, r } = getCellCoords(e);
            if (s.lastDrawCell && c === s.lastDrawCell.c && r === s.lastDrawCell.r) return;
            toggleCell(c, r);
            s.lastDrawCell = { c, r };
        };
        const onUp = () => {
            const s = stateRef.current;
            if (s) { s.isDrawing = false; s.lastDrawCell = null; }
            onInteractionChange?.(false);
        };

        const onTouchStart = (e: TouchEvent) => {
            e.preventDefault();
            const s = stateRef.current; if (!s) return;
            s.isDrawing = true;
            const { c, r } = getCellCoords(e.touches[0]);
            toggleCell(c, r);
            s.lastDrawCell = { c, r };
            onInteractionChange?.(true);
        };
        const onTouchMove = (e: TouchEvent) => {
            e.preventDefault();
            const s = stateRef.current; if (!s || !s.isDrawing) return;
            const { c, r } = getCellCoords(e.touches[0]);
            if (s.lastDrawCell && c === s.lastDrawCell.c && r === s.lastDrawCell.r) return;
            toggleCell(c, r);
            s.lastDrawCell = { c, r };
        };
        const onTouchEnd = () => {
            const s = stateRef.current;
            if (s) { s.isDrawing = false; s.lastDrawCell = null; }
            onInteractionChange?.(false);
        };

        canvas.addEventListener("mousedown", onDown);
        canvas.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
        canvas.addEventListener("touchstart", onTouchStart, { passive: false });
        canvas.addEventListener("touchmove", onTouchMove, { passive: false });
        window.addEventListener("touchend", onTouchEnd);

        return () => {
            canvas.removeEventListener("mousedown", onDown);
            canvas.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
            canvas.removeEventListener("touchstart", onTouchStart);
            canvas.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("touchend", onTouchEnd);
        };
    }, [isManualOverride, cellSize, onInteractionChange]);

    const activeOpacity = isManualOverride ? Math.max(opacity, 0.2) : opacity;

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{
                opacity: activeOpacity,
                imageRendering: "pixelated",
                transition: "opacity 0.5s ease",
            }}
        />
    );
}
