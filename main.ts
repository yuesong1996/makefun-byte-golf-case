import { readdirSync, readFileSync, writeFileSync } from "fs";
const [f] = readdirSync("/input");
const d = readFileSync(`/input/${f}`);
writeFileSync(`/output/${f.slice(0,-3)}.out`, d.map(c => ((c | 32) - 97) >>> 0 < 26 ? c ^ 32 : c));
