hI2 => {
  Object.defineProperty(hI2, "__esModule", {
    value: true
  });
  hI2.retryWrapper = undefined;
  var MT4 = (A, B, Q) => {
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
  hI2.retryWrapper = MT4;
}