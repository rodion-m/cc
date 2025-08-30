mDA => {
  Object.defineProperty(mDA, "__esModule", {
    value: true
  });
  mDA.sdkStreamMixin = undefined;
  var NK9 = yDA();
  var LK9 = An();
  var MK9 = cy();
  var OK9 = mB();
  var hDA = uy();
  var gDA = "The stream has already been transformed.";
  var RK9 = A => {
    if (!uDA(A) && !hDA.isReadableStream(A)) {
      let I = A?.__proto__?.constructor?.name || A;
      throw new Error(`Unexpected stream implementation, expect Blob or ReadableStream, got ${I}`);
    }
    let Z = false;
    let G = async () => {
      if (Z) {
        throw new Error(gDA);
      }
      Z = true;
      return await NK9.streamCollector(A);
    };
    let Y = I => {
      if (typeof I.stream !== "function") {
        throw new Error(`Cannot transform payload Blob to web stream. Please make sure the Blob.stream() is polyfilled.
If you are using React Native, this API is not yet supported, see: https://react-native.canny.io/feature-requests/p/fetch-streaming-body`);
      }
      return I.stream();
    };
    return Object.assign(A, {
      transformToByteArray: G,
      transformToString: async I => {
        let W = await G();
        if (I === "base64") {
          return LK9.toBase64(W);
        } else if (I === "hex") {
          return MK9.toHex(W);
        } else if (I === undefined || I === "utf8" || I === "utf-8") {
          return OK9.toUtf8(W);
        } else if (typeof TextDecoder === "function") {
          return new TextDecoder(I).decode(W);
        } else {
          throw new Error("TextDecoder is not available, please make sure polyfill is provided.");
        }
      },
      transformToWebStream: () => {
        if (Z) {
          throw new Error(gDA);
        }
        Z = true;
        if (uDA(A)) {
          return Y(A);
        } else if (hDA.isReadableStream(A)) {
          return A;
        } else {
          throw new Error(`Cannot transform payload to web stream, got ${A}`);
        }
      }
    });
  };
  mDA.sdkStreamMixin = RK9;
  var uDA = A => typeof Blob === "function" && A instanceof Blob;
}