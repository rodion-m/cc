(ZB7, a0B) => {
  var oz0 = ry1();
  a0B.exports = {
    Validation: n0B(Gk6),
    MissingRef: n0B(tz0)
  };
  function Gk6(A) {
    this.message = "validation failed";
    this.errors = A;
    this.ajv = this.validation = true;
  }
  tz0.message = function (A, B) {
    return "can't resolve reference " + B + " from id " + A;
  };
  function tz0(A, B, Q) {
    this.message = Q || tz0.message(A, B);
    this.missingRef = oz0.url(A, B);
    this.missingSchema = oz0.normalizeId(oz0.fullPath(this.missingRef));
  }
  function n0B(A) {
    A.prototype = Object.create(Error.prototype);
    A.prototype.constructor = A;
    return A;
  }
}