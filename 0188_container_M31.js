class M31 {
    constructor() {
      this.cached = new Map();
      this.filters = [];
      this.filtersSet = false;
      let B = L31.env[H7.env.nodeEnables] ?? "*";
      if (B === "all") {
        B = "*";
      }
      this.filters = B.split(",");
    }
    log(A, B, ...Q) {
      try {
        if (!this.filtersSet) {
          this.setFilters();
          this.filtersSet = true;
        }
        let Z = this.cached.get(A);
        if (!Z) {
          Z = this.makeLogger(A);
          this.cached.set(A, Z);
        }
        Z(B, ...Q);
      } catch (Z) {
        console.error(Z);
      }
    }
  }