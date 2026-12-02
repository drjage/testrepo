import { Config } from "@remotion/cli/config";

// Export compatible Facebook : MP4 H.264, son AAC, yuv420p.
Config.setVideoImageFormat("jpeg");
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setColorSpace("bt709");
Config.setCrf(18);
Config.setOverwriteOutput(true);
