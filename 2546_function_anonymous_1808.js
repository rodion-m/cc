kXB => {
  Object.defineProperty(kXB, "__esModule", {
    value: true
  });
  kXB.addHrTimes = kXB.isTimeInput = kXB.isTimeInputHrTime = kXB.hrTimeToMicroseconds = kXB.hrTimeToMilliseconds = kXB.hrTimeToNanoseconds = kXB.hrTimeToTimeStamp = kXB.hrTimeDuration = kXB.timeInputToHrTime = kXB.hrTime = kXB.getTimeOrigin = kXB.millisToHrTime = undefined;
  var XE0 = JE0();
  var SXB = 9;
  var Pt6 = 6;
  var St6 = Math.pow(10, Pt6);
  var s_1 = Math.pow(10, SXB);
  function EG1(A) {
    let B = A / 1000;
    let Q = Math.trunc(B);
    let Z = Math.round(A % 1000 * St6);
    return [Q, Z];
  }
  kXB.millisToHrTime = EG1;
  function FE0() {
    let A = XE0.otperformance.timeOrigin;
    if (typeof A !== "number") {
      let B = XE0.otperformance;
      A = B.timing && B.timing.fetchStart;
    }
    return A;
  }
  kXB.getTimeOrigin = FE0;
  function jXB(A) {
    let B = EG1(FE0());
    let Q = EG1(typeof A === "number" ? A : XE0.otperformance.now());
    return yXB(B, Q);
  }
  kXB.hrTime = jXB;
  function jt6(A) {
    if (VE0(A)) {
      return A;
    } else if (typeof A === "number") {
      if (A < FE0()) {
        return jXB(A);
      } else {
        return EG1(A);
      }
    } else if (A instanceof Date) {
      return EG1(A.getTime());
    } else {
      throw TypeError("Invalid input type");
    }
  }
  kXB.timeInputToHrTime = jt6;
  function yt6(A, B) {
    let Q = B[0] - A[0];
    let Z = B[1] - A[1];
    if (Z < 0) {
      Q -= 1;
      Z += s_1;
    }
    return [Q, Z];
  }
  kXB.hrTimeDuration = yt6;
  function kt6(A) {
    let B = SXB;
    let Q = `${"0".repeat(B)}${A[1]}Z`;
    let Z = Q.substring(Q.length - B - 1);
    return new Date(A[0] * 1000).toISOString().replace("000Z", Z);
  }
  kXB.hrTimeToTimeStamp = kt6;
  function _t6(A) {
    return A[0] * s_1 + A[1];
  }
  kXB.hrTimeToNanoseconds = _t6;
  function xt6(A) {
    return A[0] * 1000 + A[1] / 1000000;
  }
  kXB.hrTimeToMilliseconds = xt6;
  function vt6(A) {
    return A[0] * 1000000 + A[1] / 1000;
  }
  kXB.hrTimeToMicroseconds = vt6;
  function VE0(A) {
    return Array.isArray(A) && A.length === 2 && typeof A[0] === "number" && typeof A[1] === "number";
  }
  kXB.isTimeInputHrTime = VE0;
  function bt6(A) {
    return VE0(A) || typeof A === "number" || A instanceof Date;
  }
  kXB.isTimeInput = bt6;
  function yXB(A, B) {
    let Q = [A[0] + B[0], A[1] + B[1]];
    if (Q[1] >= s_1) {
      Q[1] -= s_1;
      Q[0] += 1;
    }
    return Q;
  }
  kXB.addHrTimes = yXB;
}