import { GargulIO } from './gargulIO/GargulIO.js'
import { GargulItem } from './gargulItem/GargulItem.js';

export class GargulReader {
    #items;
    #awardedToFilter;
    #itemIDFilter;
    #dateFormats;

    constructor() {
        this.gargulIO = new GargulIO();
        
        this.#items = [];
        this.#awardedToFilter = ['|de|'];
        this.#itemIDFilter = {
            '[Muster: Runenverzierte Lederhose]': 15765,
            '[Kodex: Gebet der Seelenstärke II]': 17414,
            '[Geißelstein des Verderbers]': 12843, 
            '[Sternrubin]': 7910, 
            '[Eterniumschließkassette]': 5760, 
            '[Pläne: Strahlende Gamaschen]': 12713, 
            '[Essenz des Untodes]': 12808, 
            '[Kriegsfürst 5]': 19262,
            '[Muster: Teufelsstoffkapuze]': 14496,
            '[Aquamarin]': 7909,
            '[Makelloser schwarzer Diamant]': 18335,
            '[Muster: Teufelsstoffrobe]': 14506,
            '[Foliant des Frostzauberschutzes V]': 22890,
            '[Muster: Teufelsstoffschultern]': 14508,
        };
        this.#dateFormats = {
            date: { day: '2-digit', month: '2-digit', year: '2-digit' },
            day: { weekday: 'short' },
            time: { hour: '2-digit', minute: '2-digit', hour12: false },
        };
    }

    get items() { return this.#items; }
    
    get awardedToFilter() { return this.#awardedToFilter; }
    set awardedToFilter(newFilter) { this.#awardedToFilter = newFilter; }
    
    get itemIDFilter() { return this.#itemIDFilter; }
    set itemIDFilter(newFilter) { this.#itemIDFilter = newFilter; }
    
    get dateFormats() { return this.#dateFormats; }
    set dateFormats(newFormats) { this.#dateFormats = newFormats; }

    async init(fileURI) {
        await this.gargulIO.loadLog(fileURI);
        this.#createItems(this.gargulIO);
    }

    #createItems(gargulIO) {
        try {
            let convertedItems = 0;
            gargulIO.loadedLog.forEach(item => {
                this.#items.push(new GargulItem(item));
                convertedItems++;
            });
            console.log(`\nSuccessful created ${convertedItems} Items\n`);
        } catch (e) {
            console.error('Error during creation:\n', e);
        }
    }

    printLootData() {
        // let itemLog = "";
        // for (const item of this.#items) {
        //     itemLog += `[${item.data.fullTimestamp}]: ${item.data.awardedTo === '|de|' ? 'Entzauberer'.padEnd(15, ' ') : item.data.awardedTo.padEnd(15, ' ') } erhielt: ${item.data.itemLink.padEnd(45, ' ')} (${item.data.itemID}) \n`;
        // }
        // console.log(itemLog);

        let lootData = "";
        for (const item of this.#items) {
            lootData += item.printInfo() + "\n";
        }
        console.log(lootData);
    }

    printLootDataUntil(date) {
        let itemLog = "";
        for (const item of this.#items) {
            if (new Date(item.data.unix) < date) {
                itemLog += `[${item.data.fullTimestamp}]: ${item.data.awardedTo === '|de|' ? 'Der Entzauberer'.padEnd(15, ' ') : item.data.awardedTo.padEnd(15, ' ')} erhielt: ${item.data.itemLink.padEnd(45, ' ')} (${item.data.itemID}) \n`;
            }
        }
        console.log(itemLog);
    }

    printLootDataFrom(date) {
        let itemLog = "";
        for (const item of this.#items) {
            if (new Date(item.data.unix) >= date) {
                itemLog += `[${item.data.fullTimestamp}]: ${item.data.awardedTo === '|de|' ? 'Der Entzauberer'.padEnd(15, ' ') : item.data.awardedTo.padEnd(15, ' ') } erhielt: ${item.data.itemLink.padEnd(45, ' ')} (${item.data.itemID}) \n`;
            }
        }
        console.log(itemLog);
    }

    printPlayerLootData(playerName) {
        let playerLootData = [];
        let report = "";
        let AtieshCount = 0;
        
        const playerFound = this.#items.find(item => item.data.awardedTo === playerName);
        if (!playerFound) {
            console.log(`${playerName} nicht im Log auffindbar.\nIst der Name richtig geschrieben?\n`);
            return;
        }

        for (const item of this.#items) {
            if (item.data.awardedTo !== playerName) { continue; }
            if (this.#awardedToFilter.includes(item.data.awardedTo)) { continue; }
            if (Object.values(this.#itemIDFilter).includes(item.data.itemID)) { continue; }
            playerLootData.push(item.data);
        }

        if (playerLootData[0] === undefined) {
            report += `${playerName} hat kein relevantes Item bekommen.\n`;
        }

        for (const item of playerLootData) {
            const isAinthe = item.awardedTo === 'Ainthe' && item.itemID === 22726;
            if (isAinthe) { AtieshCount++; }
            report += `[${item.fullTimestamp}]: ${item.awardedTo.padEnd(15, ' ')} erhielt: ${item.itemLink.padEnd(39, ' ')} (${item.itemID}) \n`;
        }

        if (AtieshCount > 0) {
            report += `Atiesh Bruchstückanzahl: ${AtieshCount} \n`;
        }

        console.log(report);
    }

    printPlayerLootDataUntil(playerName, date) {
        let playerLootData = [];
        let report = "";
        let AtieshCount = 0;

        const playerFound = this.#items.find(item => item.data.awardedTo === playerName);
        if (!playerFound) {
            console.log(`${playerName} nicht im Log auffindbar.\nIst der Name richtig geschrieben?\n`);
            return;
        }

        for (const item of this.#items) {
            if (item.data.awardedTo !== playerName) { continue; }
            if (this.#awardedToFilter.includes(item.data.awardedTo)) { continue; }
            if (Object.values(this.#itemIDFilter).includes(item.data.itemID)) { continue; }
            if (new Date(item.data.unix) < date) {
                playerLootData.push(item.data);
            }
        }

        if (playerLootData[0] === undefined) {
            report += `${playerName} hat kein relevantes Item bekommen.\n`;
        }

        for (const item of playerLootData) {
            const isAinthe = item.awardedTo === 'Ainthe' && item.itemID === 22726;
            if (isAinthe) {
                AtieshCount++;
            }
            report += `[${item.fullTimestamp}]: ${item.awardedTo.padEnd(15, ' ')} erhielt: ${item.itemLink.padEnd(34, ' ')} (${item.itemID}) \n`;
        }

        if (AtieshCount > 0) {
            report += `Atiesh Bruchstückanzahl: ${AtieshCount} \n`;
        }

        console.log(report);
    }

    printPlayerLootDataFrom(playerName, date) {
        let playerLootData = [];
        let report = "";
        let AtieshCount = 0;

        const playerFound = this.#items.find(item => item.data.awardedTo === playerName);
        if (!playerFound) {
            console.log(`${playerName} nicht im Log auffindbar.\nIst der Name richtig geschrieben?\n`);
            return;
        }

        for (const item of this.#items) {
            if (item.data.awardedTo !== playerName) { continue; }
            if (this.#awardedToFilter.includes(item.data.awardedTo)) { continue; }
            if (Object.values(this.#itemIDFilter).includes(item.data.itemID)) { continue; }
            if (new Date(item.data.unix) >= date) {
                playerLootData.push(item.data);
            }
        }

        if (playerLootData[0] === undefined) {
            report += `${playerName} hat kein relevantes Item bekommen.\n`;
        }

        for (const item of playerLootData) {
            const isAinthe = item.awardedTo === 'Ainthe' && item.itemID === 22726;
            if (isAinthe) {
                AtieshCount++;
            }
            report += `[${item.fullTimestamp}]: ${item.awardedTo.padEnd(15, ' ')} erhielt: ${item.itemLink.padEnd(34, ' ')} (${item.itemID}) \n`;
        }

        if (AtieshCount > 0) {
            report += `Atiesh Bruchstückanzahl: ${AtieshCount} \n`;
        }

        console.log(report);
    }

    printAllPlayersLootData() {
        let nameList = [];
        for (const item of this.#items) {
            if (this.#awardedToFilter.includes(item.data.awardedTo)) {
                continue;
            }
            nameList.push(item.data.awardedTo);
        }
        nameList.sort();    
        nameList = new Set(nameList);
        console.log();
        for (const playerName of nameList) {
            this.printPlayerLootData(playerName);
        }
    }

    printAllPlayersLootDataUntil(date) {
        let nameList = [];
        for (const item of this.#items) {
            if (this.#awardedToFilter.includes(item.data.awardedTo)) {
                continue;
            }
            nameList.push(item.data.awardedTo);
        }
        nameList.sort();

        nameList = new Set(nameList);
        console.log();
        for (const playerName of nameList) {
            this.printPlayerLootDataUntil(playerName, date);
        }
    }

    printAllPlayersLootDataFrom(date) {
        let nameList = [];
        for (const item of this.#items) {
            if (this.#awardedToFilter.includes(item.data.awardedTo)) {
                continue;
            }
            nameList.push(item.data.awardedTo);
        }
        nameList.sort();

        nameList = new Set(nameList);
        console.log();
        for (const playerName of nameList) {
            this.printPlayerLootDataFrom(playerName, date);
        }
    }
}
