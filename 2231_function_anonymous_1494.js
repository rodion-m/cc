Rf2 => {
  Object.defineProperty(Rf2, "__esModule", {
    value: true
  });
  Rf2.sdkStreamMixin = undefined;
  var t36 = Mf2();
  var e36 = QX0();
  var XX0 = X1("stream");
  var AZ6 = X1("util");
  var Of2 = "The stream has already been transformed.";
  var BZ6 = A => {
    if (!(A instanceof XX0.Readable)) {
      let Y = A?.__proto__?.constructor?.name || A;
      throw new Error(`Unexpected stream implementation, expect Stream.Readable instance, got ${Y}`);
    }
    let Z = false;
    let G = async () => {
      if (Z) {
        throw new Error(Of2);
      }
      Z = true;
      return await t36.streamCollector(A);
    };
    return Object.assign(A, {
      transformToByteArray: G,
      transformToString: async Y => {
        let I = await G();
        if (Y === undefined || Buffer.isEncoding(Y)) {
          return e36.fromArrayBuffer(I.buffer, I.byteOffset, I.byteLength).toString(Y);
        } else {
          return new AZ6.TextDecoder(Y).decode(I);
        }
      },
      transformToWebStream: () => {
        if (Z) {
          throw new Error(Of2);
        }
        if (A.readableFlowing !== null) {
          throw new Error("The stream has been consumed by other callbacks.");
        }
        if (typeof XX0.Readable.toWeb !== "function") {
          throw new Error("Readable.toWeb() is not supported. Please make sure you are using Node.js >= 17.0.0, or polyfill is available.");
        }
        Z = true;
        return XX0.Readable.toWeb(A);
      }
    });
  };
  Rf2.sdkStreamMixin = BZ6;
}