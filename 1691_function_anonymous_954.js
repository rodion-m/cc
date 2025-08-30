$vA => {
  Object.defineProperty($vA, "__esModule", {
    value: true
  });
  $vA.retryWrapper = undefined;
  var pc9 = (A, B, Q) => {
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
  $vA.retryWrapper = pc9;
}