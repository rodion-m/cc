nb0 => {
  Object.defineProperty(nb0, "__esModule", {
    value: true
  });
  nb0.SDKFlags = undefined;
  var ib0 = {};
  nb0.SDKFlags = {
    setFlags: (A, B) => {
      ib0[A] = B;
    },
    get: (A, B) => {
      return ib0[A]?.[B] ?? false;
    }
  };
}