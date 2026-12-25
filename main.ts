import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
let text = readFileSync("/input/" + name, "utf8");
if (text && !text.endsWith("\n")) text += "\n";
writeFileSync("/output/" + name.replace(".in", ".out"), text.split("\n").map((line) => [...line].reverse().join("")).join("\n"));
