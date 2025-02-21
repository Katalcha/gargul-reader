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
        const datePart = date
            .toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' });
        
        const dayPart = date
            .toLocaleDateString('de-DE', { weekday: 'short' })
            .replace('.', '');

        const timePart = date
            .toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', hour12: false });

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

    }
}
