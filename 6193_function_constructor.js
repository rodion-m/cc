constructor(A) {
    this.tokens = [];
    this.tokens.links = Object.create(null);
    this.options = A || lu;
    this.options.tokenizer = this.options.tokenizer || new e31();
    this.tokenizer = this.options.tokenizer;
    this.tokenizer.options = this.options;
    this.tokenizer.lexer = this;
    this.inlineQueue = [];
    this.state = {
      inLink: false,
      inRawBlock: false,
      top: true
    };
    let B = {
      other: CV,
      block: dj1.normal,
      inline: s31.normal
    };
    if (this.options.pedantic) {
      B.block = dj1.pedantic;
      B.inline = s31.pedantic;
    } else if (this.options.gfm) {
      B.block = dj1.gfm;
      if (this.options.breaks) {
        B.inline = s31.breaks;
      } else {
        B.inline = s31.gfm;
      }
    }
    this.tokenizer.rules = B;
  }