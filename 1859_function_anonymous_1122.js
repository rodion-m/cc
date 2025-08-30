($w8, m02) => {
  function VJ4(A) {
    return A.indexOf("\0") === -1;
  }
  function KJ4(A) {
    if (A.length === 0) {
      return false;
    }
    for (let B = 0; B < A.length; B++) {
      if (A.charCodeAt(B) < 48 || A.charCodeAt(B) > 57) {
        return false;
      }
    }
    return true;
  }
  function HJ4(A) {
    return new Promise(B => {
      setTimeout(B, A).unref();
    });
  }
  m02.exports = {
    isValidLastEventId: VJ4,
    isASCIINumber: KJ4,
    delay: HJ4
  };
}