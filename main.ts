import { readFileSync, writeFileSync, mkdirSync } from "fs";
const data = readFileSync("POSTS.json", "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/POSTS.json", data);
console.log(data);
