(wV7, ZqB) => {
  ZqB.exports = im;
  var Lw0 = pm();
  ((im.prototype = Object.create(Lw0.prototype)).constructor = im).className = "Method";
  var w11 = nW();
  function im(A, B, Q, Z, G, Y, I, W, J) {
    if (w11.isObject(G)) {
      I = G;
      G = Y = undefined;
    } else if (w11.isObject(Y)) {
      I = Y;
      Y = undefined;
    }
    if (B !== undefined && !w11.isString(B)) {
      throw TypeError("type must be a string");
    }
    if (!w11.isString(Q)) {
      throw TypeError("requestType must be a string");
    }
    if (!w11.isString(Z)) {
      throw TypeError("responseType must be a string");
    }
    Lw0.call(this, A, I);
    this.type = B || "rpc";
    this.requestType = Q;
    this.requestStream = G ? true : undefined;
    this.responseType = Z;
    this.responseStream = Y ? true : undefined;
    this.resolvedRequestType = null;
    this.resolvedResponseType = null;
    this.comment = W;
    this.parsedOptions = J;
  }
  im.fromJSON = function A(B, Q) {
    return new im(B, Q.type, Q.requestType, Q.responseType, Q.requestStream, Q.responseStream, Q.options, Q.comment, Q.parsedOptions);
  };
  im.prototype.toJSON = function A(B) {
    var Q = B ? Boolean(B.keepComments) : false;
    return w11.toObject(["type", this.type !== "rpc" && this.type || undefined, "requestType", this.requestType, "requestStream", this.requestStream, "responseType", this.responseType, "responseStream", this.responseStream, "options", this.options, "comment", Q ? this.comment : undefined, "parsedOptions", this.parsedOptions]);
  };
  im.prototype.resolve = function A() {
    if (this.resolved) {
      return this;
    }
    this.resolvedRequestType = this.parent.lookupType(this.requestType);
    this.resolvedResponseType = this.parent.lookupType(this.responseType);
    return Lw0.prototype.resolve.call(this);
  };
}