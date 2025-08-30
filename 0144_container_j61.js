class j61 extends Event {
    constructor(A, B = {}) {
      A = Oz.converters.DOMString(A, "ProgressEvent constructor", "type");
      B = Oz.converters.ProgressEventInit(B ?? {});
      super(A, B);
      this[nw1] = {
        lengthComputable: B.lengthComputable,
        loaded: B.loaded,
        total: B.total
      };
    }
    get lengthComputable() {
      Oz.brandCheck(this, j61);
      return this[nw1].lengthComputable;
    }
    get loaded() {
      Oz.brandCheck(this, j61);
      return this[nw1].loaded;
    }
    get total() {
      Oz.brandCheck(this, j61);
      return this[nw1].total;
    }
  }