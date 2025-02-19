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

async function main() {
    const lootData = await parseLootLog('./files/raid1.json');
    console.log(lootData);
}

main();
