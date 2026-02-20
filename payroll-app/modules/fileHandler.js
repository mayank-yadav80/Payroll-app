const fs = require('fs').promises;
const path = require('path');

const dataFile = path.join(__dirname, '../employees.json');

async function read() {
    try {
        const data = await fs.readFile(dataFile, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        // if file doesn't exist, return empty array
        return [];
    }
}

async function write(employees) {
    try {
        // ensure directory exists
        const dir = path.dirname(dataFile);
        await fs.mkdir(dir, { recursive: true });
        await fs.writeFile(dataFile, JSON.stringify(employees, null, 2), 'utf-8');
    } catch (err) {
        console.error('Error writing to file:', err);
        throw err;
    }
}

module.exports = { read, write };
