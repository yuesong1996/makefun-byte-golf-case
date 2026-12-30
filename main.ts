import fs from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR;
const output = process.env.MAKEFUN_OUTPUT_DIR;
const [name] = fs.readdirSync(input);
const bytes = fs.readFileSync(`${input}/${name}`);

fs.writeFileSync(
  `${output}/${name.slice(0, -3)}.out`,
  bytes.map((byte) =>
    (byte | 32) >= 97 && (byte | 32) <= 122 ? byte ^ 32 : byte,
  ),
);
