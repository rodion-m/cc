function wS5() {
  let A = !!process.versions.bun;
  let B = process.execArgv.some(Z => {
    if (A) {
      return /--inspect(-brk)?/.test(Z);
    } else {
      return /--inspect(-brk)?|--debug(-brk)?/.test(Z);
    }
  });
  let Q = process.env.NODE_OPTIONS && /--inspect(-brk)?|--debug(-brk)?/.test(process.env.NODE_OPTIONS);
  try {
    return !!global.require("inspector").url() || B || Q;
  } catch {
    return B || Q;
  }
}