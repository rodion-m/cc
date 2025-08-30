constructor(A) {
    this.options = A || lu;
    this.options.renderer = this.options.renderer || new AZ1();
    this.renderer = this.options.renderer;
    this.renderer.options = this.options;
    this.renderer.parser = this;
    this.textRenderer = new ij1();
  }