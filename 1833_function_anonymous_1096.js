(n$8, TeA) => {
  var {
    kConnected: LeA,
    kSize: MeA
  } = VZ();
  class OeA {
    constructor(A) {
      this.value = A;
    }
    deref() {
      if (this.value[LeA] === 0 && this.value[MeA] === 0) {
        return undefined;
      } else {
        return this.value;
      }
    }
  }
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
  TeA.exports = function () {
    if (process.env.NODE_V8_COVERAGE && process.version.startsWith("v18")) {
      process._rawDebug("Using compatibility WeakRef and FinalizationRegistry");
      return {
        WeakRef: OeA,
        FinalizationRegistry: ReA
      };
    }
    return {
      WeakRef,
      FinalizationRegistry
    };
  };
}