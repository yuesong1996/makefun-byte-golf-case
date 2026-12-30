import { readdirSync, readFileSync, writeFileSync } from "fs";
const [s] = readdirSync("/input");
const t = readFileSync(`/input/${s}`);
writeFileSync(`/output/${s.slice(0,-3)}.out`, t.map(v => ((v | 32) - 97) >>> 0 < 26 ? v ^ 32 : v));
