# dlx

A CLI-based multi-part download manager built with TypeScript and Node.js. It accelerates file downloads by splitting them into 10 MB chunks, downloading them in parallel using HTTP Range headers, and reassembling the parts into a single file.

## Features

- **Multi-part parallel downloads** -- Files are split into 10 MB parts and downloaded concurrently for faster throughput.
- **HTTP Range header support** -- Automatically detects whether the server supports byte-range requests before chunking.
- **Pause and resume** -- Interrupt a download and resume it later; only incomplete parts are re-downloaded.
- **Automatic file reassembly** -- Downloaded parts are merged into a single output file once all parts complete.
- **MIME-type detection** -- Infers the correct file extension (`.mp4`, `.pdf`, `.zip`, `.jpg`, `.png`, etc.) from the server's `Content-Type` header.
- **Interactive CLI** -- A readline-based prompt for issuing commands in real time.

## Architecture

```
DownloadManager        CLI entry point; accepts user commands via readline
  └── DownloadTask     Manages the download lifecycle; splits file into parts
        └── DownloadParts   Downloads each byte-range chunk in parallel and reassembles them
```

| File | Responsibility |
|---|---|
| `src/core/DownloadManager.ts` | Top-level controller and interactive CLI (start, pause, resume, stop, exit) |
| `src/core/DownloadTask.ts` | Checks range support, calculates part boundaries, orchestrates download lifecycle |
| `src/core/DownloadPart.ts` | Performs parallel HTTP range requests, writes part files to disk, merges into final file |
| `src/core/interface.ts` | `Part` interface defining part metadata (partNo, start, end, status) |
| `src/core/util.ts` | Maps MIME types to file extensions |

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later)
- npm

## Installation

```bash
git clone <repository-url>
cd dlx
npm install
```

## Build

Compile TypeScript to JavaScript (output goes to `dist/`):

```bash
npx tsc
```

## Usage

Run the compiled entry point:

```bash
node dist/core/DownloadManager.js
```

You will be presented with an interactive prompt:

```
--- Single Download Manager ---
Commands:
  start <url>    - Start the download
  pause          - Pause the download
  resume         - Resume the download
  exit           - Quit the application
-------------------------------
>
```

### Commands

| Command | Description |
|---|---|
| `start <url>` | Begin downloading the file at the given URL |
| `pause` | Pause the current download (aborts in-flight requests) |
| `resume` | Resume a paused download (re-downloads incomplete parts) |
| `stop` | Stop the download and reset the manager |
| `exit` | Quit the application |

Downloaded files are saved to `~/Downloads/downloads/<download-id>/`.

## How It Works

1. **Start** -- The `DownloadTask` sends a `HEAD` request to check if the server supports `Accept-Ranges: bytes`.
2. **Split** -- If range requests are supported, the file is divided into 10 MB parts. Each part records its byte range and status.
3. **Download** -- `DownloadParts` fires parallel `GET` requests with `Range` headers. Each response is written to a numbered `.part` file on disk.
4. **Reassemble** -- Once every part is complete, all `.part` files are read sequentially and written into a single output file with the correct extension.
5. **Pause/Resume** -- Pausing aborts pending requests via `AbortController`. Resuming filters for parts that are not yet `"completed"` and re-downloads only those.

## Dependencies

| Package | Purpose |
|---|---|
| [axios](https://github.com/axios/axios) | HTTP client for HEAD/GET requests with range header support |
| [typescript](https://www.typescriptlang.org/) | TypeScript compiler (dev) |
| [@types/node](https://www.npmjs.com/package/@types/node) | Node.js type definitions (dev) |

## License

ISC
