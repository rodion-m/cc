getWrappedText() {
    return this.wrappedLines.map(A => A.isPrecededByNewline ? A.text : A.text.trimStart());
  }