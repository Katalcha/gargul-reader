import fs from 'fs/promises';
import { Item } from './Item.js';

export class GargulParser {
    constructor() {
        this._lootData = [];

        this._awardedToFilter = ['|de|'];
        this._itemIDFilter = {
            '[Geißelstein des Verderbers]': 12843, 
            '[Sternrubin]': 7910, 
            '[Eterniumschließkassette]': 5760, 
            '[Pläne: Strahlende Gamaschen]': 12713, 
            '[Essenz des Untodes]': 12808, 
            '[Kriegsfürst 5]': 19262,
        };

        this._dateFormats = {
            date: { day: '2-digit', month: '2-digit', year: '2-digit' },
            day: { weekday: 'short' },
            time: { hour: '2-digit', minute: '2-digit', hour12: false },
        };
    }

    get lootData() { return this._lootData; }
    get awardedToFilter() { return this._awardedToFilter; }
    get itemIDFilter() { return this._itemIDFilter; }
    get dateFormats() { return this._dateFormats; }

    set lootData(newLootData) { this._lootData = newLootData; }
    set awardedToFilter(newFilter) { this._awardedToFilter = newFilter; }
    set itemIDFilter(newFilter) { this._itemIDFilter = newFilter; }
    set dateFormats(newFormats) { this._dateFormats = newFormats; }

    async loadLogFile(fileURI) {
        try {
            const data = await fs.readFile(fileURI, 'utf-8');
            const logFile = JSON.parse(data);
            logFile.forEach(logFileItem => this.lootData.push(new Item(logFileItem)));
        } catch (error) {
            console.error('Error reading File:', error);
        }
    }

    printLootData() {
        let itemLog = "";
        for (const entry of this.lootData) {
            itemLog += `[${entry.item.fullTimestamp}]: ${entry.item.awardedTo === '|de|' ? 'Entzauberer'.padEnd(15, ' ') : entry.item.awardedTo.padEnd(15, ' ') } erhielt: ${entry.item.itemLink.padEnd(45, ' ')} (${entry.item.itemID}) \n`;
        }
        console.log(itemLog);
    }

    printLootDataUntil(date) {
        let itemLog = "";
        for (const entry of this.lootData) {
            if (new Date(entry.item.unix) < date) {
                itemLog += `[${entry.item.fullTimestamp}]: ${entry.item.awardedTo === '|de|' ? 'Der Entzauberer'.padEnd(15, ' ') : entry.item.awardedTo.padEnd(15, ' ')} erhielt: ${entry.item.itemLink.padEnd(45, ' ')} (${entry.item.itemID}) \n`;
            }
        }
        console.log(itemLog);
    }

    printLootDataFrom(date) {
        let itemLog = "";
        for (const entry of this.lootData) {
            if (new Date(entry.item.unix) >= date) {
                itemLog += `[${entry.item.fullTimestamp}]: ${entry.item.awardedTo === '|de|' ? 'Der Entzauberer'.padEnd(15, ' ') : entry.item.awardedTo.padEnd(15, ' ') } erhielt: ${entry.item.itemLink.padEnd(45, ' ')} (${entry.item.itemID}) \n`;
            }
        }
        console.log(itemLog);
    }

    printPlayerLootData(playerName) {
        let playerLootData = [];
        let report = "";
        let AtieshCount = 0;
        
        const playerFound = this.lootData.find(entry => entry.item.awardedTo === playerName);
        if (!playerFound) {
            console.log(`${playerName} nicht im Log auffindbar.\nIst der Name richtig geschrieben?\n`);
            return;
        }

        for (const entry of this.lootData) {
            if (entry.item.awardedTo !== playerName) { continue; }
            if (this._awardedToFilter.includes(entry.item.awardedTo)) { continue; }
            if (Object.values(this._itemIDFilter).includes(entry.item.itemID)) { continue; }
            playerLootData.push(entry.item);
        }

        if (playerLootData[0] === undefined) {
            report += `${playerName} hat kein relevantes Item bekommen.\n`;
        }

        for (const item of playerLootData) {
            const isAinthe = item.awardedTo === 'Ainthe' && item.itemID === 22726;
            if (isAinthe) { AtieshCount++; }
            report += `[${item.fullTimestamp}]: ${item.awardedTo.padEnd(15, ' ')} erhielt: ${item.itemLink.padEnd(34, ' ')} (${item.itemID}) \n`;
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

        const playerFound = this.lootData.find(entry => entry.item.awardedTo === playerName);
        if (!playerFound) {
            console.log(`${playerName} nicht im Log auffindbar.\nIst der Name richtig geschrieben?\n`);
            return;
        }

        for (const entry of this.lootData) {
            if (entry.item.awardedTo !== playerName) { continue; }
            if (this._awardedToFilter.includes(entry.item.awardedTo)) { continue; }
            if (Object.values(this._itemIDFilter).includes(entry.item.itemID)) { continue; }
            if (new Date(entry.item.unix) < date) {
                playerLootData.push(entry.item);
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

        const playerFound = this.lootData.find(entry => entry.item.awardedTo === playerName);
        if (!playerFound) {
            console.log(`${playerName} nicht im Log auffindbar.\nIst der Name richtig geschrieben?\n`);
            return;
        }

        for (const entry of this.lootData) {
            if (entry.item.awardedTo !== playerName) { continue; }
            if (this._awardedToFilter.includes(entry.item.awardedTo)) { continue; }
            if (Object.values(this._itemIDFilter).includes(entry.item.itemID)) { continue; }
            if (new Date(entry.item.unix) >= date) {
                playerLootData.push(entry.item);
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
            if (this._awardedToFilter.includes(entry.item.awardedTo)) {
                continue;
            }
            nameList.push(entry.item.awardedTo);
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
            if (this._awardedToFilter.includes(entry.item.awardedTo)) {
                continue;
            }
            nameList.push(entry.item.awardedTo);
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
            if (this._awardedToFilter.includes(entry.item.awardedTo)) {
                continue;
            }
            nameList.push(entry.item.awardedTo);
        }
        nameList.sort();

        nameList = new Set(nameList);
        console.log();
        for (const playerName of nameList) {
            this.printPlayerLootDataFrom(playerName, date);
        }
    }
}
