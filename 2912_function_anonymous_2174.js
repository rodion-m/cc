(Hb7, fvB) => {
  fvB.exports = of1;
  var BE5 = 1;
  var QE5 = 3;
  var ZE5 = 4;
  var GE5 = 5;
  var YE5 = 7;
  var IE5 = 8;
  var WE5 = 9;
  var JE5 = 11;
  var XE5 = 12;
  var FE5 = 13;
  var VE5 = 14;
  var KE5 = 15;
  var HE5 = 17;
  var zE5 = 18;
  var DE5 = 19;
  var CE5 = 20;
  var UE5 = 21;
  var EE5 = 22;
  var $E5 = 23;
  var wE5 = 24;
  var qE5 = 25;
  var NE5 = [null, "INDEX_SIZE_ERR", null, "HIERARCHY_REQUEST_ERR", "WRONG_DOCUMENT_ERR", "INVALID_CHARACTER_ERR", null, "NO_MODIFICATION_ALLOWED_ERR", "NOT_FOUND_ERR", "NOT_SUPPORTED_ERR", "INUSE_ATTRIBUTE_ERR", "INVALID_STATE_ERR", "SYNTAX_ERR", "INVALID_MODIFICATION_ERR", "NAMESPACE_ERR", "INVALID_ACCESS_ERR", null, "TYPE_MISMATCH_ERR", "SECURITY_ERR", "NETWORK_ERR", "ABORT_ERR", "URL_MISMATCH_ERR", "QUOTA_EXCEEDED_ERR", "TIMEOUT_ERR", "INVALID_NODE_TYPE_ERR", "DATA_CLONE_ERR"];
  var LE5 = [null, "INDEX_SIZE_ERR (1): the index is not in the allowed range", null, "HIERARCHY_REQUEST_ERR (3): the operation would yield an incorrect nodes model", "WRONG_DOCUMENT_ERR (4): the object is in the wrong Document, a call to importNode is required", "INVALID_CHARACTER_ERR (5): the string contains invalid characters", null, "NO_MODIFICATION_ALLOWED_ERR (7): the object can not be modified", "NOT_FOUND_ERR (8): the object can not be found here", "NOT_SUPPORTED_ERR (9): this operation is not supported", "INUSE_ATTRIBUTE_ERR (10): setAttributeNode called on owned Attribute", "INVALID_STATE_ERR (11): the object is in an invalid state", "SYNTAX_ERR (12): the string did not match the expected pattern", "INVALID_MODIFICATION_ERR (13): the object can not be modified in this way", "NAMESPACE_ERR (14): the operation is not allowed by Namespaces in XML", "INVALID_ACCESS_ERR (15): the object does not support the operation or argument", null, "TYPE_MISMATCH_ERR (17): the type of the object does not match the expected type", "SECURITY_ERR (18): the operation is insecure", "NETWORK_ERR (19): a network error occurred", "ABORT_ERR (20): the user aborted an operation", "URL_MISMATCH_ERR (21): the given URL does not match another URL", "QUOTA_EXCEEDED_ERR (22): the quota has been exceeded", "TIMEOUT_ERR (23): a timeout occurred", "INVALID_NODE_TYPE_ERR (24): the supplied node is invalid or has an invalid ancestor for this operation", "DATA_CLONE_ERR (25): the object can not be cloned."];
  var bvB = {
    INDEX_SIZE_ERR: BE5,
    DOMSTRING_SIZE_ERR: 2,
    HIERARCHY_REQUEST_ERR: QE5,
    WRONG_DOCUMENT_ERR: ZE5,
    INVALID_CHARACTER_ERR: GE5,
    NO_DATA_ALLOWED_ERR: 6,
    NO_MODIFICATION_ALLOWED_ERR: YE5,
    NOT_FOUND_ERR: IE5,
    NOT_SUPPORTED_ERR: WE5,
    INUSE_ATTRIBUTE_ERR: 10,
    INVALID_STATE_ERR: JE5,
    SYNTAX_ERR: XE5,
    INVALID_MODIFICATION_ERR: FE5,
    NAMESPACE_ERR: VE5,
    INVALID_ACCESS_ERR: KE5,
    VALIDATION_ERR: 16,
    TYPE_MISMATCH_ERR: HE5,
    SECURITY_ERR: zE5,
    NETWORK_ERR: DE5,
    ABORT_ERR: CE5,
    URL_MISMATCH_ERR: UE5,
    QUOTA_EXCEEDED_ERR: EE5,
    TIMEOUT_ERR: $E5,
    INVALID_NODE_TYPE_ERR: wE5,
    DATA_CLONE_ERR: qE5
  };
  function of1(A) {
    Error.call(this);
    Error.captureStackTrace(this, this.constructor);
    this.code = A;
    this.message = LE5[A];
    this.name = NE5[A];
  }
  of1.prototype.__proto__ = Error.prototype;
  for (wI1 in bvB) {
    rf1 = {
      value: bvB[wI1]
    };
    Object.defineProperty(of1, wI1, rf1);
    Object.defineProperty(of1.prototype, wI1, rf1);
  }
  var rf1;
  var wI1;
}