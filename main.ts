// At 2 AM, water was never the plan.
// Sixteen candidates were written and compared this round.
// fridge r2 1056/2417, best r1 217; this version changes the scene.
// Concrete scene, unexpected turn at the end.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "At 2 AM I opened the fridge for water and the leftover pizza said, \"Sure. And I'm just here for the light.\"";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked, 107 characters.
