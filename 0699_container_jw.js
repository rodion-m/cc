class jw {
  static instance;
  baseline = new Map();
  initialized = false;
  mcpClient;
  lastProcessedTimestamps = new Map();
  rightFileDiagnosticsState = new Map();
  static getInstance() {
    if (!jw.instance) {
      jw.instance = new jw();
    }
    return jw.instance;
  }
  initialize(A) {
    if (this.initialized) {
      return;
    }
    this.mcpClient = A;
    this.initialized = true;
  }
  async shutdown() {
    this.initialized = false;
    this.baseline.clear();
  }
  reset() {
    this.baseline.clear();
    this.rightFileDiagnosticsState.clear();
  }
  normalizeFileUri(A) {
    let B = ["file://", "_claude_fs_right:", "_claude_fs_left:"];
    for (let Q of B) {
      if (A.startsWith(Q)) {
        return A.slice(Q.length);
      }
    }
    return A;
  }
  async ensureFileOpened(A) {
    if (!this.initialized || !this.mcpClient || this.mcpClient.type !== "connected") {
      return;
    }
    try {
      await mP("openFile", {
        filePath: A,
        preview: false,
        startText: "",
        endText: "",
        selectToEndOfLine: false,
        makeFrontmost: false
      }, this.mcpClient, false);
    } catch (B) {
      w1(B);
    }
  }
  async beforeFileEdited(A) {
    if (!this.initialized || !this.mcpClient || this.mcpClient.type !== "connected") {
      return;
    }
    let B = Date.now();
    try {
      let Q = await mP("getDiagnostics", {
        uri: `file://${A}`
      }, this.mcpClient, false);
      let Z = this.parseDiagnosticResult(Q)[0];
      if (Z) {
        if (A !== this.normalizeFileUri(Z.uri)) {
          w1(new Error(`Diagnostics file path mismatch: expected ${A}, got ${Z.uri})`));
          return;
        }
        this.baseline.set(A, Z.diagnostics);
        this.lastProcessedTimestamps.set(A, B);
      } else {
        this.baseline.set(A, []);
        this.lastProcessedTimestamps.set(A, B);
      }
    } catch (Q) {}
  }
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
  parseDiagnosticResult(A) {
    if (Array.isArray(A)) {
      let B = A.find(Q => Q.type === "text");
      if (B && "text" in B) {
        return JSON.parse(B.text);
      }
    }
    return [];
  }
  areDiagnosticsEqual(A, B) {
    return A.message === B.message && A.severity === B.severity && A.source === B.source && A.code === B.code && A.range.start.line === B.range.start.line && A.range.start.character === B.range.start.character && A.range.end.line === B.range.end.line && A.range.end.character === B.range.end.character;
  }
  areDiagnosticArraysEqual(A, B) {
    if (A.length !== B.length) {
      return false;
    }
    return A.every(Q => B.some(Z => this.areDiagnosticsEqual(Q, Z))) && B.every(Q => A.some(Z => this.areDiagnosticsEqual(Z, Q)));
  }
  isLinterDiagnostic(A) {
    let B = ["eslint", "eslint-plugin", "tslint", "prettier", "stylelint", "jshint", "standardjs", "xo", "rome", "biome", "deno-lint", "rubocop", "pylint", "flake8", "black", "ruff", "clippy", "rustfmt", "golangci-lint", "gofmt", "swiftlint", "detekt", "ktlint", "checkstyle", "pmd", "sonarqube", "sonarjs"];
    if (!A.source) {
      return false;
    }
    let Q = A.source.toLowerCase();
    return B.some(Z => Q.includes(Z));
  }
  async handleQueryStart(A) {
    if (!this.initialized) {
      let B = JH(A);
      if (B) {
        this.initialize(B);
      }
    } else {
      this.reset();
    }
  }
  static formatDiagnosticsSummary(A) {
    return A.map(B => {
      let Q = B.uri.split("/").pop() || B.uri;
      let Z = B.diagnostics.map(G => {
        return `  ${jw.getSeveritySymbol(G.severity)} [Line ${G.range.start.line + 1}:${G.range.start.character + 1}] ${G.message}${G.code ? ` [${G.code}]` : ""}${G.source ? ` (${G.source})` : ""}`;
      }).join(`
`);
      return `${Q}:
${Z}`;
    }).join(`

`);
  }
  static getSeveritySymbol(A) {
    return {
      Error: AA.cross,
      Warning: AA.warning,
      Info: AA.info,
      Hint: AA.star
    }[A] || AA.bullet;
  }
}