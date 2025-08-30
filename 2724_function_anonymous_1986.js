(qV7, YqB) => {
  YqB.exports = WE;
  var Gv = $11();
  ((WE.prototype = Object.create(Gv.prototype)).constructor = WE).className = "Service";
  var Mw0 = Gv1();
  var BY1 = nW();
  var O85 = D$0();
  function WE(A, B) {
    Gv.call(this, A, B);
    this.methods = {};
    this._methodsArray = null;
  }
  WE.fromJSON = function A(B, Q) {
    var Z = new WE(B, Q.options);
    if (Q.methods) {
      for (var G = Object.keys(Q.methods), Y = 0; Y < G.length; ++Y) {
        Z.add(Mw0.fromJSON(G[Y], Q.methods[G[Y]]));
      }
    }
    if (Q.nested) {
      Z.addJSON(Q.nested);
    }
    Z.comment = Q.comment;
    return Z;
  };
  WE.prototype.toJSON = function A(B) {
    var Q = Gv.prototype.toJSON.call(this, B);
    var Z = B ? Boolean(B.keepComments) : false;
    return BY1.toObject(["options", Q && Q.options || undefined, "methods", Gv.arrayToJSON(this.methodsArray, B) || {}, "nested", Q && Q.nested || undefined, "comment", Z ? this.comment : undefined]);
  };
  Object.defineProperty(WE.prototype, "methodsArray", {
    get: function () {
      return this._methodsArray ||= BY1.toArray(this.methods);
    }
  });
  function GqB(A) {
    A._methodsArray = null;
    return A;
  }
  WE.prototype.get = function A(B) {
    return this.methods[B] || Gv.prototype.get.call(this, B);
  };
  WE.prototype.resolveAll = function A() {
    var B = this.methodsArray;
    for (var Q = 0; Q < B.length; ++Q) {
      B[Q].resolve();
    }
    return Gv.prototype.resolve.call(this);
  };
  WE.prototype.add = function A(B) {
    if (this.get(B.name)) {
      throw Error("duplicate name '" + B.name + "' in " + this);
    }
    if (B instanceof Mw0) {
      this.methods[B.name] = B;
      B.parent = this;
      return GqB(this);
    }
    return Gv.prototype.add.call(this, B);
  };
  WE.prototype.remove = function A(B) {
    if (B instanceof Mw0) {
      if (this.methods[B.name] !== B) {
        throw Error(B + " is not a member of " + this);
      }
      delete this.methods[B.name];
      B.parent = null;
      return GqB(this);
    }
    return Gv.prototype.remove.call(this, B);
  };
  WE.prototype.create = function A(B, Q, Z) {
    var G = new O85.Service(B, Q, Z);
    for (var Y = 0, I; Y < this.methodsArray.length; ++Y) {
      var W = BY1.lcFirst((I = this._methodsArray[Y]).resolve().name).replace(/[^$\w_]/g, "");
      G[W] = BY1.codegen(["r", "c"], BY1.isReserved(W) ? W + "_" : W)("return this.rpcCall(m,q,s,r,c)")({
        m: I,
        q: I.resolvedRequestType.ctor,
        s: I.resolvedResponseType.ctor
      });
    }
    return G;
  };
}