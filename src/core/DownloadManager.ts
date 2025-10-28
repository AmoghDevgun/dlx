import { DownloadTask } from "./DownloadTask";

class DownloadManager {
    id: string;
    url: string;
    statusDownload: string;
    task: DownloadTask;

    constructor(url: string) {
        this.id = Math.random().toString(36).substr(2, 9);
        this.url = url;
        this.statusDownload = "new";
        this.task = new DownloadTask(this.id, this.url, this.statusDownload);
    }

    startDownload(id: string): void {
        // add download url to list
        this.task.start();
    }

    pauseDownload(id: string): void {
        this.task.pause();
    }

    resumeDownload(id: string): void {
        this.task.resume();
    }

    stopDownload(id: string): void {
        this.task.stop();
    }

    getId(): string {
        return this.id;
    }


}

const args = process.argv.slice(2);

if (!args[0]) {
    console.error("Please provide a URL!");
    process.exit(1);
}

const manager = new DownloadManager(args[0]);
const id1 = manager.getId();
console.log(id1);
manager.startDownload(id1);
