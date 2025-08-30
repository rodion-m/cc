(k_8, QR1) => {
  var {
    isUtf8: MR2
  } = X1("buffer");
  var {
    hasBlob: st4
  } = QP();
  var rt4 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0];
  function ot4(A) {
    return A >= 1000 && A <= 1014 && A !== 1004 && A !== 1005 && A !== 1006 || A >= 3000 && A <= 4999;
  }
  function NI0(A) {
    let B = A.length;
    let Q = 0;
    while (Q < B) {
      if ((A[Q] & 128) === 0) {
        Q++;
      } else if ((A[Q] & 224) === 192) {
        if (Q + 1 === B || (A[Q + 1] & 192) !== 128 || (A[Q] & 254) === 192) {
          return false;
        }
        Q += 2;
      } else if ((A[Q] & 240) === 224) {
        if (Q + 2 >= B || (A[Q + 1] & 192) !== 128 || (A[Q + 2] & 192) !== 128 || A[Q] === 224 && (A[Q + 1] & 224) === 128 || A[Q] === 237 && (A[Q + 1] & 224) === 160) {
          return false;
        }
        Q += 3;
      } else if ((A[Q] & 248) === 240) {
        if (Q + 3 >= B || (A[Q + 1] & 192) !== 128 || (A[Q + 2] & 192) !== 128 || (A[Q + 3] & 192) !== 128 || A[Q] === 240 && (A[Q + 1] & 240) === 128 || A[Q] === 244 && A[Q + 1] > 143 || A[Q] > 244) {
          return false;
        }
        Q += 4;
      } else {
        return false;
      }
    }
    return true;
  }
  function tt4(A) {
    return st4 && typeof A === "object" && typeof A.arrayBuffer === "function" && typeof A.type === "string" && typeof A.stream === "function" && (A[Symbol.toStringTag] === "Blob" || A[Symbol.toStringTag] === "File");
  }
  QR1.exports = {
    isBlob: tt4,
    isValidStatusCode: ot4,
    isValidUTF8: NI0,
    tokenChars: rt4
  };
  if (MR2) {
    QR1.exports.isValidUTF8 = function (A) {
      if (A.length < 24) {
        return NI0(A);
      } else {
        return MR2(A);
      }
    };
  } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
    try {
      let A = (() => {
        throw new Error("Cannot require module utf-8-validate");
      })();
      QR1.exports.isValidUTF8 = function (B) {
        if (B.length < 32) {
          return NI0(B);
        } else {
          return A(B);
        }
      };
    } catch (A) {}
  }
}