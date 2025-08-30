function yS6(A) {
  return (B, Q, Z) => {
    let G = jS6(A, B, Q, Z);
    if (G.valid) {
      return {
        behavior: "passthrough",
        message: `Path validation passed for ${A} command`
      };
    }
    let Y = T1B[A];
    let I = [];
    if (G.blockedPath) {
      if (Y === "read") {
        let W = Oy(G.blockedPath);
        let J = Oz1(W);
        if (J) {
          I.push(J);
        }
      } else {
        I.push({
          type: "addDirectories",
          directories: [Oy(G.blockedPath)],
          destination: "session"
        });
      }
    }
    if (Y === "write" || Y === "create") {
      I.push({
        type: "setMode",
        mode: "acceptEdits",
        destination: "session"
      });
    }
    return {
      behavior: "ask",
      message: G.message,
      blockedPath: G.blockedPath,
      suggestions: I.length > 0 ? I : []
    };
  };
}