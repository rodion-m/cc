(nt5, jo0) => {
  var {
    PassThrough: jbQ
  } = X1("stream");
  jo0.exports = function () {
    var A = [];
    var B = new jbQ({
      objectMode: true
    });
    B.setMaxListeners(0);
    B.add = Q;
    B.isEmpty = Z;
    B.on("unpipe", G);
    Array.prototype.slice.call(arguments).forEach(Q);
    return B;
    function Q(Y) {
      if (Array.isArray(Y)) {
        Y.forEach(Q);
        return this;
      }
      A.push(Y);
      Y.once("end", G.bind(null, Y));
      Y.once("error", B.emit.bind(B, "error"));
      Y.pipe(B, {
        end: false
      });
      return this;
    }
    function Z() {
      return A.length == 0;
    }
    function G(Y) {
      A = A.filter(function (I) {
        return I !== Y;
      });
      if (!A.length && B.readable) {
        B.end();
      }
    }
  };
}