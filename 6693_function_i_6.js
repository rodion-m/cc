function i_6() {
  let A = [];
  let B = M1();
  let Q = JQ();
  let Z = hZ1(iB(), "ide");
  if (B.existsSync(Z)) {
    A.push(Z);
  }
  if (Q !== "wsl") {
    return A;
  }
  let G = process.env.USERPROFILE;
  if (!G) {
    try {
      let Y = a7("powershell.exe -Command '$env:USERPROFILE'");
      if (Y) {
        G = Y.trim();
      }
    } catch {
      x1("Unable to get Windows USERPROFILE via PowerShell - IDE detection may be incomplete");
    }
  }
  if (G) {
    let I = new Oe(process.env.WSL_DISTRO_NAME).toLocalPath(G);
    let W = Te(I, ".claude", "ide");
    if (B.existsSync(W)) {
      A.push(W);
    }
  }
  try {
    if (B.existsSync("/mnt/c/Users")) {
      let I = B.readdirSync("/mnt/c/Users");
      for (let W of I) {
        if (W.name === "Public" || W.name === "Default" || W.name === "Default User" || W.name === "All Users") {
          continue;
        }
        let J = hZ1("/mnt/c/Users", W.name, ".claude", "ide");
        if (B.existsSync(J)) {
          A.push(J);
        }
      }
    }
  } catch (Y) {
    w1(Y instanceof Error ? Y : new Error(String(Y)));
  }
  return A;
}