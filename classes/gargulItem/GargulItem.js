export class GargulItem {
    #data;

    constructor(logItem) {
        this.#data = this.#createItem(logItem);
    }

    get data() { return this.#data }
    set data(newData) { this.#data = newData }

    #createItem(logItem) {
        const date = new Date(logItem.timestamp * 1000);
        const datePart = date.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' });
        const dayPart = date.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '');
        const timePart = date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', hour12: false });
        
        let rollType = "";
        switch(logItem.winningRollType) {
            case "MS":
                rollType = "Main-Spec";
                break;
            case "OS":
                rollType = "Off-Spec";
                break;
            case "Raid OS":
                rollType = "Off-Spec";
            case undefined:
                if (logItem.awardedTo === "|de|") {
                    rollType = "Disentchant";
                    break;
                } else if (logItem.itemID === 22726) {
                    rollType = "Legendary-Quest";
                    break;
                } else {
                    rollType = "Sonstiges";
                    break;
                }
            default:
                rollType = "Undefiniert";
        }

        let awardedTo = logItem.awardedTo.replace('-WildGrowth', '');
        if (awardedTo === "|de|") {
            awardedTo = "Entzauberer";
        }

        const newItem = {
            rolls: [ ...logItem.Rolls ],
            awardedBy: logItem.awardedBy.replace('-WildGrowth', ''),
            awardedTo: awardedTo,
            itemID: logItem.itemID,
            itemLink: logItem.itemLink,
            received: logItem.received,
            winningRollType: rollType,
            unix: logItem.timestamp * 1000,
            fullTimestamp: `${datePart} - ${dayPart}, ${timePart}`,
            time: `${timePart}`,
            day: `${dayPart}`,
            date: `${datePart}`
        };
        return newItem;
    }

    getInfo() {
        return this.data;
    }

    printInfo() {
        if (this.#data === undefined) {
            console.error("Eintrag ist undefiniert.");
            return;
        }

        const wasReceived = this.#data.received ? "erhielt".padEnd(13, ' ') : "ERHIELT NICHT".padEnd(8, ' ');
        const logLine = `[${this.#data.fullTimestamp}]: ${this.#data.awardedTo.padEnd(17, ' ')} ${wasReceived} ${`(${this.#data.itemID})`.padEnd(8, ' ')} ${this.#data.itemLink.padEnd(45, ' ')} als ${this.#data.winningRollType}`;

        console.log(logLine);
    }

    getRollsByAmount(sortBy = "DESC") {
        if (this.#data === undefined) {
            const err = new Error("Eintrag ist undefiniert.");
            console.error(err);
            return err;
        }

        let logLine = "";

        if (this.#data.rolls.length === 0) {
            if (this.#data.winningRollType === "Sonstiges") {
                logLine += `${`(${this.#data.itemID})`.padEnd(8, ' ')} ${this.#data.itemLink.padEnd(35, ' ')} direkt an ${this.#data.awardedTo.padEnd(12, ' ')} mit Grund "unrelevantes Item"\n`;
            } else if (this.#data.winningRollType === "Legendary-Quest") {
                logLine += `${`(${this.#data.itemID})`.padEnd(8, ' ')} ${this.#data.itemLink.padEnd(35, ' ')} direkt an ${this.#data.awardedTo.padEnd(12, ' ')} mit Grund "${this.#data.winningRollType}"\n`;
            } else if (this.#data.awardedTo === "Entzauberer") {
                logLine += `${`(${this.#data.itemID})`.padEnd(8, ' ')} ${this.#data.itemLink.padEnd(35, ' ')} direkt an ${this.#data.awardedTo.padEnd(12, ' ')} mit Grund "Disentchant"\n`;
            } else {
                logLine += `${`(${this.#data.itemID})`.padEnd(8, ' ')} ${this.#data.itemLink.padEnd(35, ' ')} direkt an ${this.#data.awardedTo.padEnd(12, ' ')} OHNE ERSICHTLICHEN GRUND\n`;
            }
            return logLine;
        }

        const toSorted = [...this.#data.rolls].sort((a, b) => {
            if (sortBy === "DESC") { return b.amount - a.amount; }
            else if (sortBy === "ASC") { return a.amount - b.amount; } 
        });
        
        logLine += `${`(${this.#data.itemID})`.padEnd(8, ' ')} ${this.#data.itemLink.padEnd(35, ' ')} an ${this.#data.awardedTo}:\n`;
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
            if (roll.classification === "MS") { classification = '"Main-Spec"'.padStart(13, ' ').padEnd(15, ' '); }
            else if (roll.classification === "OS") { classification = '"Off-Spec"'.padStart(12, ' ').padEnd(15, ' '); }

            let amount = String(roll.amount);
            logLine += `\t${roll.player.padEnd(15, ' ')} ${playerClass.padEnd(15, ' ')} ${`würfelte`.padEnd(10, ' ')} ${amount.padStart(3, ' ')} auf ${classification}\n`;
            return;
        });

        return logLine;
    }

    printRollsByAmount(sortBy = "DESC") {}
}
