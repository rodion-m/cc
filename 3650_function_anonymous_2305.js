() => {
  if (process.platform === "darwin") {
    return null;
  }
  try {
    let B = process.pid.toString();
    for (let Q = 0; Q < 10; Q++) {
      let Z = vt0(B);
      if (Z) {
        let Y = Z.toLowerCase();
        for (let I of d6A) {
          if (Y.includes(I)) {
            return I;
          }
        }
      }
      let G = jK1(B);
      if (!G || G === "0" || G === B) {
        break;
      }
      B = G;
    }
  } catch {}
  return null;
}