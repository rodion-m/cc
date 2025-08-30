function J29(A, {
  streamIsTTY: B,
  sniffFlags: Q = true
} = {}) {
  let Z = I29();
  if (Z !== undefined) {
    VH1 = Z;
  }
  let G = Q ? VH1 : Z;
  if (G === 0) {
    return 0;
  }
  if (Q) {
    if (WC("color=16m") || WC("color=full") || WC("color=truecolor")) {
      return 3;
    }
    if (WC("color=256")) {
      return 2;
    }
  }
  if ("TF_BUILD" in EG && "AGENT_NAME" in EG) {
    return 1;
  }
  if (A && !B && G === undefined) {
    return 0;
  }
  let Y = G || 0;
  if (EG.TERM === "dumb") {
    return Y;
  }
  if (As1.platform === "win32") {
    let I = Y29.release().split(".");
    if (Number(I[0]) >= 10 && Number(I[2]) >= 10586) {
      if (Number(I[2]) >= 14931) {
        return 3;
      } else {
        return 2;
      }
    }
    return 1;
  }
  if ("CI" in EG) {
    if (["GITHUB_ACTIONS", "GITEA_ACTIONS", "CIRCLECI"].some(I => I in EG)) {
      return 3;
    }
    if (["TRAVIS", "APPVEYOR", "GITLAB_CI", "BUILDKITE", "DRONE"].some(I => I in EG) || EG.CI_NAME === "codeship") {
      return 1;
    }
    return Y;
  }
  if ("TEAMCITY_VERSION" in EG) {
    if (/^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(EG.TEAMCITY_VERSION)) {
      return 1;
    } else {
      return 0;
    }
  }
  if (EG.COLORTERM === "truecolor") {
    return 3;
  }
  if (EG.TERM === "xterm-kitty") {
    return 3;
  }
  if ("TERM_PROGRAM" in EG) {
    let I = Number.parseInt((EG.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
    switch (EG.TERM_PROGRAM) {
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
  if (/-256(color)?$/i.test(EG.TERM)) {
    return 2;
  }
  if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(EG.TERM)) {
    return 1;
  }
  if ("COLORTERM" in EG) {
    return 1;
  }
  return Y;
}