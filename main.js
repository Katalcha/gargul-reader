import fs from 'fs/promises';

async function parseLogFile(file) {
    try {
        const data = await fs.readFile(file, 'utf-8');
        const logFile = JSON.parse(data);
        return logFile;
    } catch (error) {
        console.error('Error reading File:', error);
    }
}

function createLootData(logFile) {
    let lootData = [];

    for (let item of logFile) {
        if (item.awardedTo === '|de|') {
            continue;
        }
        let date = new Date(item.timestamp * 1000);
        let datePart = date.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' });
        let day = date.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '');
        let time = date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', hour12: false });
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

    return lootData;
}

class GargulParser {
    constructor(lootData) {
        this.lootData = lootData;
    }

    get rawLootData() {
        return this.lootData;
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
            const playerName = item.awardedTo.padEnd(11, ' ');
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

async function main() {
    const logFile = await parseLogFile('./input/lootlog1.json');
    const lootData = createLootData(logFile);
    
    const GP = new GargulParser(lootData);
    GP.printAllPlayersLootData();
}

main();
