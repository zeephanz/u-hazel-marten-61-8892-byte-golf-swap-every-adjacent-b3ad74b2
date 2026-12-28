import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const path = "/input/" + readdirSync("/input")[0];
const text = readFileSync(path, "utf8");
const result = text.replace(/([^\n])([^\n])/ug, "$2$1");
writeFileSync(path.split("in").join("out"), result);
