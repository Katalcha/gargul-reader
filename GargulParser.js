import fs from 'fs/promises';
import { GargulItem } from './GargulItem.js';

export class GargulParser {
    #lootData;
    #awardedToFilter;
    #itemIDFilter;
    #dateFormats;
    #loadedLog;

    constructor() {
        this.#loadedLog = undefined;
        this.#lootData = [];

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
        };

        this.#dateFormats = {
            date: { day: '2-digit', month: '2-digit', year: '2-digit' },
            day: { weekday: 'short' },
            time: { hour: '2-digit', minute: '2-digit', hour12: false },
        };
    }

    get loadedLog() { return this.#loadedLog; }
    get lootData() { return this.#lootData; }
    get awardedToFilter() { return this.#awardedToFilter; }
    get itemIDFilter() { return this.#itemIDFilter; }
    get dateFormats() { return this.#dateFormats; }

    set loadedLog(newLoadedLog) { this.#loadedLog = newLoadedLog; }
    set lootData(newLootData) { this.#lootData = newLootData; }
    set awardedToFilter(newFilter) { this.#awardedToFilter = newFilter; }
    set itemIDFilter(newFilter) { this.#itemIDFilter = newFilter; }
    set dateFormats(newFormats) { this.#dateFormats = newFormats; }

    async loadLog(fileURI) {
        try {
            const data = await fs.readFile(fileURI, 'utf-8');
            const logFile = JSON.parse(data);
            this.#loadedLog = logFile;
            
            const lootData = [];
            logFile.forEach((logFileItem) => {
                lootData.push(new GargulItem(logFileItem));
            });
            
            this.lootData = lootData;
        } catch (error) {
            console.error('Error reading File:', error);
        }
    }

    printLootData() {
        let itemLog = "";
        for (const entry of this.lootData) {
            itemLog += `[${entry.data.fullTimestamp}]: ${entry.data.awardedTo === '|de|' ? 'Entzauberer'.padEnd(15, ' ') : entry.data.awardedTo.padEnd(15, ' ') } erhielt: ${entry.data.itemLink.padEnd(45, ' ')} (${entry.data.itemID}) \n`;
        }
        console.log(itemLog);
    }

    printLootDataUntil(date) {
        let itemLog = "";
        for (const entry of this.lootData) {
            if (new Date(entry.data.unix) < date) {
                itemLog += `[${entry.data.fullTimestamp}]: ${entry.data.awardedTo === '|de|' ? 'Der Entzauberer'.padEnd(15, ' ') : entry.data.awardedTo.padEnd(15, ' ')} erhielt: ${entry.data.itemLink.padEnd(45, ' ')} (${entry.data.itemID}) \n`;
            }
        }
        console.log(itemLog);
    }

    printLootDataFrom(date) {
        let itemLog = "";
        for (const entry of this.lootData) {
            if (new Date(entry.data.unix) >= date) {
                itemLog += `[${entry.data.fullTimestamp}]: ${entry.data.awardedTo === '|de|' ? 'Der Entzauberer'.padEnd(15, ' ') : entry.data.awardedTo.padEnd(15, ' ') } erhielt: ${entry.data.itemLink.padEnd(45, ' ')} (${entry.data.itemID}) \n`;
            }
        }
        console.log(itemLog);
    }

    printPlayerLootData(playerName) {
        let playerLootData = [];
        let report = "";
        let AtieshCount = 0;
        
        const playerFound = this.lootData.find(entry => entry.data.awardedTo === playerName);
        if (!playerFound) {
            console.log(`${playerName} nicht im Log auffindbar.\nIst der Name richtig geschrieben?\n`);
            return;
        }

        for (const entry of this.lootData) {
            if (entry.data.awardedTo !== playerName) { continue; }
            if (this.#awardedToFilter.includes(entry.data.awardedTo)) { continue; }
            if (Object.values(this.#itemIDFilter).includes(entry.data.itemID)) { continue; }
            playerLootData.push(entry.data);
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

        const playerFound = this.lootData.find(entry => entry.data.awardedTo === playerName);
        if (!playerFound) {
            console.log(`${playerName} nicht im Log auffindbar.\nIst der Name richtig geschrieben?\n`);
            return;
        }

        for (const entry of this.lootData) {
            if (entry.data.awardedTo !== playerName) { continue; }
            if (this.#awardedToFilter.includes(entry.data.awardedTo)) { continue; }
            if (Object.values(this.#itemIDFilter).includes(entry.data.itemID)) { continue; }
            if (new Date(entry.data.unix) < date) {
                playerLootData.push(entry.data);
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

        const playerFound = this.lootData.find(entry => entry.data.awardedTo === playerName);
        if (!playerFound) {
            console.log(`${playerName} nicht im Log auffindbar.\nIst der Name richtig geschrieben?\n`);
            return;
        }

        for (const entry of this.lootData) {
            if (entry.data.awardedTo !== playerName) { continue; }
            if (this.#awardedToFilter.includes(entry.data.awardedTo)) { continue; }
            if (Object.values(this.#itemIDFilter).includes(entry.data.itemID)) { continue; }
            if (new Date(entry.data.unix) >= date) {
                playerLootData.push(entry.data);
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
        for (const entry of this.lootData) {
            if (this.#awardedToFilter.includes(entry.data.awardedTo)) {
                continue;
            }
            nameList.push(entry.data.awardedTo);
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
        for (const entry of this.lootData) {
            if (this.#awardedToFilter.includes(entry.data.awardedTo)) {
                continue;
            }
            nameList.push(entry.data.awardedTo);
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
        for (const entry of this.lootData) {
            if (this.#awardedToFilter.includes(entry.data.awardedTo)) {
                continue;
            }
            nameList.push(entry.data.awardedTo);
        }
        nameList.sort();

        nameList = new Set(nameList);
        console.log();
        for (const playerName of nameList) {
            this.printPlayerLootDataFrom(playerName, date);
        }
    }
}
