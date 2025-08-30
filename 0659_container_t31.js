class t31 {
  options;
  block;
  constructor(A) {
    this.options = A || lu;
  }
  static passThroughHooks = new Set(["preprocess", "postprocess", "processAllTokens"]);
  preprocess(A) {
    return A;
  }
  postprocess(A) {
    return A;
  }
  processAllTokens(A) {
    return A;
  }
  provideLexer() {
    if (this.block) {
      return UV.lex;
    } else {
      return UV.lexInline;
    }
  }
  provideParser() {
    if (this.block) {
      return fU.parse;
    } else {
      return fU.parseInline;
    }
  }
}