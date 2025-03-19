import { GargulReader } from "./classes/GargulReader.js";

main();

async function main() {    
    const gargulReader = new GargulReader();
    await gargulReader.init('./data/input/Naxx_16_03_25.json');

    // gargulReader.printAllPlayersLootData();
    
    const date = new Date().setFullYear(2025, 1, 12);
    const date2 = new Date(1740515346 * 1000);
    
    // gargulReader.gargulIO.writeReport("data/output/", "NULL", "19-03-25", "txt", "This is a Test Report");
    
    
    
    
    
    
    
    
    
    
    
    // gargulReader.printLootData();
    // gargulReader.printLootDataUntil(date);
    // gargulReader.printLootDataFrom(date);
    
    // gargulReader.printPlayerLootData('Ainthe');
    // gargulReader.printPlayerLootDataUntil('Ainthe', date);
    // gargulReader.printPlayerLootDataFrom('Ainthe', date);

    // gargulReader.printAllPlayersLootDataUntil(date2);
    // gargulReader.printAllPlayersLootDataFrom(date2);

    // gargulReader.items[1].printInfo();

    // gargulReader.items[4].printRollsByAmount();
    // gargulReader.items[0].printRollsByAmount("DESC");
    // gargulReader.items[0].printRollsByAmount("ASC");
    
    // gargulReader.items.forEach(item => console.log(item.printInfo()));
    gargulReader.items.forEach(item => console.log(item.printRollsByAmount()));
}
