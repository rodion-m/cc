fMA => {
  Object.defineProperty(fMA, "__esModule", {
    value: true
  });
  fMA.retryWrapper = undefined;
  var eT9 = (A, B, Q) => {
    return async () => {
      for (let Z = 0; Z < B; ++Z) {
        try {
          return await A();
        } catch (G) {
          await new Promise(Y => setTimeout(Y, Q));
        }
      }
      return await A();
    };
  };
  fMA.retryWrapper = eT9;
}