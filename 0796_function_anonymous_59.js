(pc5, Px0) => {
  var zQQ = X1("os");
  var Tx0 = X1("tty");
  var sD = V21();
  var {
    env: EW
  } = process;
  var MX1;
  if (sD("no-color") || sD("no-colors") || sD("color=false") || sD("color=never")) {
    MX1 = 0;
  } else if (sD("color") || sD("colors") || sD("color=true") || sD("color=always")) {
    MX1 = 1;
  }
  function DQQ() {
    if ("FORCE_COLOR" in EW) {
      if (EW.FORCE_COLOR === "true") {
        return 1;
      }
      if (EW.FORCE_COLOR === "false") {
        return 0;
      }
      if (EW.FORCE_COLOR.length === 0) {
        return 1;
      } else {
        return Math.min(Number.parseInt(EW.FORCE_COLOR, 10), 3);
      }
    }
  }
  function CQQ(A) {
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
  function UQQ(A, {
    streamIsTTY: B,
    sniffFlags: Q = true
  } = {}) {
    let Z = DQQ();
    if (Z !== undefined) {
      MX1 = Z;
    }
    let G = Q ? MX1 : Z;
    if (G === 0) {
      return 0;
    }
    if (Q) {
      if (sD("color=16m") || sD("color=full") || sD("color=truecolor")) {
        return 3;
      }
      if (sD("color=256")) {
        return 2;
      }
    }
    if (A && !B && G === undefined) {
      return 0;
    }
    let Y = G || 0;
    if (EW.TERM === "dumb") {
      return Y;
    }
    if (process.platform === "win32") {
      let I = zQQ.release().split(".");
      if (Number(I[0]) >= 10 && Number(I[2]) >= 10586) {
        if (Number(I[2]) >= 14931) {
          return 3;
        } else {
          return 2;
        }
      }
      return 1;
    }
    if ("CI" in EW) {
      if (["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE", "DRONE"].some(I => I in EW) || EW.CI_NAME === "codeship") {
        return 1;
      }
      return Y;
    }
    if ("TEAMCITY_VERSION" in EW) {
      if (/^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(EW.TEAMCITY_VERSION)) {
        return 1;
      } else {
        return 0;
      }
    }
    if (EW.COLORTERM === "truecolor") {
      return 3;
    }
    if ("TERM_PROGRAM" in EW) {
      let I = Number.parseInt((EW.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
      switch (EW.TERM_PROGRAM) {
        case "iTerm.app":
          if (I >= 3) {
            return 3;
          } else {
            return 2;
          }
        case "Apple_Terminal":
          return 2;
      }
    }
    if (/-256(color)?$/i.test(EW.TERM)) {
      return 2;
    }
    if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(EW.TERM)) {
      return 1;
    }
    if ("COLORTERM" in EW) {
      return 1;
    }
    return Y;
  }
  function ym1(A, B = {}) {
    let Q = UQQ(A, {
      streamIsTTY: A && A.isTTY,
      ...B
    });
    return CQQ(Q);
  }
  Px0.exports = {
    supportsColor: ym1,
    stdout: ym1({
      isTTY: Tx0.isatty(1)
    }),
    stderr: ym1({
      isTTY: Tx0.isatty(2)
    })
  };
}