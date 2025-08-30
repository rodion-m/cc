class CVA {
  summaries;
  messages;
  checkpoints;
  didLoad = false;
  sessionFile = null;
  remoteIngressUrl = null;
  constructor() {
    this.summaries = new Map();
    this.messages = new Map();
    this.checkpoints = new Map();
  }
  async insertMessageChain(A, B = false) {
    let Q = null;
    let Z;
    try {
      Z = await kz1();
    } catch {
      Z = undefined;
    }
    for (let G of A) {
      let Y = {
        parentUuid: Q,
        isSidechain: B,
        userType: DVA(),
        cwd: BA(),
        sessionId: i2(),
        version: {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://docs.anthropic.com/s/claude-code",
          VERSION: "1.0.98"
        }.VERSION,
        gitBranch: Z,
        ...G
      };
      this.messages.set(G.uuid, Y);
      await this.appendEntry(Y);
      Q = G.uuid;
    }
  }
  async insertCheckpoint(A) {
    let B = i2();
    let Q = {
      type: "checkpoint",
      sessionId: B,
      commit: A.commit,
      timestamp: A.timestamp.toISOString(),
      label: A.label,
      id: A.id
    };
    if (!this.checkpoints.has(B)) {
      this.checkpoints.set(B, []);
    }
    this.checkpoints.get(B)?.push(Q);
    await this.appendEntry(Q);
  }
  async appendEntry(A) {
    if (TI9() === "test" || g2()?.cleanupPeriodDays === 0) {
      return;
    }
    let B = M1();
    if (this.sessionFile === null) {
      let Z = S$(pi);
      try {
        B.statSync(Z);
      } catch {
        B.mkdirSync(Z);
      }
      this.sessionFile = pz1();
      try {
        B.statSync(this.sessionFile);
      } catch {
        B.writeFileSync(this.sessionFile, "", {
          encoding: "utf8",
          flush: true
        });
      }
    }
    if (this.sessionFile !== null) {
      try {
        B.statSync(this.sessionFile);
      } catch {
        let Z = S$(pi);
        try {
          B.statSync(Z);
        } catch {
          B.mkdirSync(Z);
        }
        B.writeFileSync(this.sessionFile, "", {
          encoding: "utf8",
          flush: true
        });
      }
    }
    let Q = i2();
    if (A.type === "summary") {
      B.appendFileSync(this.sessionFile, `${JSON.stringify(A)}
`);
    } else {
      let {
        messageSet: Z,
        checkpointSet: G
      } = await jI9(Q);
      if (A.type === "checkpoint") {
        if (A.id && !G.has(A.id)) {
          B.appendFileSync(this.sessionFile, `${JSON.stringify(A)}
`);
          G.add(A.id);
        }
      } else if (!Z.has(A.uuid)) {
        B.appendFileSync(this.sessionFile, `${JSON.stringify(A)}
`);
        Z.add(A.uuid);
      }
    }
    if (process.env.ENABLE_SESSION_PERSISTENCE === "true" && this.remoteIngressUrl) {
      await this.persistToRemote(Q, A);
    }
  }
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
  setRemoteIngressUrl(A) {
    this.remoteIngressUrl = A;
    x1(`Remote persistence enabled with URL: ${A}`);
  }
  async getAllTranscripts() {
    await this.loadAllSessions();
    let A = [...this.messages.values()];
    let B = new Set(A.map(Q => Q.parentUuid));
    return A.filter(Q => !B.has(Q.uuid)).map(Q => this.getTranscript(Q)).filter(Q => Q.length);
  }
  getTranscript(A) {
    return HVA(this.messages, A);
  }
  async getLastLog(A) {
    let {
      messages: B
    } = await Lo1(A);
    if (B.size === 0) {
      return null;
    }
    let Z = Array.from(B.values()).sort((Y, I) => new Date(I.timestamp).getTime() - new Date(Y.timestamp).getTime())[0];
    if (!Z) {
      return null;
    }
    return HVA(B, Z);
  }
  getAllCheckpoints(A) {
    let B = new Map();
    let Q = A[A.length - 1]?.sessionId;
    if (Q) {
      let Z = this.checkpoints.get(Q)?.values() || [];
      for (let G of Z) {
        let Y = G.id ?? G.commit;
        if (Y) {
          B.set(Y, G);
        }
      }
    }
    return Array.from(B.values());
  }
  loadAllSessions = WA(async () => {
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
  });
}