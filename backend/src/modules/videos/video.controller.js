const videoService = require("./video.service");
const { ERRORS, throwError } = require("../../errorCodes");
const { processVideo } = require("../processing/video.processor");

exports.uploadVideo = async (req, res) => {
  if (!req.file) {
    return throwError(res, ERRORS.VALIDATION.MISSING_FIELDS);
  }

  const video = await videoService.createVideo({
    title: req.body.title || "Untitled Video",
    file: req.file,
    user: req.user,
  });

  processVideo(video._id, req.user.orgId);

  res.status(201).json(video);
};

exports.listVideos = async (req, res) => {
  const videos = await videoService.getVideos(req.user.orgId);
  res.json(videos);
};
