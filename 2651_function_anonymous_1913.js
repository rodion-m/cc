PCB => {
  Object.defineProperty(PCB, "__esModule", {
    value: true
  });
  PCB.getOtlpEncoder = PCB.encodeAsString = PCB.encodeAsLongBits = PCB.toLongBits = PCB.hrTimeToNanos = undefined;
  var o25 = g7();
  var E$0 = LCB();
  function $$0(A) {
    let B = BigInt(1000000000);
    return BigInt(A[0]) * B + BigInt(A[1]);
  }
  PCB.hrTimeToNanos = $$0;
  function OCB(A) {
    let B = Number(BigInt.asUintN(32, A));
    let Q = Number(BigInt.asUintN(32, A >> BigInt(32)));
    return {
      low: B,
      high: Q
    };
  }
  PCB.toLongBits = OCB;
  function w$0(A) {
    let B = $$0(A);
    return OCB(B);
  }
  PCB.encodeAsLongBits = w$0;
  function RCB(A) {
    return $$0(A).toString();
  }
  PCB.encodeAsString = RCB;
  var t25 = typeof BigInt !== "undefined" ? RCB : o25.hrTimeToNanoseconds;
  function MCB(A) {
    return A;
  }
  function TCB(A) {
    if (A === undefined) {
      return;
    }
    return E$0.hexToBinary(A);
  }
  var e25 = {
    encodeHrTime: w$0,
    encodeSpanContext: E$0.hexToBinary,
    encodeOptionalSpanContext: TCB
  };
  function AB5(A) {
    if (A === undefined) {
      return e25;
    }
    let B = A.useLongBits ?? true;
    let Q = A.useHex ?? false;
    return {
      encodeHrTime: B ? w$0 : t25,
      encodeSpanContext: Q ? MCB : E$0.hexToBinary,
      encodeOptionalSpanContext: Q ? MCB : TCB
    };
  }
  PCB.getOtlpEncoder = AB5;
}