class qLB {
    constructor(A, B) {
      this.options = B;
      this.sharedFilterConfig = {};
    }
    createFilter() {
      return new qq0(this.options, this.sharedFilterConfig);
    }
  }