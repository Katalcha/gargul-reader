import fs from 'fs/promises';

async function parseLootLog(file) {
    try {
        const data = await fs.readFile(file, 'utf-8');
        const jsonData = JSON.parse(data);
        return jsonData;
    } catch(error) {
        console.error('Error reading File:', error);
    }
}

function reformatLootLog(lootLog) {
    let formattedLog = [];
    
    for (let item of lootLog) {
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
        formattedLog.push(newFormat);
    }

    return formattedLog;
}

function printLootLog(formattedLog) {
    let readableLog = "";
    for (let item of formattedLog) {
        const dateString = item.fullTimestamp;
        const playerName = item.awardedTo.padEnd(13, ' ');
        const awardedItem = item.itemLink.padEnd(45, ' ');
        const itemID = item.itemID;
        readableLog += `[${dateString}]: ${playerName} erhält Item: ${awardedItem} (${itemID}). \n`;
    }
    return readableLog;
}

async function main() {
    const lootData = await parseLootLog('./input/lootlog1.json');
    const reformattedLootData = reformatLootLog(lootData);
    const readableLog = printLootLog(reformattedLootData);
    console.log(readableLog);
}

main();
