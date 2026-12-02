import { Config } from "@remotion/cli/config";

// Social-media-ready export: MP4 H.264, AAC audio, yuv420p.
Config.setVideoImageFormat("jpeg");
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setColorSpace("bt709");
// 23 keeps the file small enough to share on WhatsApp.
Config.setCrf(23);
Config.setOverwriteOutput(true);
