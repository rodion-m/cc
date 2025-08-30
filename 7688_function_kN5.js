function kN5() {
  let A = new yN5();
  A.setMaxListeners(100);
  let B = null;
  let Q = true;
  return {
    subscribe(Z) {
      A.on("blink", Z);
      if (A.listenerCount("blink") === 1) {
        B = setInterval(() => {
          Q = !Q;
          A.emit("blink");
        }, 600);
      }
      return Q;
    },
    unsubscribe(Z) {
      A.off("blink", Z);
      if (A.listenerCount("blink") === 0 && B) {
        clearInterval(B);
        B = null;
      }
    },
    getCurrentState() {
      return Q;
    }
  };
}