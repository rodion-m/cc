te0 => {
  Object.defineProperty(te0, "__esModule", {
    value: true
  });
  te0.TestTools = te0.Immediate = undefined;
  var LhQ = 1;
  var li1;
  var hK1 = {};
  function oe0(A) {
    if (A in hK1) {
      delete hK1[A];
      return true;
    }
    return false;
  }
  te0.Immediate = {
    setImmediate: function (A) {
      var B = LhQ++;
      hK1[B] = true;
      if (!li1) {
        li1 = Promise.resolve();
      }
      li1.then(function () {
        return oe0(B) && A();
      });
      return B;
    },
    clearImmediate: function (A) {
      oe0(A);
    }
  };
  te0.TestTools = {
    pending: function () {
      return Object.keys(hK1).length;
    }
  };
}