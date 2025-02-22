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

    printRollsByAmount(sortBy = "DESC") {
        if (this.item === undefined) {
            console.error("Eintrag ist undefiniert.");
            return;
        }
        const currentItem = this.item.itemLink;
        const currentItemID = this.item.itemID;
        const toSorted = [...this.item.rolls].sort((a, b) => {
            if (sortBy === "DESC") {
                return b.amount - a.amount;
            } else if (sortBy === "ASC") {
                return a.amount - b.amount;
            } else {
                return;
            }
        });

        console.log(`Item: ${currentItem} (${currentItemID})`);
        toSorted.forEach(roll => {
            let playerClass = "";
            switch(roll.class) {
                case "warrior":
                    playerClass = "(Krieger)";
                    break;
                case "mage":
                    playerClass = "(Magier)";
                    break;
                case "hunter":
                    playerClass = "(Jäger)";
                    break;
                case "rogue":
                    playerClass = "(Schurke)";
                    break;
                case "priest":
                    playerClass = "(Priester)";
                    break;
                case "shaman":
                    playerClass = "(Schamane)";
                    break;
                case "paladin":
                    playerClass = "(Paladin)";
                    break;
                case "druid":
                    playerClass = "(Druide)";
                    break;
                case "warlock":
                    playerClass = "(Hexenmeister)";
                    break;
                default:
                    playerClass = "(Malte)";
                    break;
            }

            let classification = "";
            if (roll.classification === "MS") {
                classification = '"Main-Spec"'.padStart(13, ' ').padEnd(15, ' ');
            } else if (roll.classification === "OS") {
                classification = '"Off-Spec"'.padStart(12, ' ').padEnd(15, ' ');
            }

            let amount = String(roll.amount);
            console.log(`       ${roll.player.padEnd(15, ' ')} ${playerClass.padEnd(15, ' ')} ${`würfelte`.padEnd(10, ' ')} ${amount.padStart(3, ' ')} auf ${classification}`);
            return;
        });
        console.log();
        return;
    }
}
