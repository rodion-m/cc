(y$8, GtA) => {
  var {
    UndiciError: GZ4
  } = E8();
  class p90 extends GZ4 {
    constructor(A) {
      super(A);
      Error.captureStackTrace(this, p90);
      this.name = "MockNotMatchedError";
      this.message = A || "The request does not match any registered mock dispatches";
      this.code = "UND_MOCK_ERR_MOCK_NOT_MATCHED";
    }
  }
  GtA.exports = {
    MockNotMatchedError: p90
  };
}