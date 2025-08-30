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