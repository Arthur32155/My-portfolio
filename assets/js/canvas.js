/**
 * Isaac Fenyi Arthur — Portfolio Canvas Animation
 * Brand: Xentage360 / Xentech
 *
 * NOTE: The full animation script is embedded in index.html.
 * This file documents the canvas system for reference / extension.
 *
 * The canvas renders:
 *   1. Hexagonal grid background (static, very faint)
 *   2. Circuit-board node network (animated, glowing)
 *   3. Signal particles traveling along edges
 *   4. Scan line sweep (top to bottom, repeating)
 *   5. Binary data streams on left and right edges
 *
 * To modify the animation:
 *
 * ── NODE DENSITY ──
 * Change the grid spacing (currently 72px):
 *   const cols = Math.floor(W / 72);   // increase = fewer nodes
 *   const rows = Math.floor(H / 72);   // decrease = more nodes
 *
 * ── NODE COLORS ──
 * Nodes randomly pick from: cyan (85%), gold (10%), purple (5%)
 * Adjust probability in init():
 *   color: Math.random() < 0.85 ? 'cyan' : Math.random() < 0.6 ? 'gold' : 'purple'
 *
 * ── EDGE CONNECTIONS ──
 * Edge density — increase 0.31 for more connections:
 *   if (d < 105 && Math.random() < 0.31)
 *
 * ── SCAN LINE SPEED ──
 * Increase multiplier for faster scan:
 *   const t = Date.now() * 0.00022;   // 0.0003 = faster
 *
 * ── DATA STREAM TEXT ──
 * Change what displays in the data streams:
 *   const items = [
 *     { x: W * 0.04, s: 'WP01UIGH' },   // left stream
 *     { x: W * 0.96, s: 'FXBIZ360' },   // right stream
 *   ];
 *
 * ── PERFORMANCE ──
 * On low-end devices, reduce node count and edge density.
 * The animation runs at native requestAnimationFrame (~60fps).
 */

// See index.html <script> block for full implementation
