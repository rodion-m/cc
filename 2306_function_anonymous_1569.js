gi2 => {
  Object.defineProperty(gi2, "__esModule", {
    value: true
  });
  gi2.BrowserCrypto = undefined;
  var xt = $V0();
  var hU6 = vt();
  class Jj1 {
    constructor() {
      if (typeof window === "undefined" || window.crypto === undefined || window.crypto.subtle === undefined) {
        throw new Error("SubtleCrypto not found. Make sure it's an https:// website.");
      }
    }
    async sha256DigestBase64(A) {
      let B = new TextEncoder().encode(A);
      let Q = await window.crypto.subtle.digest("SHA-256", B);
      return xt.fromByteArray(new Uint8Array(Q));
    }
    randomBytesBase64(A) {
      let B = new Uint8Array(A);
      window.crypto.getRandomValues(B);
      return xt.fromByteArray(B);
    }
    static padBase64(A) {
      while (A.length % 4 !== 0) {
        A += "=";
      }
      return A;
    }
    async verify(A, B, Q) {
      let Z = {
        name: "RSASSA-PKCS1-v1_5",
        hash: {
          name: "SHA-256"
        }
      };
      let G = new TextEncoder().encode(B);
      let Y = xt.toByteArray(Jj1.padBase64(Q));
      let I = await window.crypto.subtle.importKey("jwk", A, Z, true, ["verify"]);
      return await window.crypto.subtle.verify(Z, I, Y, G);
    }
    async sign(A, B) {
      let Q = {
        name: "RSASSA-PKCS1-v1_5",
        hash: {
          name: "SHA-256"
        }
      };
      let Z = new TextEncoder().encode(B);
      let G = await window.crypto.subtle.importKey("jwk", A, Q, true, ["sign"]);
      let Y = await window.crypto.subtle.sign(Q, G, Z);
      return xt.fromByteArray(new Uint8Array(Y));
    }
    decodeBase64StringUtf8(A) {
      let B = xt.toByteArray(Jj1.padBase64(A));
      return new TextDecoder().decode(B);
    }
    encodeBase64StringUtf8(A) {
      let B = new TextEncoder().encode(A);
      return xt.fromByteArray(B);
    }
    async sha256DigestHex(A) {
      let B = new TextEncoder().encode(A);
      let Q = await window.crypto.subtle.digest("SHA-256", B);
      return hU6.fromArrayBufferToHex(Q);
    }
    async signWithHmacSha256(A, B) {
      let Q = typeof A === "string" ? A : String.fromCharCode(...new Uint16Array(A));
      let Z = new TextEncoder();
      let G = await window.crypto.subtle.importKey("raw", Z.encode(Q), {
        name: "HMAC",
        hash: {
          name: "SHA-256"
        }
      }, false, ["sign"]);
      return window.crypto.subtle.sign("HMAC", G, Z.encode(B));
    }
  }
  gi2.BrowserCrypto = Jj1;
}