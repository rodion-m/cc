class ji2 extends M31 {
    constructor(A) {
      super();
      this.debugPkg = A;
    }
    makeLogger(A) {
      let B = this.debugPkg(A);
      return (Q, ...Z) => {
        B(Z[0], ...Z.slice(1));
      };
    }
    setFilters() {
      let B = L31.env.NODE_DEBUG ?? "";
      L31.env.NODE_DEBUG = `${B}${B ? "," : ""}${this.filters.join(",")}`;
    }
  }