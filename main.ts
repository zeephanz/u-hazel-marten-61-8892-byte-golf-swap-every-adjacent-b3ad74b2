import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const data = readdirSync("/input")[0];
const text = readFileSync("/input/" + data, "utf8");
const swapped = text.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync("/output/" + data.slice(0, -3) + ".out", swapped);
