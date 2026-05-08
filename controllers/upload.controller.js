const { Worker } = require("worker_threads");
const path = require("path");

exports.uploadFile = (req, res) => {
  const worker = new Worker(
    path.resolve(__dirname, "../workers/fileWorker.js"),
    {
      workerData: { filePath: req.file.path }
    }
  );

  worker.on("message", (msg) => {
    res.json({ message: "Upload done", data: msg });
  });

  worker.on("error", (err) => {
    res.status(500).json({ error: err.message });
  });
};