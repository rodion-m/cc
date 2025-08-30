async function Ld(A = false) {
  if (!A && !(await dv())) {
    return [];
  }
  let B = M1();
  let Q = y01();
  let Z = [];
  let G = $S(Q.executable);
  let Y = mv(G);
  let W = Nd().startsWith("win32");
  if (!B.existsSync(G)) {
    Z.push(`Directory ${G} does not exist`);
  }
  if (!B.existsSync(Q.executable)) {
    Z.push(`Claude command not found at ${Q.executable}`);
  } else if (!W) {
    try {
      let X = B.readlinkSync(Q.executable);
      let F = mv($S(Q.executable), X);
      if (!B.existsSync(F)) {
        Z.push(`Claude symlink points to non-existent file: ${X}`);
      } else if (!j01(F)) {
        Z.push(`Claude symlink points to invalid binary: ${X}`);
      }
    } catch {
      if (!j01(Q.executable)) {
        Z.push(`${Q.executable} exists but is not a valid Claude binary`);
      }
    }
  } else if (!j01(Q.executable)) {
    Z.push(`${Q.executable} exists but is not a valid Claude binary`);
  }
  if (!(process.env.PATH || "").split(OU5).some(X => {
    try {
      return mv(X) === Y;
    } catch {
      return false;
    }
  })) {
    if (W) {
      let X = G.replace(/\//g, "\\");
      Z.push(`${X} is not in your PATH`, `Add it by running: setx PATH "%PATH%;${X}"`, "Or add it through System Properties > Environment Variables");
    } else {
      Z.push("~/.local/bin is not in your PATH", "Add it by running: export PATH=\"~/.local/bin:$PATH\"");
    }
  }
  return Z;
}