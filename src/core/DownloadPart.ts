import Part from './interface';
import axios from 'axios';
import fs from "fs";
import path from "path";
import os from "os";
import mimeToExtension from "./util"

export default class DownloadParts{
    
    parts: Part[] = [];
    url: string;
    folderName: string;
    extension: string | undefined;
    
    constructor(parts: Part[], url: string, id: string) {
        this.parts = parts;
        this.url = url;
        this.folderName = id;
    }

    async download(): Promise<void> {
        const baseDir = path.join(os.homedir(), "Downloads", "downloads");
        const targetDir = path.join(baseDir, this.folderName);
        if (!fs.existsSync(targetDir)) 
        {
            fs.mkdirSync(targetDir, { recursive: true });
        }

        const head = await axios.get(this.url, { method: "HEAD" });
        const mime = head.headers["content-type"];
        this.extension = mimeToExtension(mime);

        const promises = [];

        for (let i = 0; i < this.parts.length; i++) 
        {
            const part = this.parts[i];
            const p = axios.get(this.url, {
                headers: {
                    Range: `bytes=${part.start}-${part.end}`,
                },
                responseType: "arraybuffer",
                validateStatus: (s) => s === 206 || s === 200
            }).then(res => {
                this.parts[i].status="completed";
                const fileName = path.join(targetDir, `file.part${this.parts[i].partNo}`);
                fs.writeFileSync(fileName, Buffer.from(res.data));
                console.log(`Saved ${fileName} (${res.data.byteLength} bytes)`);
            });

            promises.push(p);
        }
        await Promise.all(promises);

        const finalPath = path.join(targetDir, "complete"+this.extension);
        const writeStream = fs.createWriteStream(finalPath);

        for (let i = 0; i < this.parts.length; i++) 
        {
            const partPath = path.join(targetDir, `file.part${i}`);
            const data = fs.readFileSync(partPath);
            writeStream.write(data);
        }

        writeStream.end();

    }
    
}