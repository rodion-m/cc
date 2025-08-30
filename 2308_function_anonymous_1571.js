ni2 => {
  Object.defineProperty(ni2, "__esModule", {
    value: true
  });
  ni2.createCrypto = cU6;
  ni2.hasBrowserCrypto = ii2;
  ni2.fromArrayBufferToHex = lU6;
  var mU6 = mi2();
  var dU6 = pi2();
  function cU6() {
    if (ii2()) {
      return new mU6.BrowserCrypto();
    }
    return new dU6.NodeCrypto();
  }
  function ii2() {
    return typeof window !== "undefined" && typeof window.crypto !== "undefined" && typeof window.crypto.subtle !== "undefined";
  }
  function lU6(A) {
    return Array.from(new Uint8Array(A)).map(Q => {
      return Q.toString(16).padStart(2, "0");
    }).join("");
  }
}