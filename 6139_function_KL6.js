function KL6(A) {
  let {
    originalCommand: B,
    baseCommand: Q
  } = A;
  if (Q === "echo") {
    return {
      behavior: "passthrough",
      message: "echo command is safe and has no dangerous flags"
    };
  }
  for (let Z = 0; Z < B.length - 1; Z++) {
    let G = B[Z];
    let Y = B[Z + 1];
    if (G && Y && /\s/.test(G) && Y === "-") {
      let I = Z + 1;
      let W = "";
      while (I < B.length) {
        let J = B[I];
        if (!J) {
          break;
        }
        if (/[\s=]/.test(J)) {
          break;
        }
        if (/['"`]/.test(J)) {
          if (I + 1 < B.length) {
            let X = B[I + 1];
            if (X && !/[a-zA-Z0-9_'"-]/.test(X)) {
              break;
            }
          }
        }
        W += J;
        I++;
      }
      if (W.includes("\"") || W.includes("'")) {
        return {
          behavior: "ask",
          message: "Command contains quoted characters in flag names"
        };
      }
    }
  }
  if (/\s['"`]-/.test(B)) {
    return {
      behavior: "ask",
      message: "Command contains quoted characters in flag names"
    };
  }
  if (/['"`]{2}-/.test(B)) {
    return {
      behavior: "ask",
      message: "Command contains quoted characters in flag names"
    };
  }
  return {
    behavior: "passthrough",
    message: "No obfuscated flags detected"
  };
}