async getNewDiagnostics() {
    if (!this.initialized || !this.mcpClient || this.mcpClient.type !== "connected") {
      return [];
    }
    let A = [];
    try {
      let G = await mP("getDiagnostics", {}, this.mcpClient, false);
      A = this.parseDiagnosticResult(G);
    } catch (G) {
      return [];
    }
    let B = A.filter(G => this.baseline.has(this.normalizeFileUri(G.uri))).filter(G => G.uri.startsWith("file://"));
    let Q = new Map();
    A.filter(G => this.baseline.has(this.normalizeFileUri(G.uri))).filter(G => G.uri.startsWith("_claude_fs_right:")).forEach(G => {
      Q.set(this.normalizeFileUri(G.uri), G);
    });
    let Z = [];
    for (let G of B) {
      let Y = this.normalizeFileUri(G.uri);
      let I = this.baseline.get(Y) || [];
      let W = Q.get(Y);
      let J = G;
      if (W) {
        let F = this.rightFileDiagnosticsState.get(Y);
        if (!F || !this.areDiagnosticArraysEqual(F, W.diagnostics)) {
          J = W;
        }
        this.rightFileDiagnosticsState.set(Y, W.diagnostics);
      }
      let X = J.diagnostics.filter(F => !I.some(V => this.areDiagnosticsEqual(F, V)));
      if (X.length > 0) {
        Z.push({
          uri: G.uri,
          diagnostics: X
        });
      }
      this.baseline.set(Y, J.diagnostics);
    }
    return Z;
  }