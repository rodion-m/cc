(DM7, _jB) => {
  var Dd = _4();
  b5();
  Dd.mgf = Dd.mgf || {};
  var Jz5 = _jB.exports = Dd.mgf.mgf1 = Dd.mgf1 = Dd.mgf1 || {};
  Jz5.create = function (A) {
    var B = {
      generate: function (Q, Z) {
        var G = new Dd.util.ByteBuffer();
        var Y = Math.ceil(Z / A.digestLength);
        for (var I = 0; I < Y; I++) {
          var W = new Dd.util.ByteBuffer();
          W.putInt32(I);
          A.start();
          A.update(Q + W.getBytes());
          G.putBuffer(A.digest());
        }
        G.truncate(G.length() - Z);
        return G.getBytes();
      }
    };
    return B;
  };
}