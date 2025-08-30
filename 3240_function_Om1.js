function Om1(A, B) {
  return jj(A, new i5.classes.URLSearchParams(), Object.assign({
    visitor: function (Q, Z, G, Y) {
      if (i5.isNode && P0.isBuffer(Q)) {
        this.append(Z, Q.toString("base64"));
        return false;
      }
      return Y.defaultVisitor.apply(this, arguments);
    }
  }, B));
}