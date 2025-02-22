export class Item {
    constructor(logItem) {
        this._item = this._createItem(logItem);
    }

    set item(newLogItem) {
        this._item = newLogItem;
    }

    get item() {
        return this._item;
    }

    _createItem(logItem) {
        const date = new Date(logItem.timestamp * 1000);
        const datePart = date.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' });
        const dayPart = date.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '');
        const timePart = date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', hour12: false });
        const newItem = {
            rolls: [ ...logItem.Rolls ],
            awardedBy: logItem.awardedBy.replace('-WildGrowth', ''),
            awardedTo: logItem.awardedTo.replace('-WildGrowth', ''),
            itemID: logItem.itemID,
            itemLink: logItem.itemLink,
            received: logItem.received,
            winningRollType: logItem.winningRollType,
            unix: logItem.timestamp * 1000,
            fullTimestamp: `${datePart} - ${dayPart}, ${timePart}`,
            time: `${timePart}`,
            day: `${dayPart}`,
            date: `${datePart}`
        };
        return newItem;
    }

    printInfo() {
        if (this.item === undefined) {
            console.error("Eintrag ist undefiniert.");
            return;
        }

        let rollType = "";
        if (this.item.winningRollType === "MS") {
            rollType = '"Main-Spec"'.padStart(13, ' ').padEnd(15, ' ');
        } else if (this.item.winningRollType === "OS") {
            rollType = '"Off-Spec"'.padStart(12, ' ').padEnd(15, ' ');
        } else if (this.item.winningRollType === undefined && this.item.awardedTo === "|de|") {
            rollType = '"Disentchant"'.padStart(15, ' ').padEnd(15, ' ');
        } else if (this.item.winningRollType === undefined) {
            rollType = '"Sonstiges"'.padStart(13, ' ').padEnd(15, ' ');
        } 

        const wasReceived = this.item.received ? "an".padEnd(10, ' ') : "NICHT AN".padEnd(10, ' ');
        const PlayerName = this.item.awardedTo === "|de|" ? "den Entzauberer" : this.item.awardedTo;
        
        console.log(`[${this.item.fullTimestamp}]: ${this.item.itemLink.padEnd(45, ' ')} ${`(${this.item.itemID})`.padEnd(10, ' ')} wurde als ${rollType} ${wasReceived} ${PlayerName.padEnd(17, ' ')} verteilt.`);
        return;
    }

    printRolls() {

    }
}
