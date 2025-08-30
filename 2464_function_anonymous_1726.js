U4B => {
  Object.defineProperty(U4B, "__esModule", {
    value: true
  });
  U4B.DiagConsoleLogger = undefined;
  var sC0 = [{
    n: "error",
    c: "error"
  }, {
    n: "warn",
    c: "warn"
  }, {
    n: "info",
    c: "info"
  }, {
    n: "debug",
    c: "debug"
  }, {
    n: "verbose",
    c: "trace"
  }];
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
  U4B.DiagConsoleLogger = C4B;
}