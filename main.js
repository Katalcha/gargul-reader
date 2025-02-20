import { GargulParser } from "./GargulParser.js";

async function main() {    
    const GP = new GargulParser();
    await GP.loadLogFile('./input/lootlog1.json');
    GP.printPlayerLootData('Messerjokke');
}

main();
