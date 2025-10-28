import axios from "axios";
import downloadParts from "./DownloadPart";
import Part from './interface';


export class DownloadTask {
    id: string;
    url: string;
    statusDownload: string;
    parts: Part[] = [];

    constructor(id: string, url: string, statusDownload: string) {
        this.id = id;
        this.url = url;
        this.statusDownload = statusDownload;
    }

    async start(): Promise<void> {
		// check for range from server
		const res = await axios.head(this.url);
        const supportsRange = res.headers["accept-ranges"]?.toLowerCase() === "bytes";

        if (supportsRange){
            // Calculating number of packets to install
            const contentLength = Number(res.headers["content-length"]);
            const totalParts = Math.ceil(Number(contentLength/10000000));
			let partSize = 10000000;

            // Create 10MB * parts DownloadPart Objects
            for (let i = 0; i < totalParts; i++)
            {
 				let start = i * partSize;
				const end = Math.min((i + 1) * partSize - 1, contentLength - 1);
				
				this.parts.push({
					partNo: i,
                    start: start,
                    end: end,
                    status: "pending"
				});

            }
            
            for (let i = 0; i < this.parts.length; i++){
                console.log(this.parts[i]);
            }
            
            const dp = new downloadParts(this.parts, this.url, this.id);
            dp.download();

        }
        else
        {
            console.log("No Range Supported");
        }
    }

    pause(): void {
        console.log('pause')
    }

    resume(): void {
        console.log('resume')
    }

    stop(): void {
        console.log("stop");
    }
}
