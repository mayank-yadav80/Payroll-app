const fs=require('fs');
const path=require('path');
const filePath=path.join(__dirname,'../employees.json');
async function read(){
    try{
        const data = await fs.readFile(filePath,"utf-8");
        return JSON.parse(data);
    }
    catch(err){
        console.error("Error reading file:", err);
        return [];
    }
}
async function write(data){
    try{
        await fs.writeFile(filePath,JSON.stringify(data,null,2));
    }
    catch(err){
        console.error("Error writing file:", err);
    }
}
module.exports={read,write};