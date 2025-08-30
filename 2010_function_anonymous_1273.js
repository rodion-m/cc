$z2 => {
  Object.defineProperty($z2, "__esModule", {
    value: true
  });
  $z2.retryWrapper = undefined;
  var jf4 = (A, B, Q) => {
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
  $z2.retryWrapper = jf4;
}