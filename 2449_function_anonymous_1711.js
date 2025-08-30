(E57, SQB) => {
  var Yb6 = TQB();
  var _e = V21();
  function PQB(A) {
    if (/^\d{3,4}$/.test(A)) {
      let Q = /(\d{1,2})(\d{2})/.exec(A);
      return {
        major: 0,
        minor: parseInt(Q[1], 10),
        patch: parseInt(Q[2], 10)
      };
    }
    let B = (A || "").split(".").map(Q => parseInt(Q, 10));
    return {
      major: B[0],
      minor: B[1],
      patch: B[2]
    };
  }
  function VC0(A) {
    let {
      env: B
    } = process;
    if ("FORCE_HYPERLINK" in B) {
      return !(B.FORCE_HYPERLINK.length > 0) || parseInt(B.FORCE_HYPERLINK, 10) !== 0;
    }
    if (_e("no-hyperlink") || _e("no-hyperlinks") || _e("hyperlink=false") || _e("hyperlink=never")) {
      return false;
    }
    if (_e("hyperlink=true") || _e("hyperlink=always")) {
      return true;
    }
    if ("NETLIFY" in B) {
      return true;
    }
    if (!Yb6.supportsColor(A)) {
      return false;
    }
    if (A && !A.isTTY) {
      return false;
    }
    if (process.platform === "win32") {
      return false;
    }
    if ("CI" in B) {
      return false;
    }
    if ("TEAMCITY_VERSION" in B) {
      return false;
    }
    if ("TERM_PROGRAM" in B) {
      let Q = PQB(B.TERM_PROGRAM_VERSION);
      switch (B.TERM_PROGRAM) {
        case "iTerm.app":
          if (Q.major === 3) {
            return Q.minor >= 1;
          }
          return Q.major > 3;
        case "WezTerm":
          return Q.major >= 20200620;
        case "vscode":
          return Q.major > 1 || Q.major === 1 && Q.minor >= 72;
      }
    }
    if ("VTE_VERSION" in B) {
      if (B.VTE_VERSION === "0.50.0") {
        return false;
      }
      let Q = PQB(B.VTE_VERSION);
      return Q.major > 0 || Q.minor >= 50;
    }
    return false;
  }
  SQB.exports = {
    supportsHyperlink: VC0,
    stdout: VC0(process.stdout),
    stderr: VC0(process.stderr)
  };
}