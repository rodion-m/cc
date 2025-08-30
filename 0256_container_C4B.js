class C4B {
    constructor() {
      function A(B) {
        return function (...Q) {
          if (console) {
            let Z = console[B];
            if (typeof Z !== "function") {
              Z = console.log;
            }
            if (typeof Z === "function") {
              return Z.apply(console, Q);
            }
          }
        };
      }
      for (let B = 0; B < sC0.length; B++) {
        this[sC0[B].n] = A(sC0[B].c);
      }
    }
  }