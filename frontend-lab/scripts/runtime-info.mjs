import os from "node:os";
import process from "node:process";

console.log("Runtime Information");

console.log("Node Version:", process.version);

console.log("Platform:", process.platform);

console.log("Architecture:", process.arch);

console.log("Home Directory:", os.homedir());