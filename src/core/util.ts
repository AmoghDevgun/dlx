export default function mimeToExtension(mime: string | undefined) {
    if (!mime) return ""; // fallback

    if (mime.includes("mp4")) return ".mp4";
    if (mime.includes("zip")) return ".zip";
    if (mime.includes("pdf")) return ".pdf";
    if (mime.includes("mpeg") || mime.includes("video")) return ".mp4";
    if (mime.includes("jpeg")) return ".jpg";
    if (mime.includes("png")) return ".png";
    if (mime.includes("octet-stream")) return ""; // unknown, maybe exe/bin

    return ""; // default fallback
}