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