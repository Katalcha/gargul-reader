import fs from 'fs/promises';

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
            this._createLootData(logFile);
        } catch (error) {
            console.error('Error reading File:', error);
        }
    }

    _createLootData(logFile) {
        let lootData = [];
        for (const item of logFile) {
            let date = new Date(item.timestamp * 1000);
            let datePart = date.toLocaleDateString('de-DE', this.dateFormats.date);
            let day = date.toLocaleDateString('de-DE', this.dateFormats.day).replace('.', '');
            let time = date.toLocaleTimeString('de-DE', this.dateFormats.time);
            let newFormat = {
                "awardedBy": item.awardedBy.replace('-WildGrowth', ''),
                "awardedTo": item.awardedTo.replace('-WildGrowth', ''),
                "itemID": item.itemID,
                "itemLink": item.itemLink,
                "received": item.received,
                "fullTimestamp": `${datePart} - ${day}, ${time}`,
                "unix": item.timestamp,
                "time": `${time}`,
                "day": `${day}`,
                "date": `${datePart}`
            };
            lootData.push(newFormat);
        }

        this.lootData = lootData;
    }

    printLootData() {
        let itemLog = "";
        for (const item of this.lootData) {
            itemLog += `[${item.fullTimestamp}]: ${item.awardedTo === '|de|' ? 'Entzauberer'.padEnd(15, ' ') : item.awardedTo.padEnd(15, ' ') } erhielt: ${item.itemLink.padEnd(45, ' ')} (${item.itemID}) \n`;
        }
        console.log(itemLog);
    }

    printLootDataUntil(date) {
        let itemLog = "";
        for (const item of this.lootData) {
            if (new Date(item.unix * 1000) < date) {
                itemLog += `[${item.fullTimestamp}]: ${item.awardedTo === '|de|' ? 'Der Entzauberer'.padEnd(15, ' ') : item.awardedTo.padEnd(15, ' ')} erhielt: ${item.itemLink.padEnd(45, ' ')} (${item.itemID}) \n`;
            }
        }
        console.log(itemLog);
    }

    printLootDataFrom(date) {
        let itemLog = "";
        for (const item of this.lootData) {
            if (new Date(item.unix * 1000) >= date) {
                itemLog += `[${item.fullTimestamp}]: ${item.awardedTo === '|de|' ? 'Der Entzauberer'.padEnd(15, ' ') : item.awardedTo.padEnd(15, ' ') } erhielt: ${item.itemLink.padEnd(45, ' ')} (${item.itemID}) \n`;
            }
        }
        console.log(itemLog);
    }

    printPlayerLootData(playerName) {
        let playerLootData = [];
        let report = "";
        let AtieshCount = 0;
        
        const playerFound = this.lootData.find(entry => entry.awardedTo === playerName);
        if (!playerFound) {
            console.log(`${playerName} nicht im Log auffindbar.\nIst der Name richtig geschrieben?\n`);
            return;
        }

        for (const item of this.lootData) {
            if (item.awardedTo !== playerName) { continue; }
            if (this._awardedToFilter.includes(item.awardedTo)) { continue; }
            if (Object.values(this._itemIDFilter).includes(item.itemID)) { continue; }
            playerLootData.push(item);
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

        const playerFound = this.lootData.find(entry => entry.awardedTo === playerName);
        if (!playerFound) {
            console.log(`${playerName} nicht im Log auffindbar.\nIst der Name richtig geschrieben?\n`);
            return;
        }

        for (const item of this.lootData) {
            if (item.awardedTo !== playerName) { continue; }
            if (this._awardedToFilter.includes(item.awardedTo)) { continue; }
            if (Object.values(this._itemIDFilter).includes(item.itemID)) { continue; }
            if (new Date(item.unix * 1000) < date) {
                playerLootData.push(item);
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

        const playerFound = this.lootData.find(entry => entry.awardedTo === playerName);
        if (!playerFound) {
            console.log(`${playerName} nicht im Log auffindbar.\nIst der Name richtig geschrieben?\n`);
            return;
        }

        for (const item of this.lootData) {
            if (item.awardedTo !== playerName) { continue; }
            if (this._awardedToFilter.includes(item.awardedTo)) { continue; }
            if (Object.values(this._itemIDFilter).includes(item.itemID)) { continue; }
            if (new Date(item.unix * 1000) >= date) {
                playerLootData.push(item);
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
        for (const item of this.lootData) {
            if (this._awardedToFilter.includes(item.awardedTo)) {
                continue;
            }
            nameList.push(item.awardedTo);
        }
        nameList.sort();
        
        nameList = new Set(nameList);
        // console.log(`Spieler im Logfile:\n`);
        // for (const playerName of nameList) {
        //     console.log(playerName);
        // }
        console.log();
        for (const playerName of nameList) {
            this.printPlayerLootData(playerName);
        }
    }

    printAllPlayersLootDataUntil(date) {
        let nameList = [];
        for (const item of this.lootData) {
            if (this._awardedToFilter.includes(item.awardedTo)) {
                continue;
            }
            nameList.push(item.awardedTo);
        }
        nameList.sort();

        nameList = new Set(nameList);
        // console.log(`Spieler im Logfile:\n`);
        // for (const playerName of nameList) {
        //     console.log(playerName);
        // }
        console.log();
        for (const playerName of nameList) {
            this.printPlayerLootDataUntil(playerName, date);
        }
    }

    printAllPlayersLootDataFrom(date) {
        let nameList = [];
        for (const item of this.lootData) {
            if (this._awardedToFilter.includes(item.awardedTo)) {
                continue;
            }
            nameList.push(item.awardedTo);
        }
        nameList.sort();

        nameList = new Set(nameList);
        // console.log(`Spieler im Logfile:\n`);
        // for (const playerName of nameList) {
        //     console.log(playerName);
        // }
        console.log();
        for (const playerName of nameList) {
            this.printPlayerLootDataFrom(playerName, date);
        }
    }
}
