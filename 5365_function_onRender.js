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