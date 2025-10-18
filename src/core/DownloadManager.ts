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

    startDownload(url: string): void {
        this.task.start();
    }

    pauseDownload(id: string): void {
        this.task.pause();
    }

    resumeDownload(id: string): void {
        this.task.resume();
    }


}