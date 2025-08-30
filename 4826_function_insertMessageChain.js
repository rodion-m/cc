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