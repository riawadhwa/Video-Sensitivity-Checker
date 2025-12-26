const Video = require("./video.model");

exports.createVideo = async ({ title, file, user }) => {
  return Video.create({
    title,
    filename: file.filename,
    size: file.size,
    organization: user.orgId,
    uploadedBy: user.userId,
  });
};

exports.getVideos = async (orgId) => {
  return Video.find({ organization: orgId }).sort({ createdAt: -1 });
};
