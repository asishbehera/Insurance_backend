const os = require("os");

let lastIdle = 0;
let lastTotal = 0;

function getCPUUsage() {
  const cpus = os.cpus();

  let idle = 0;
  let total = 0;

  cpus.forEach((core) => {
    for (let type in core.times) {
      total += core.times[type];
    }
    idle += core.times.idle;
  });

  const idleDiff = idle - lastIdle;
  const totalDiff = total - lastTotal;

  lastIdle = idle;
  lastTotal = total;

  return 1 - idleDiff / totalDiff;
}

setInterval(() => {
  const usage = getCPUUsage();

  console.log("CPU Usage:", (usage * 100).toFixed(2) + "%");

  if (usage > 0.7) {
    console.log("⚠️ High CPU - restarting...");
    process.exit(1);
  }
}, 5000);