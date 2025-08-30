(KB7, NAB) => {
  NAB.exports = function A(B, Q, Z) {
    var G = " ";
    var Y = B.schema[Q];
    var I = B.errSchemaPath + "/" + Q;
    var W = !B.opts.allErrors;
    var J = B.util.toQuotedString(Y);
    if (B.opts.$comment === true) {
      G += " console.log(" + J + ");";
    } else if (typeof B.opts.$comment == "function") {
      G += " self._opts.$comment(" + J + ", " + B.util.toQuotedString(I) + ", validate.root.schema);";
    }
    return G;
  };
}