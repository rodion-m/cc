class ReA {
    constructor(A) {
      this.finalizer = A;
    }
    register(A, B) {
      if (A.on) {
        A.on("disconnect", () => {
          if (A[LeA] === 0 && A[MeA] === 0) {
            this.finalizer(B);
          }
        });
      }
    }
    unregister(A) {}
  }