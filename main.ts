import { readdirSync, readFileSync, writeFileSync } from "fs";
const [n] = readdirSync("/input");
const b = readFileSync(`/input/${n}`);
writeFileSync(`/output/${n.slice(0, -3)}.out`, b.map(x => ((x | 32) - 97) >>> 0 < 26 ? x ^ 32 : x));
