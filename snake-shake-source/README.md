# Snake Shake Arena

A local, browser based Snake.io inspired arena game built with TypeScript, Phaser 3, and Vite. Choose a solo or two player match, compete with 18 varied AI rivals, and use power-ups to shake up the rankings.

## Run locally

1. Install Node.js 20 or newer.
2. In this directory, run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run build` to create the production bundle in `dist/`.

## Play

- Choose **1 Player** (WASD) or **2 Players** (WASD and arrow keys).
- Collect glowing food to grow and increase your score. Your snake is eliminated if its head hits a wall or another snake's body.
- Collect power-ups for speed, a temporary shield, food magnet, growth, or a temporary clone trail.
- The top-right leaderboard ranks the top ten active snakes in real time and marks the current leader.
- Use the pause button during a match. Restart after the arena champion or run-over screen appears.

Rivals have distinct names, individual steering profiles, persistent food targets, hazard awareness, and varied risk preferences. The arena currently uses a shared camera in both modes, with extra zoom out when both players are far apart.

