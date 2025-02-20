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

    get lootData() {
        return this._lootData;
    }
    
    get awardedToFilter() {
        return this._awardedToFilter;
    }
    
    get itemIDFilter() {
        return this._itemIDFilter;
    }
    
    get dateFormats() {
        return this._dateFormats;
    }

    set lootData(newLootData) {
        this._lootData = newLootData;
    }

    set awardedToFilter(newFilter) {
        this._awardedToFilter = newFilter;
    }

    set itemIDFilter(newFilter) {
        this._itemIDFilter = newFilter;
    }

    set dateFormats(newFormats) {
        this._dateFormats = newFormats;
    }

    async loadLogFile(file) {
        try {
            const data = await fs.readFile(file, 'utf-8');
            const logFile = JSON.parse(data);
            
            this._createLootData(logFile);

        } catch (error) {
            console.error('Error reading File:', error);
        }
    }

    _createLootData(logFile) {
        let lootData = [];
        for (let item of logFile) {
            // filter disentchant and therefore most of green items
            if (this._awardedToFilter.includes(item.awardedTo)) {
                continue;
            }

            // filter other green items
            if (Object.values(this._itemIDFilter).includes(item.itemID)) {
                continue;
            }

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
            const dateString = item.fullTimestamp;
            const playerName = item.awardedTo.padEnd(13, ' ');
            const awardedItem = item.itemLink.padEnd(45, ' ');
            const itemID = item.itemID;
            itemLog += `[${dateString}]: ${playerName} erhielt: ${awardedItem} (${itemID}) \n`;
        }
        console.log(itemLog);
    }

    printPlayerLootData(playerName) {
        let playerLootData = [];
        for (const item of this.lootData) {
            if (item.awardedTo !== playerName) {
                continue;
            }
            playerLootData.push(item);
        }

        if (playerLootData[0] === undefined) {
            console.log(`${playerName} war nicht Anwesend oder hat kein Item erhalten.\n`);
            return;
        }

        let report = "";
        let AtieshCount = 0;
        for (const item of playerLootData) {
            const isAinthe = item.awardedTo === 'Ainthe' && item.itemID === 22726;
            if (isAinthe) {
                AtieshCount++;
            }

            const dateString = item.fullTimestamp;
            const playerName = item.awardedTo.padEnd(12, ' ');
            const awardedItem = item.itemLink.padEnd(34, ' ');
            const itemID = item.itemID;
            report += `[${dateString}]: ${playerName} erhielt: ${awardedItem} (${itemID}) \n`;
        }

        if (AtieshCount > 0) {
            report += `Atiesh Bruchstückanzahl: ${AtieshCount} \n`;
        }

        console.log(report);
    }

    printAllPlayersLootData() {
        let nameList = [];
        for (const item of this.lootData) {
            nameList.push(item.awardedTo);
        }

        nameList = new Set(nameList);
        for (const playerName of nameList) {
            this.printPlayerLootData(playerName);
        }

    }
}
