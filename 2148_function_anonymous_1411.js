($f8, _P2) => {
  var kP2 = () => process.platform === "linux";
  var vR1 = null;
  var h06 = () => {
    if (!vR1) {
      if (kP2() && process.report) {
        let A = process.report.excludeNetwork;
        process.report.excludeNetwork = true;
        vR1 = process.report.getReport();
        process.report.excludeNetwork = A;
      } else {
        vR1 = {};
      }
    }
    return vR1;
  };
  _P2.exports = {
    isLinux: kP2,
    getReport: h06
  };
}