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