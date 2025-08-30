Dh0 => {
  Object.defineProperty(Dh0, "__esModule", {
    value: true
  });
  var i8Q = mq();
  var cd1 = bX();
  var n8Q = "Sentry Logger ";
  var ld1 = ["debug", "info", "warn", "error", "log", "assert", "trace"];
  var pd1 = {};
  function zh0(A) {
    if (!("console" in cd1.GLOBAL_OBJ)) {
      return A();
    }
    let B = cd1.GLOBAL_OBJ.console;
    let Q = {};
    let Z = Object.keys(pd1);
    Z.forEach(G => {
      let Y = pd1[G];
      Q[G] = B[G];
      B[G] = Y;
    });
    try {
      return A();
    } finally {
      Z.forEach(G => {
        B[G] = Q[G];
      });
    }
  }
  function a8Q() {
    let A = false;
    let B = {
      enable: () => {
        A = true;
      },
      disable: () => {
        A = false;
      },
      isEnabled: () => A
    };
    if (i8Q.DEBUG_BUILD) {
      ld1.forEach(Q => {
        B[Q] = (...Z) => {
          if (A) {
            zh0(() => {
              cd1.GLOBAL_OBJ.console[Q](`${n8Q}[${Q}]:`, ...Z);
            });
          }
        };
      });
    } else {
      ld1.forEach(Q => {
        B[Q] = () => {
          return;
        };
      });
    }
    return B;
  }
  var s8Q = a8Q();
  Dh0.CONSOLE_LEVELS = ld1;
  Dh0.consoleSandbox = zh0;
  Dh0.logger = s8Q;
  Dh0.originalConsoleMethods = pd1;
}