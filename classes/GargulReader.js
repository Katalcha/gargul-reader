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
        this.#awardedToFilter = ['Entzauberer'];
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

    getItemLog() {
        let itemLog = [];
        for (const item of this.#items) {
            itemLog.push(item.getInfo());
        }
        return itemLog;
    }    

    getItemLogUntil(date) {
        let itemLog = [];
        for (const item of this.#items) {
            if (new Date(item.data.unix) < date) {
                itemLog.push(item.getInfo());
            }
        }
        return itemLog;
    }

    getItemLogFrom(date) {
        let itemLog = [];
        for (const item of this.#items) {
            if (new Date(item.data.unix) >= date) {
                itemLog.push(item.getInfo());
            }
        }
        return itemLog;
    }

    getPlayerItemLog(playerName) {
        let itemLog = [];

        const playerFound = this.#items.find(item => item.data.awardedTo === playerName);
        if (!playerFound) {
            // const err = new Error(`"${playerName}" ist nicht im Log auffindbar oder war nicht anwesend. Ist der Name richtig geschrieben?`);
            itemLog.push(null);
            return itemLog;
        }

        let playerLootData = [];
        for (const item of this.#items) {
            if (item.data.awardedTo !== playerName) { continue; }
            if (this.#awardedToFilter.includes(item.data.awardedTo)) { continue; }
            if (Object.values(this.#itemIDFilter).includes(item.data.itemID)) { continue; }
            playerLootData.push(item);
        }

        if (playerLootData.length === 0) {
            itemLog.push(undefined)
            return itemLog;
        }

        for (const item of playerLootData) {
            itemLog.push(item.getInfo());
        }

        return itemLog;
    }

   
    printItemLog() {
        if (this.#items.length < 1) {
            console.error("Keine Daten eingelesen. Zuerst mit GargulReader.init(log.json) initialisieren.");
            return;
        }

        let itemLog = "";
        for (const item of this.#items) {
            itemLog += `${item.getInfo()}\n`;
        }
        console.log(itemLog);
    }

    printItemLogUntil(date) {
        let itemLog = "";
        for (const item of this.#items) {
            if (new Date(item.data.unix) < date) {
                itemLog += `${item.getInfo()}\n`;
            }
        }
        console.log(itemLog);
    }

    printItemLogFrom(date) {
        let itemLog = "";
        for (const item of this.#items) {
            if (new Date(item.data.unix) >= date) {
                itemLog += `${item.getInfo()}\n`;
            }
        }
        console.log(itemLog);
    }

    printPlayerItemLog(playerName) {
        let itemLog = "";

        const playerFound = this.#items.find(item => item.data.awardedTo === playerName);
        if (!playerFound) {
            itemLog = `"${playerName}" ist nicht im Log auffindbar oder war nicht anwesend. Ist der Name richtig geschrieben?`;
            console.error(itemLog);
            return;
        }

        let playerLootData = [];
        for (const item of this.#items) {
            if (item.data.awardedTo !== playerName) { continue; }
            if (this.#awardedToFilter.includes(item.data.awardedTo)) { continue; }
            if (Object.values(this.#itemIDFilter).includes(item.data.itemID)) { continue; }
            playerLootData.push(item);
        }

        if (playerLootData.length === 0) {
            itemLog = `"${playerName}" hat kein relevantes Item bekommen.\n`;
            console.log(itemLog);
            return;
        }

        let AtieshCount = 0;
        for (const item of playerLootData) {
            const AtieshCollector = (item.awardedTo === 'Ainthe' || item.awardedTo === 'Terpenstein') && item.itemID === 22726;
            if (AtieshCollector) { AtieshCount++; }
            itemLog += `${item.getInfo()}\n`;
        }

        if (AtieshCount > 0) { itemLog += `Atiesh Bruchstückanzahl: ${AtieshCount} \n`; }

        console.log(itemLog);
    }

    printPlayerItemLogUntil(playerName, date) {
        let itemLog = "";

        const playerFound = this.#items.find(item => item.data.awardedTo === playerName);
        if (!playerFound) {
            itemLog = `"${playerName}" ist nicht im Log auffindbar oder war nicht anwesend. Ist der Name richtig geschrieben?`;
            console.error(itemLog);
            return;
        }

        let playerLootData = [];
        for (const item of this.#items) {
            if (item.data.awardedTo !== playerName) { continue; }
            if (this.#awardedToFilter.includes(item.data.awardedTo)) { continue; }
            if (Object.values(this.#itemIDFilter).includes(item.data.itemID)) { continue; }
            if (new Date(item.data.unix) < date) {
                playerLootData.push(item.data);
            }
        }

        if (playerLootData[0] === undefined) {
            itemLog += `${playerName} hat kein relevantes Item bekommen.\n`;
        }

        let AtieshCount = 0;
        for (const item of playerLootData) {
            const AtieshCollector = item.awardedTo === 'Ainthe' && item.itemID === 22726;
            if (AtieshCollector) {
                AtieshCount++;
            }
            itemLog += `[${item.fullTimestamp}]: ${item.awardedTo.padEnd(15, ' ')} erhielt: ${item.itemLink.padEnd(34, ' ')} (${item.itemID}) \n`;
        }

        if (AtieshCount > 0) {
            itemLog += `Atiesh Bruchstückanzahl: ${AtieshCount} \n`;
        }

        console.log(itemLog);
    }

    printPlayerItemLogFrom(playerName, date) {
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

    printAllPlayersItemLog() {
        let nameList = [];
        for (const item of this.#items) {
            if (this.#awardedToFilter.includes(item.data.awardedTo)) {
                continue;
            }
            nameList.push(item.data.awardedTo);
        }
        
        nameList.sort();    
        nameList = new Set(nameList);
        for (const playerName of nameList) {
            this.printPlayerItemLog(playerName);
        }
    }

    printAllPlayersItemLogUntil(date) {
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
            this.printPlayerItemLogUntil(playerName, date);
        }
    }

    printAllPlayersItemLogFrom(date) {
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
            this.printPlayerItemLogFrom(playerName, date);
        }
    }
}
