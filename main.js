import { GargulParser } from "./GargulParser.js";

async function main() {    
    const GP = new GargulParser();
    await GP.loadLog('./input/lootlog_ID_1_2.json');
    const date = new Date().setFullYear(2025, 1, 12);
    
    // GP.printLootData();
    // GP.printLootDataUntil(date);
    // GP.printLootDataFrom(date);
    
    // GP.printPlayerLootData('Ainthe');
    // GP.printPlayerLootDataUntil('Ainthe', date);
    // GP.printPlayerLootDataFrom('Ainthe', date);

    // GP.printAllPlayersLootData()
    // GP.printAllPlayersLootDataUntil(date);
    // GP.printAllPlayersLootDataFrom(date);

    // console.log(GP.lootData[0].item);

    // GP.lootData.forEach(item => item.printInfo());
    // GP.lootData[0].printRollsByAmount();
    // GP.lootData[0].printRollsByAmount("DESC");
    // GP.lootData[0].printRollsByAmount("ASC");

    GP.lootData.forEach(item => item.printRollsByAmount());
}

main();
