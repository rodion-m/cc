function p_6(A) {
  if (!IBB(A)) {
    return false;
  }
  if (!sI()) {
    return true;
  }
  try {
    let B = process.ppid;
    for (let Q = 0; Q < 10; Q++) {
      if (B === A) {
        return true;
      }
      if (B === 0 || B === 1) {
        break;
      }
      let Z = jK1(B);
      let G = Z ? parseInt(Z) : null;
      if (!G || G === B) {
        break;
      }
      B = G;
    }
    return false;
  } catch (B) {
    return false;
  }
}