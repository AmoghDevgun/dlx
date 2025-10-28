import Part from './interface';
import axios from 'axios';
import fs from "fs";
import path from "path";
import os from "os";
import { throws } from 'assert';

export default class DownloadParts{
    
    parts: Part[] = [];
    url: string;
    folderName: string;
    
    constructor(parts: Part[], url: string, id: string) {
        this.parts = parts;
        this.url = url;
        this.folderName = id;
    }

    async download() : Promise<void> {
        const baseDir = path.join(os.homedir(), "Downloads", "downloads");
        const targetDir = path.join(baseDir, this.folderName);

        for (let i = 0; i < this.parts.length; i++)
        {
            const res = await axios.get(this.url, {
                headers: {
                    Range: `bytes=${this.parts[i].start}-${this.parts[i].end}`,
                },
                responseType: "arraybuffer", // so data is raw bytes
                validateStatus: (s) => s === 206 || s === 200, // partially downloaded (206)
            });

            const fileName = path.join(targetDir, `file.part${this.parts[i].partNo}`);
            fs.writeFileSync(fileName, Buffer.from(res.data));
            console.log(`Saved ${fileName} (${res.data.byteLength} bytes)`);
        }
    }
}