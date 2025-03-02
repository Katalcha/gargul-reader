import { GargulParser } from "./GargulParser.js";

async function main() {    
    const GP = new GargulParser();
    await GP.loadLog('./input/Naxx_02_03_25.json');
    const date = new Date().setFullYear(2025, 1, 12);
    const date2 = new Date(1740515346 * 1000);
    // GP.printLootData();
    // GP.printLootDataUntil(date);
    // GP.printLootDataFrom(date);
    
    // GP.printPlayerLootData('Ainthe');
    // GP.printPlayerLootDataUntil('Ainthe', date);
    // GP.printPlayerLootDataFrom('Ainthe', date);

    GP.printAllPlayersLootData()
    // GP.printAllPlayersLootDataUntil(date2);
    // GP.printAllPlayersLootDataFrom(date2);

    // GP.lootData[1].printInfo();

    // GP.lootData.forEach(item => item.printInfo());
    // GP.lootData[4].printRollsByAmount();
    // GP.lootData[0].printRollsByAmount("DESC");
    // GP.lootData[0].printRollsByAmount("ASC");

    // GP.lootData.forEach(item => item.printRollsByAmount());
}

main();
