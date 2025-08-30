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