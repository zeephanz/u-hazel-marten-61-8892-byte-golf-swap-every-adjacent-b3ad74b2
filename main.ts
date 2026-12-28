import fs from "node:fs";
const id = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + id, "utf8");
const out = text.replace(/([^\n])([^\n])/gu, (pair, one, two) => two + one);
fs.writeFileSync("/output/" + id.slice(0, -3) + ".out", out);
