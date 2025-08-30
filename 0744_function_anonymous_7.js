(im5, $k0) => {
  var Ek0 = Uk0();
  $k0.exports = rAQ;
  function rAQ(A) {
    var B = false;
    Ek0(function () {
      B = true;
    });
    return function Q(Z, G) {
      if (B) {
        A(Z, G);
      } else {
        Ek0(function Y() {
          A(Z, G);
        });
      }
    };
  }
}