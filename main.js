import { GargulReader } from "./classes/GargulReader.js";

main();

async function main() {    
    const gargulReader = new GargulReader();
    await gargulReader.init('./data/input/Naxx_16_03_25.json');

    gargulReader.printAllPlayersLootData();
    
    const date = new Date().setFullYear(2025, 1, 12);
    const date2 = new Date(1740515346 * 1000);
    
    // gargulParser.io.writeReport("output/", "NULL", "19-03-25", "txt", "This is a Test Report");
    
    
    
    
    
    
    
    
    
    
    
    // gargulParser.printLootData();
    // gargulParser.printLootDataUntil(date);
    // gargulParser.printLootDataFrom(date);
    
    // gargulParser.printPlayerLootData('Ainthe');
    // gargulParser.printPlayerLootDataUntil('Ainthe', date);
    // gargulParser.printPlayerLootDataFrom('Ainthe', date);

    // gargulParser.printAllPlayersLootDataUntil(date2);
    // gargulParser.printAllPlayersLootDataFrom(date2);

    // gargulParser.items[1].printInfo();

    // gargulParser.items.forEach(item => item.printInfo());
    // gargulParser.items[4].printRollsByAmount();
    // gargulParser.items[0].printRollsByAmount("DESC");
    // gargulParser.items[0].printRollsByAmount("ASC");

    // gargulParser.items.forEach(item => item.printRollsByAmount());
}
