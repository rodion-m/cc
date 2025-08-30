TE5 => {
  var xG = tf1();
  var qY = xG;
  var RE5 = ef1().isApiWritable;
  TE5.NAMESPACE = {
    HTML: "http://www.w3.org/1999/xhtml",
    XML: "http://www.w3.org/XML/1998/namespace",
    XMLNS: "http://www.w3.org/2000/xmlns/",
    MATHML: "http://www.w3.org/1998/Math/MathML",
    SVG: "http://www.w3.org/2000/svg",
    XLINK: "http://www.w3.org/1999/xlink"
  };
  TE5.IndexSizeError = function () {
    throw new xG(qY.INDEX_SIZE_ERR);
  };
  TE5.HierarchyRequestError = function () {
    throw new xG(qY.HIERARCHY_REQUEST_ERR);
  };
  TE5.WrongDocumentError = function () {
    throw new xG(qY.WRONG_DOCUMENT_ERR);
  };
  TE5.InvalidCharacterError = function () {
    throw new xG(qY.INVALID_CHARACTER_ERR);
  };
  TE5.NoModificationAllowedError = function () {
    throw new xG(qY.NO_MODIFICATION_ALLOWED_ERR);
  };
  TE5.NotFoundError = function () {
    throw new xG(qY.NOT_FOUND_ERR);
  };
  TE5.NotSupportedError = function () {
    throw new xG(qY.NOT_SUPPORTED_ERR);
  };
  TE5.InvalidStateError = function () {
    throw new xG(qY.INVALID_STATE_ERR);
  };
  TE5.SyntaxError = function () {
    throw new xG(qY.SYNTAX_ERR);
  };
  TE5.InvalidModificationError = function () {
    throw new xG(qY.INVALID_MODIFICATION_ERR);
  };
  TE5.NamespaceError = function () {
    throw new xG(qY.NAMESPACE_ERR);
  };
  TE5.InvalidAccessError = function () {
    throw new xG(qY.INVALID_ACCESS_ERR);
  };
  TE5.TypeMismatchError = function () {
    throw new xG(qY.TYPE_MISMATCH_ERR);
  };
  TE5.SecurityError = function () {
    throw new xG(qY.SECURITY_ERR);
  };
  TE5.NetworkError = function () {
    throw new xG(qY.NETWORK_ERR);
  };
  TE5.AbortError = function () {
    throw new xG(qY.ABORT_ERR);
  };
  TE5.UrlMismatchError = function () {
    throw new xG(qY.URL_MISMATCH_ERR);
  };
  TE5.QuotaExceededError = function () {
    throw new xG(qY.QUOTA_EXCEEDED_ERR);
  };
  TE5.TimeoutError = function () {
    throw new xG(qY.TIMEOUT_ERR);
  };
  TE5.InvalidNodeTypeError = function () {
    throw new xG(qY.INVALID_NODE_TYPE_ERR);
  };
  TE5.DataCloneError = function () {
    throw new xG(qY.DATA_CLONE_ERR);
  };
  TE5.nyi = function () {
    throw new Error("NotYetImplemented");
  };
  TE5.shouldOverride = function () {
    throw new Error("Abstract function; should be overriding in subclass.");
  };
  TE5.assert = function (A, B) {
    if (!A) {
      throw new Error(`${"Assertion failed: " + (B || "")}
${new Error().stack}`);
    }
  };
  TE5.expose = function (A, B) {
    for (var Q in A) {
      Object.defineProperty(B.prototype, Q, {
        value: A[Q],
        writable: RE5
      });
    }
  };
  TE5.merge = function (A, B) {
    for (var Q in B) {
      A[Q] = B[Q];
    }
  };
  TE5.documentOrder = function (A, B) {
    return 3 - (A.compareDocumentPosition(B) & 6);
  };
  TE5.toASCIILowerCase = function (A) {
    return A.replace(/[A-Z]+/g, function (B) {
      return B.toLowerCase();
    });
  };
  TE5.toASCIIUpperCase = function (A) {
    return A.replace(/[a-z]+/g, function (B) {
      return B.toUpperCase();
    });
  };
}