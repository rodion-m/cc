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