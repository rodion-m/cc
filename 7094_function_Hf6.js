async function Hf6() {
  let A = [];
  let B = Dm(ue(), ".claude", "local");
  if (E_()) {
    A.push({
      type: "npm-local",
      path: B
    });
  }
  let Q = await Q2("npm", ["-g", "config", "get", "prefix"]);
  if (Q.code === 0 && Q.stdout) {
    let I = Q.stdout.trim();
    let W = Dm(I, "bin", "claude");
    if (M1().existsSync(W)) {
      A.push({
        type: "npm-global",
        path: W
      });
    }
  }
  let Z = M1();
  let G = Dm(ue(), ".local", "bin", "claude");
  if (Z.existsSync(G)) {
    A.push({
      type: "native",
      path: G
    });
  }
  if (V0().installMethod === "native") {
    let I = Dm(ue(), ".local", "share", "claude");
    if (Z.existsSync(I) && !A.some(W => W.type === "native")) {
      A.push({
        type: "native",
        path: I
      });
    }
  }
  return A;
}