import fs from 'fs/promises';

export class GargulReader {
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
            console.error('Error reading File:', e);
        }
    }

    async reloadLog(fileURI) {
        await this.loadLog(fileURI);
    }
}