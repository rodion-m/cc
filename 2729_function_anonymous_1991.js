KqB => {
  var _85 = KqB;
  var x85 = Iv1();
  _85[".google.protobuf.Any"] = {
    fromObject: function (A) {
      if (A && A["@type"]) {
        var B = A["@type"].substring(A["@type"].lastIndexOf("/") + 1);
        var Q = this.lookup(B);
        if (Q) {
          var Z = A["@type"].charAt(0) === "." ? A["@type"].slice(1) : A["@type"];
          if (Z.indexOf("/") === -1) {
            Z = "/" + Z;
          }
          return this.create({
            type_url: Z,
            value: Q.encode(Q.fromObject(A)).finish()
          });
        }
      }
      return this.fromObject(A);
    },
    toObject: function (A, B) {
      var Q = "type.googleapis.com/";
      var Z = "";
      var G = "";
      if (B && B.json && A.type_url && A.value) {
        G = A.type_url.substring(A.type_url.lastIndexOf("/") + 1);
        Z = A.type_url.substring(0, A.type_url.lastIndexOf("/") + 1);
        var Y = this.lookup(G);
        if (Y) {
          A = Y.decode(A.value);
        }
      }
      if (!(A instanceof this.ctor) && A instanceof x85) {
        var I = A.$type.toObject(A, B);
        var W = A.$type.fullName[0] === "." ? A.$type.fullName.slice(1) : A.$type.fullName;
        if (Z === "") {
          Z = Q;
        }
        G = Z + W;
        I["@type"] = G;
        return I;
      }
      return this.toObject(A, B);
    }
  };
}