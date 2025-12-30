const os = require('os');

function getOSInfo() {
  return {
    platform: os.platform(),
    freeMemoryBytes: os.freemem(),
    freeMemoryGB: (os.freemem() / (1024 ** 3)).toFixed(2),
    homedir: os.homedir(),
    hostname: os.hostname(),
    networkInterfaces: os.networkInterfaces()
  };
}

function isFreeMemoryBiggerThan4GB() {
  const freeGB = os.freemem() / (1024 ** 3);
  return freeGB > 4;
}

function runIfAllowed() {
  const mode = process.env.MODE || 'development';
  if (mode === 'admin' || mode === 'user') {
    console.log('=== OS INFO (allowed) ===');
    console.dir(getOSInfo(), { depth: 2 });
    console.log('Free memory > 4GB?', isFreeMemoryBiggerThan4GB());
  } else {
    console.log('Access denied for OS info. Current MODE =', mode);
  }
}

module.exports = {
  getOSInfo,
  isFreeMemoryBiggerThan4GB,
  runIfAllowed
};