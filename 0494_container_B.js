class B {
        constructor(Q) {
          this.arr = Q || [];
        }
        item(Q) {
          return this.arr[Q] || null;
        }
        contains(Q) {
          return this.arr.indexOf(Q) !== -1;
        }
      }