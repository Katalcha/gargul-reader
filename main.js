import { GargulReader } from "./classes/GargulReader.js";

main();

async function main() {    
    const gargulReader = new GargulReader();
    await gargulReader.init('./data/input/Naxx_16_03_25.json');

    // gargulReader.printAllPlayersItemLog();
    
    const date = new Date().setFullYear(2025, 1, 12);
    const date2 = new Date(1740515346 * 1000);
    const date3 = new Date();
    
    // gargulReader.gargulIO.writeReport("data/output/", "NULL", "19-03-25", "txt", "This is a Test Report");
    
    
    
    // PRINT METHODS //
    
    // gargulReader.printItemLog();
    gargulReader.printAllPlayersItemLog();
    // gargulReader.printItemLogUntil(date3);
    // gargulReader.printItemLogFrom(date);
    
    // gargulReader.printPlayerItemLog('Terpenstein');
    // gargulReader.printPlayerItemLog('Zanrooki');
    // gargulReader.printPlayerItemLog('Magal');
    
    // gargulReader.printPlayerItemLogUntil('Ainthe', date);
    // gargulReader.printPlayerItemLogFrom('Ainthe', date);
    
    // gargulReader.printAllPlayersItemLogUntil(date2);
    // gargulReader.printAllPlayersItemLogFrom(date2);
    
    
    // GET METHODS //

    // const itemLog = gargulReader.getItemLog();
    // console.log(itemLog);

    // const itemLog = gargulReader.getLootDataUntil(date3);
    // console.log(itemLog);

    // const itemLog = gargulReader.getLootDataFrom(date);
    // console.log(itemLog);


    // const terp = gargulReader.getPlayerLootData('Terpenstein');
    // console.log(terp);
    // const zan = gargulReader.getPlayerLootData('Zanrooki');
    // console.log(zan);
    // const mag = gargulReader.getPlayerLootData('Magal');
    // console.log(mag);

    
    // GARGULITEM METHODS //

    // console.log(gargulReader.items[1].getInfo());

    // gargulReader.items[4].getRollsByAmount();
    // gargulReader.items[0].getRollsByAmount("DESC");
    // gargulReader.items[0].getRollsByAmount("ASC");
    
    // gargulReader.items.forEach(item => console.log(item.getInfo()));
    // gargulReader.items.forEach(item => console.log(item.getRollsByAmount()));
}
