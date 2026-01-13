const Video = require("../videos/video.model");
const { getIO } = require("../../sockets");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

exports.processVideo = async (videoId, orgId) => {
  const io = getIO();

  // mark processing
  await Video.findByIdAndUpdate(videoId, { status: "processing" });

  io.to(`org:${orgId}`).emit("processing_started", { videoId });

  // simulate progress
  for (let p = 10; p <= 100; p += 10) {
    await sleep(500);
    io.to(`org:${orgId}`).emit("processing_progress", {
      videoId,
      progress: p,
    });
  }

  // fake sensitivity result
  const score = Math.random();
  const status = score > 0.7 ? "flagged" : "safe";

  await Video.findByIdAndUpdate(videoId, {
    status,
    sensitivityScore: score,
  });

  io.to(`org:${orgId}`).emit("processing_completed", {
    videoId,
    status,
    score,
  });
};
