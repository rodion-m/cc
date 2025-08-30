dg0 => {
  Object.defineProperty(dg0, "__esModule", {
    value: true
  });
  var ug0 = ["fatal", "error", "warning", "log", "info", "debug"];
  function QYQ(A) {
    return mg0(A);
  }
  function mg0(A) {
    if (A === "warn") {
      return "warning";
    } else if (ug0.includes(A)) {
      return A;
    } else {
      return "log";
    }
  }
  dg0.severityFromString = QYQ;
  dg0.severityLevelFromString = mg0;
  dg0.validSeverityLevels = ug0;
}