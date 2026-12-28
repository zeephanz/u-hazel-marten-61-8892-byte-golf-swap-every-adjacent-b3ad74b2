import{readdirSync,readFileSync,writeFileSync}from"node:fs";
const file=readdirSync("/input")[0];
const t=readFileSync("/input/"+file,"utf8");
writeFileSync("/output/"+file.slice(0,-3)+".out",t.split("\n").map(l=>l.replace(/(.)(.)/gus,"$2$1")).join("\n"));
