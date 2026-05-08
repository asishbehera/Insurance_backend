const { workerData, parentPort } = require("worker_threads");
const mongoose = require("mongoose");
const xlsx = require("xlsx");

const uploadService = require("../services/upload.service");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const workbook = xlsx.readFile(workerData.filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(sheet);

    const result = await uploadService.processFileData(data);

    parentPort.postMessage(result);
  } catch (err) {
    parentPort.postMessage({ error: err.message });
  }
})();