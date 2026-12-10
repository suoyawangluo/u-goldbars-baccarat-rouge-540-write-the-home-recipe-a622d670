import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Rouge at Home (original inspired-by blend)
From a perfumery supplier: aroma chemicals; absolutes pre-diluted 10% in DPG.
Concentrate, 10.00g: Hedione (jasmine) 2.50; Iso E Super (amberwood) 2.00; ambroxan crystals (ambergris) 1.20; DPG 1.00; ethyl maltol (sugar cane) 0.80; Virginia cedarwood 0.70; fir balsam absolute 10% 0.60; jasmine sambac absolute 10% 0.50; oakmoss absolute 10% 0.40; Safraleine (saffron) 0.30.
Warm DPG+Hedione in a water bath; stir in ambroxan and ethyl maltol till clear, cool. Add Iso E Super, cedar, fir balsam, oakmoss; jasmine and Safraleine last, drop by drop, so saffron stays bright, not leathery. Seal, rest 7 days dark.
Dilute 1.80g concentrate in 8.20g perfumer's alcohol (96% ethanol): 10g at 18%. Macerate 3-4 weeks cool/dark, shaking daily week one. Settled when crystals vanish, saffron softens, and sugar-amberwood-balsam read as one warm glow.
Wear 2 sprays max; it projects. Patch-test first. Store labelled, upright, cool, dark.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
