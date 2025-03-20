import fs from 'fs/promises';

export class GargulIO {
    #loadedLog;

    constructor() {
        this.#loadedLog = [];
    }

    get loadedLog() { return this.#loadedLog }
    
    async loadLog(fileURI) {
        try {
            const data = await fs.readFile(fileURI, 'utf-8');
            const logFile = JSON.parse(data);
            this.#loadedLog = logFile;
        } catch (e) {
            console.error(`Error reading File: ${e}`);
        }
    }

    async reloadLog(fileURI) {
        await this.loadLog(fileURI);
    }

    async writeReport(location, IDString, dateString, extension, report) {
        const fileName = `${IDString}_${dateString}.${extension}`;
        try {
            await fs.writeFile(`./${location}${fileName}`, report, 'utf-8');
        } catch(e) {
            console.error(`Error writing file: ${e}`);
            return;
        }
        console.log(`Successful operation!\nOutput in:\t${location}${fileName}\n`);
    }
}
