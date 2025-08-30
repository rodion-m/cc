(Q17, ye2) => {
  var wP6 = X1("os");
  var je2 = X1("tty");
  var uU = V21();
  var {
    env: cW
  } = process;
  var Tx;
  if (uU("no-color") || uU("no-colors") || uU("color=false") || uU("color=never")) {
    Tx = 0;
  } else if (uU("color") || uU("colors") || uU("color=true") || uU("color=always")) {
    Tx = 1;
  }
  if ("FORCE_COLOR" in cW) {
    if (cW.FORCE_COLOR === "true") {
      Tx = 1;
    } else if (cW.FORCE_COLOR === "false") {
      Tx = 0;
    } else {
      Tx = cW.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(cW.FORCE_COLOR, 10), 3);
    }
  }
  function mH0(A) {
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
  function dH0(A, B) {
    if (Tx === 0) {
      return 0;
    }
    if (uU("color=16m") || uU("color=full") || uU("color=truecolor")) {
      return 3;
    }
    if (uU("color=256")) {
      return 2;
    }
    if (A && !B && Tx === undefined) {
      return 0;
    }
    let Q = Tx || 0;
    if (cW.TERM === "dumb") {
      return Q;
    }
    if (process.platform === "win32") {
      let Z = wP6.release().split(".");
      if (Number(Z[0]) >= 10 && Number(Z[2]) >= 10586) {
        if (Number(Z[2]) >= 14931) {
          return 3;
        } else {
          return 2;
        }
      }
      return 1;
    }
    if ("CI" in cW) {
      if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some(Z => Z in cW) || cW.CI_NAME === "codeship") {
        return 1;
      }
      return Q;
    }
    if ("TEAMCITY_VERSION" in cW) {
      if (/^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(cW.TEAMCITY_VERSION)) {
        return 1;
      } else {
        return 0;
      }
    }
    if (cW.COLORTERM === "truecolor") {
      return 3;
    }
    if ("TERM_PROGRAM" in cW) {
      let Z = parseInt((cW.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
      switch (cW.TERM_PROGRAM) {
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
    if (/-256(color)?$/i.test(cW.TERM)) {
      return 2;
    }
    if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(cW.TERM)) {
      return 1;
    }
    if ("COLORTERM" in cW) {
      return 1;
    }
    return Q;
  }
  function qP6(A) {
    let B = dH0(A, A && A.isTTY);
    return mH0(B);
  }
  ye2.exports = {
    supportsColor: qP6,
    stdout: mH0(dH0(true, je2.isatty(1))),
    stderr: mH0(dH0(true, je2.isatty(2)))
  };
}