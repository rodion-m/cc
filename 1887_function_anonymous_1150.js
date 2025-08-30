B92 => {
  Object.defineProperty(B92, "__esModule", {
    value: true
  });
  B92.retryWrapper = undefined;
  var oH4 = (A, B, Q) => {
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
  B92.retryWrapper = oH4;
}