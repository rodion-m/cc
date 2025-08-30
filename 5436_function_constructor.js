constructor(A, B) {
    this.columns = B;
    this.text = A.normalize("NFC");
    this.graphemes = Array.from(KW0.segment(this.text)).map(({
      segment: Q,
      index: Z
    }) => ({
      grapheme: Q,
      start: Z,
      end: Z + Q.length,
      width: B3(Q)
    }));
    this.wrappedLines = this.measureWrappedText();
  }