pDA => {
  Object.defineProperty(pDA, "__esModule", {
    value: true
  });
  pDA.sdkStreamMixin = undefined;
  var TK9 = y7();
  var PK9 = GZ();
  var Qt1 = X1("stream");
  var SK9 = cDA();
  var lDA = "The stream has already been transformed.";
  var jK9 = A => {
    if (!(A instanceof Qt1.Readable)) {
      try {
        return SK9.sdkStreamMixin(A);
      } catch (Y) {
        let I = A?.__proto__?.constructor?.name || A;
        throw new Error(`Unexpected stream implementation, expect Stream.Readable instance, got ${I}`);
      }
    }
    let Z = false;
    let G = async () => {
      if (Z) {
        throw new Error(lDA);
      }
      Z = true;
      return await TK9.streamCollector(A);
    };
    return Object.assign(A, {
      transformToByteArray: G,
      transformToString: async Y => {
        let I = await G();
        if (Y === undefined || Buffer.isEncoding(Y)) {
          return PK9.fromArrayBuffer(I.buffer, I.byteOffset, I.byteLength).toString(Y);
        } else {
          return new TextDecoder(Y).decode(I);
        }
      },
      transformToWebStream: () => {
        if (Z) {
          throw new Error(lDA);
        }
        if (A.readableFlowing !== null) {
          throw new Error("The stream has been consumed by other callbacks.");
        }
        if (typeof Qt1.Readable.toWeb !== "function") {
          throw new Error("Readable.toWeb() is not supported. Please ensure a polyfill is available.");
        }
        Z = true;
        return Qt1.Readable.toWeb(A);
      }
    });
  };
  pDA.sdkStreamMixin = jK9;
}