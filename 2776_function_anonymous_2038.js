gMB => {
  Object.defineProperty(gMB, "__esModule", {
    value: true
  });
  gMB.msToDuration = NY5;
  gMB.durationToMs = LY5;
  gMB.isDuration = MY5;
  gMB.parseDuration = RY5;
  function NY5(A) {
    return {
      seconds: A / 1000 | 0,
      nanos: A % 1000 * 1000000 | 0
    };
  }
  function LY5(A) {
    return A.seconds * 1000 + A.nanos / 1000000 | 0;
  }
  function MY5(A) {
    return typeof A.seconds === "number" && typeof A.nanos === "number";
  }
  var OY5 = /^(\d+)(?:\.(\d+))?s$/;
  function RY5(A) {
    let B = A.match(OY5);
    if (!B) {
      return null;
    }
    return {
      seconds: Number.parseInt(B[1], 10),
      nanos: B[2] ? Number.parseInt(B[2].padEnd(9, "0"), 10) : 0
    };
  }
}