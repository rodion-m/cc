class yR1 {
  options;
  log;
  throttledLog;
  isUnmounted;
  lastOutput;
  lastOutputHeight;
  container;
  rootNode = null;
  fullStaticOutput;
  exitPromise;
  restoreConsole;
  unsubscribeResize;
  constructor(A) {
    this.options = A;
    rY0(this);
    this.log = pT2.create(A.stdout);
    this.throttledLog = A.debug ? this.log : VO1(this.log, undefined, {
      leading: true,
      trailing: true
    });
    this.isUnmounted = false;
    this.lastOutput = "";
    this.lastOutputHeight = 0;
    this.fullStaticOutput = "";
    this.unsubscribeExit = CK1(this.unmount, {
      alwaysLast: false
    });
    if (A.patchConsole) {
      this.patchConsole();
    }
    if (!Eu) {
      A.stdout.on("resize", this.resized);
      this.unsubscribeResize = () => {
        A.stdout.off("resize", this.resized);
      };
    }
    this.rootNode = rO1("ink-root");
    this.rootNode.onComputeLayout = this.calculateLayout;
    this.rootNode.onRender = A.debug ? this.onRender : VO1(this.onRender, 32, {
      leading: true,
      trailing: true
    });
    this.rootNode.onImmediateRender = this.onRender;
    this.container = Hu.createContainer(this.rootNode, 0, null, false, null, "id", () => {}, null);
    if (process.env.DEV === "true") {
      Hu.injectIntoDevTools({
        bundleType: 0,
        version: "16.13.1",
        rendererPackageName: "ink"
      });
    }
  }
  resized = () => {
    this.calculateLayout();
    this.onRender(true);
  };
  resolveExitPromise = () => {};
  rejectExitPromise = () => {};
  unsubscribeExit = () => {};
  calculateLayout = () => {
    let A = this.options.stdout.columns || 80;
    if (!this.rootNode) {
      return;
    }
    this.rootNode.yogaNode.setWidth(A);
    this.rootNode.yogaNode.calculateLayout(undefined, undefined, cO1.DIRECTION_LTR);
  };
  setTheme(A) {
    this.options.theme = A;
  }
  onRender(A = false) {
    if (this.isUnmounted) {
      return;
    }
    if (!this.rootNode) {
      return;
    }
    let {
      output: B,
      outputHeight: Q,
      staticOutput: Z
    } = xT2(this.rootNode, this.options.theme);
    let G = Z && Z !== `
`;
    if (this.options.debug) {
      if (G) {
        this.fullStaticOutput += Z;
      }
      this.options.stdout.write(this.fullStaticOutput + B);
      return;
    }
    if (Eu) {
      if (G) {
        this.options.stdout.write(Z);
      }
      this.lastOutput = B;
      this.lastOutputHeight = Q;
      return;
    }
    if (G) {
      this.fullStaticOutput += Z;
    }
    if (Q >= this.options.stdout.rows || this.lastOutputHeight >= this.options.stdout.rows) {
      if (this.options.onFlicker) {
        this.options.onFlicker(Q, this.options.stdout.rows);
      }
      this.options.stdout.write(`${N_.clearTerminal + this.fullStaticOutput + B}
`);
      this.lastOutput = B;
      this.lastOutputHeight = Q;
      this.log.updateLineCount(`${B}
`);
      return;
    }
    if (A) {
      this.options.stdout.write(`${N_.clearTerminal + this.fullStaticOutput + B}
`);
      this.lastOutput = B;
      this.lastOutputHeight = Q;
      this.log.updateLineCount(`${B}
`);
      return;
    }
    if (G) {
      this.log.clear();
      this.options.stdout.write(Z);
      this.throttledLog(B);
    }
    if (!G && B !== this.lastOutput) {
      this.throttledLog(B);
    }
    this.lastOutput = B;
    this.lastOutputHeight = Q;
  }
  render(A) {
    let B = wP2.default.createElement(jR1, {
      initialTheme: this.options.theme,
      stdin: this.options.stdin,
      stdout: this.options.stdout,
      stderr: this.options.stderr,
      writeToStdout: this.writeToStdout,
      writeToStderr: this.writeToStderr,
      exitOnCtrlC: this.options.exitOnCtrlC,
      onExit: this.unmount,
      resetLineCount: this.resetLineCount
    }, A);
    Hu.updateContainer(B, this.container, null, $P2);
  }
  writeToStdout(A) {
    if (this.isUnmounted) {
      return;
    }
    if (this.options.debug) {
      this.options.stdout.write(A + this.fullStaticOutput + this.lastOutput);
      return;
    }
    if (Eu) {
      this.options.stdout.write(A);
      return;
    }
    this.log.clear();
    this.options.stdout.write(A);
    this.log(this.lastOutput);
  }
  writeToStderr(A) {
    if (this.isUnmounted) {
      return;
    }
    if (this.options.debug) {
      this.options.stderr.write(A);
      this.options.stdout.write(this.fullStaticOutput + this.lastOutput);
      return;
    }
    if (Eu) {
      this.options.stderr.write(A);
      return;
    }
    this.log.clear();
    this.options.stderr.write(A);
    this.log(this.lastOutput);
  }
  unmount(A) {
    if (this.isUnmounted) {
      return;
    }
    this.calculateLayout();
    this.onRender();
    this.unsubscribeExit();
    if (typeof this.restoreConsole === "function") {
      this.restoreConsole();
    }
    if (typeof this.unsubscribeResize === "function") {
      this.unsubscribeResize();
    }
    if (Eu) {
      this.options.stdout.write(`${this.lastOutput}
`);
    } else if (!this.options.debug) {
      this.log.done();
    }
    this.isUnmounted = true;
    Hu.updateContainer(null, this.container, null, $P2);
    Uu.delete(this.options.stdout);
    if (A instanceof Error) {
      this.rejectExitPromise(A);
    } else {
      this.resolveExitPromise();
    }
  }
  async waitUntilExit() {
    this.exitPromise ||= new Promise((A, B) => {
      this.resolveExitPromise = A;
      this.rejectExitPromise = B;
    });
    return this.exitPromise;
  }
  clear() {
    if (!Eu && !this.options.debug) {
      this.log.clear();
    }
  }
  resetLineCount() {
    if (!Eu && !this.options.debug) {
      this.log.resetLineCount();
    }
  }
  patchConsole() {
    if (this.options.debug) {
      return;
    }
    this.restoreConsole = eM2((A, B) => {
      if (A === "stdout") {
        this.writeToStdout(B);
      }
      if (A === "stderr") {
        if (!B.startsWith("The above error occurred")) {
          this.writeToStderr(B);
        }
      }
    });
  }
}