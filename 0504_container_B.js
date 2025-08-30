class B {
        constructor(Q) {
          this.nodes = Q;
        }
        clone() {
          return this.nodes = null;
        }
        item(Q) {
          return this.nodes[Q] || null;
        }
      }