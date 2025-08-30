function Ax6() {
  try {
    if (JQ() !== "macos") {
      return null;
    }
    let B = process.ppid;
    for (let Q = 0; Q < 10; Q++) {
      if (!B || B === 0 || B === 1) {
        break;
      }
      let Z = a7(`ps -o command= -p ${B}`)?.trim();
      if (Z) {
        let Y = {
          "Visual Studio Code.app": "code",
          "Cursor.app": "cursor",
          "Windsurf.app": "windsurf",
          "Visual Studio Code - Insiders.app": "code",
          "VSCodium.app": "codium"
        };
        let I = "/Contents/MacOS/Electron";
        for (let [W, J] of Object.entries(Y)) {
          let X = Z.indexOf(W + "/Contents/MacOS/Electron");
          if (X !== -1) {
            let F = X + W.length;
            return Z.substring(0, F) + "/Contents/Resources/app/bin/" + J;
          }
        }
      }
      let G = a7(`ps -o ppid= -p ${B}`)?.trim();
      if (!G) {
        break;
      }
      B = parseInt(G.trim());
    }
    return null;
  } catch {
    return null;
  }
}