hh0 => {
  Object.defineProperty(hh0, "__esModule", {
    value: true
  });
  var m7Q = mq();
  var d7Q = Y$();
  var c7Q = DF1();
  var Tl = {};
  var fh0 = {};
  function l7Q(A, B) {
    Tl[A] = Tl[A] || [];
    Tl[A].push(B);
  }
  function p7Q() {
    Object.keys(Tl).forEach(A => {
      Tl[A] = undefined;
    });
  }
  function i7Q(A, B) {
    if (!fh0[A]) {
      B();
      fh0[A] = true;
    }
  }
  function n7Q(A, B) {
    let Q = A && Tl[A];
    if (!Q) {
      return;
    }
    for (let Z of Q) {
      try {
        Z(B);
      } catch (G) {
        if (m7Q.DEBUG_BUILD) {
          d7Q.logger.error(`Error while triggering instrumentation handler.
Type: ${A}
Name: ${c7Q.getFunctionName(Z)}
Error:`, G);
        }
      }
    }
  }
  hh0.addHandler = l7Q;
  hh0.maybeInstrument = i7Q;
  hh0.resetInstrumentationHandlers = p7Q;
  hh0.triggerHandlers = n7Q;
}