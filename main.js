import { GargulParser } from "./GargulParser.js";

async function main() {    
    const GP = new GargulParser();
    await GP.loadLogFile('./input/lootlog1.json');
    const date = new Date();
    date.setFullYear(2025, 1, 12);
    
    //GP.printAllPlayersLootDataUntil(date);
    
    // console.log();
    // console.log();
    // console.log();
    
    // console.log("----------------------");
    GP.printAllPlayersLootDataFrom(date);
}

main();
