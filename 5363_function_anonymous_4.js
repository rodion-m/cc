() => {
    let A = this.options.stdout.columns || 80;
    if (!this.rootNode) {
      return;
    }
    this.rootNode.yogaNode.setWidth(A);
    this.rootNode.yogaNode.calculateLayout(undefined, undefined, cO1.DIRECTION_LTR);
  }