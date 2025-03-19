import fs from 'fs/promises';

export class IO {
    #loadedLog;

    constructor() {
        this.#loadedLog = [];
    }

    get loadedLog() { return this.#loadedLog }
    // set loadedLog(newLoadedLog) { this.#loadedLog = newLoadedLog }
    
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
        console.log(`Successful output in:\t${location}${fileName}`);
    }
}
