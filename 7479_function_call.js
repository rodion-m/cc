async call(A, B, Q) {
    if (Q) {
      let Z = Q.trim().split(/\s+/);
      if (Z[0] === "reconnect" && Z[1]) {
        let G = Z.slice(1).join(" ");
        return JO0.default.createElement(WO0, {
          serverName: G,
          onComplete: A
        });
      }
    }
    return JO0.default.createElement(IO0, {
      onComplete: A
    });
  }