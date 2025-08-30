function CN6() {
  let A = F => {
    try {
      return or2(`which ${F}`, {
        stdio: ["ignore", "pipe", "ignore"]
      }).toString().trim();
    } catch {
      return null;
    }
  };
  let B = process.env.SHELL;
  let Q = B && (B.includes("bash") || B.includes("zsh"));
  let Z = B?.includes("bash");
  let G = A("zsh");
  let Y = A("bash");
  let I = ["/bin", "/usr/bin", "/usr/local/bin", "/opt/homebrew/bin"];
  let J = (Z ? ["bash", "zsh"] : ["zsh", "bash"]).flatMap(F => I.map(V => `${V}/${F}`));
  if (Z) {
    if (Y) {
      J.unshift(Y);
    }
    if (G) {
      J.push(G);
    }
  } else {
    if (G) {
      J.unshift(G);
    }
    if (Y) {
      J.push(Y);
    }
  }
  if (Q && sr2(B)) {
    J.unshift(B);
  }
  let X = J.find(F => F && sr2(F));
  if (!X) {
    let F = "No suitable shell found. Claude CLI requires a Posix shell environment. Please ensure you have a valid shell installed and the SHELL environment variable set.";
    w1(new Error(F));
    throw new Error(F);
  }
  return X;
}