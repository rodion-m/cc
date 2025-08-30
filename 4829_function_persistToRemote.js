async persistToRemote(A, B) {
    if (!this.remoteIngressUrl) {
      return;
    }
    let Q = 3;
    let Z = 500;
    for (let G = 1; G <= Q; G++) {
      try {
        if (!(await VVA(A, B, this.remoteIngressUrl))) {
          J1("tengu_session_persistence_failed", {
            attempt: G
          });
          throw new Error("Non-retryable error during remote persistence");
          return;
        }
        return;
      } catch (Y) {
        if (G === Q) {
          J1("tengu_session_persistence_failed", {
            attempt: G
          });
          throw Y;
        }
        let I = Math.min(Z * Math.pow(2, G - 1), 8000);
        x1(`Remote persistence attempt ${G}/${Q} failed, retrying in ${I}ms...`);
        await new Promise(W => setTimeout(W, I));
      }
    }
  }