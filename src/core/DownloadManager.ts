import { DownloadTask } from "./DownloadTask";
import * as readline from 'readline';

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

    startDownload(){
        // add download url to list
        this.task.start();
    }

    pauseDownload(): void {
        this.task.pause();
    }

    resumeDownload(): void {
        this.task.resume();
    }

    stopDownload(): void {
        this.task.stop();
    }

    getId(): string {
        return this.id;
    }


}

let manager: DownloadManager | null = null;

console.log("--- Single Download Manager ---");
console.log("Commands:");
console.log("  start <url>    - Start the download");
console.log("  pause          - Pause the download");
console.log("  resume         - Resume the download");
console.log("  exit           - Quit the application");
console.log("-------------------------------");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> '
});

rl.prompt();

rl.on('line', (line) => {
    const args = line.trim().split(' ');
    const command = args[0];
    const param1 = args[1];

    switch (command) {
        case 'start':
            if (manager) {
                console.log("A download is already in progress.");
            } else if (!param1) {
                console.log("Usage: start <url>");
            } else {
                console.log(`Starting download for ${param1}...`);
                manager = new DownloadManager(param1);
                manager.startDownload();
            }
            break;

        case 'pause':
            manager ? manager.pauseDownload() : console.log("No download running.");
            break;

        case 'resume':
            manager ? manager.resumeDownload() : console.log("No download running.");
            break;
            
        case 'stop':
            if (manager) {
                manager.stopDownload();
                manager = null; // Allow a new download to start
                console.log("Download stopped and manager reset.");
            } else {
                console.log("No download running.");
            }
            break;

        case 'exit':
            console.log('Exiting...');
            rl.close();
            break;

        default:
            console.log(`Unknown command: '${command}'`);
            break;
    }
    
    if (command !== 'exit') {
        rl.prompt();
    }
});

rl.on('close', () => {
    if (manager) {
        manager.stopDownload(); // Optional: clean up
    }
    process.exit(0);
});
