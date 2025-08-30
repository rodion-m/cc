(U57, RQB) => {
  var Zb6 = X1("os");
  var OQB = X1("tty");
  var nU = V21();
  var {
    env: pW
  } = process;
  var hx;
  if (nU("no-color") || nU("no-colors") || nU("color=false") || nU("color=never")) {
    hx = 0;
  } else if (nU("color") || nU("colors") || nU("color=true") || nU("color=always")) {
    hx = 1;
  }
  if ("FORCE_COLOR" in pW) {
    if (pW.FORCE_COLOR === "true") {
      hx = 1;
    } else if (pW.FORCE_COLOR === "false") {
      hx = 0;
    } else {
      hx = pW.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(pW.FORCE_COLOR, 10), 3);
    }
  }
  function XC0(A) {
    if (A === 0) {
      return false;
    }
    return {
      level: A,
      hasBasic: true,
      has256: A >= 2,
      has16m: A >= 3
    };
  }
  function FC0(A, B) {
    if (hx === 0) {
      return 0;
    }
    if (nU("color=16m") || nU("color=full") || nU("color=truecolor")) {
      return 3;
    }
    if (nU("color=256")) {
      return 2;
    }
    if (A && !B && hx === undefined) {
      return 0;
    }
    let Q = hx || 0;
    if (pW.TERM === "dumb") {
      return Q;
    }
    if (process.platform === "win32") {
      let Z = Zb6.release().split(".");
      if (Number(Z[0]) >= 10 && Number(Z[2]) >= 10586) {
        if (Number(Z[2]) >= 14931) {
          return 3;
        } else {
          return 2;
        }
      }
      return 1;
    }
    if ("CI" in pW) {
      if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some(Z => Z in pW) || pW.CI_NAME === "codeship") {
        return 1;
      }
      return Q;
    }
    if ("TEAMCITY_VERSION" in pW) {
      if (/^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(pW.TEAMCITY_VERSION)) {
        return 1;
      } else {
        return 0;
      }
    }
    if (pW.COLORTERM === "truecolor") {
      return 3;
    }
    if ("TERM_PROGRAM" in pW) {
      let Z = parseInt((pW.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
      switch (pW.TERM_PROGRAM) {
        case "iTerm.app":
          if (Z >= 3) {
            return 3;
          } else {
            return 2;
          }
        case "Apple_Terminal":
          return 2;
      }
    }
    if (/-256(color)?$/i.test(pW.TERM)) {
      return 2;
    }
    if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(pW.TERM)) {
      return 1;
    }
    if ("COLORTERM" in pW) {
      return 1;
    }
    return Q;
  }
  function Gb6(A) {
    let B = FC0(A, A && A.isTTY);
    return XC0(B);
  }
  RQB.exports = {
    supportsColor: Gb6,
    stdout: XC0(FC0(true, OQB.isatty(1))),
    stderr: XC0(FC0(true, OQB.isatty(2)))
  };
}