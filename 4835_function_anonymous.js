async () => {
    let A = S$(pi);
    let B = M1();
    if (this.didLoad) {
      return this;
    }
    try {
      B.statSync(A);
    } catch {
      return this;
    }
    let Z = B.readdirSync(A).filter(Y => Y.isFile() && Y.name.endsWith(".jsonl")).map(Y => ii(A, Y.name));
    let G = await Promise.all(Z.sort((Y, I) => {
      let W = B.statSync(Y);
      let J = B.statSync(I);
      return W.mtime.getTime() - J.mtime.getTime();
    }).map(async Y => {
      let I = pF(RI9(Y, ".jsonl"));
      if (!I) {
        return {
          sessionId: I,
          sessionMessages: new Set()
        };
      }
      let W = new Map();
      let J = new Map();
      let X = new Map();
      try {
        await B.stat(Y);
        for (let F of await zs1(Y)) {
          if (F.type === "user" || F.type === "assistant" || F.type === "attachment" || F.type === "system") {
            W.set(F.uuid, F);
          } else if (F.type === "summary" && F.leafUuid) {
            J.set(F.leafUuid, F.summary);
          } else if (F.type === "checkpoint") {
            let V = F.id ?? F.commit;
            if (V) {
              X.set(V, F);
            }
          }
        }
      } catch {}
      return {
        sessionId: I,
        sessionMessages: W,
        summaries: J,
        checkpoints: X
      };
    }));
    for (let {
      sessionId: Y,
      sessionMessages: I,
      summaries: W,
      checkpoints: J
    } of G) {
      if (!Y) {
        continue;
      }
      for (let [X, F] of I.entries()) {
        this.messages.set(X, F);
      }
      for (let [X, F] of W.entries()) {
        this.summaries.set(X, F);
      }
      this.checkpoints.set(Y, Array.from(J.values()));
    }
    this.didLoad = true;
    return this;
  }