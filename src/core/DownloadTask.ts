export class DownloadTask {
    id: string;
    url: string;
    statusDownload: string;

    constructor(id: string, url: string, statusDownload: string) {
        this.id = id;
        this.url = url;
        this.statusDownload = statusDownload;
    }

    start(): void {
        console.log('starting')
    }

    pause(): void {
        console.log('pause')
    }

    resume(): void {
        console.log('resume')
    }
}