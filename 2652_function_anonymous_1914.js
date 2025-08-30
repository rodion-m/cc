yCB => {
  Object.defineProperty(yCB, "__esModule", {
    value: true
  });
  yCB.toAnyValue = yCB.toKeyValue = yCB.toAttributes = yCB.createInstrumentationScope = yCB.createResource = undefined;
  function YB5(A) {
    return {
      attributes: jCB(A.attributes),
      droppedAttributesCount: 0
    };
  }
  yCB.createResource = YB5;
  function IB5(A) {
    return {
      name: A.name,
      version: A.version
    };
  }
  yCB.createInstrumentationScope = IB5;
  function jCB(A) {
    return Object.keys(A).map(B => q$0(B, A[B]));
  }
  yCB.toAttributes = jCB;
  function q$0(A, B) {
    return {
      key: A,
      value: N$0(B)
    };
  }
  yCB.toKeyValue = q$0;
  function N$0(A) {
    let B = typeof A;
    if (B === "string") {
      return {
        stringValue: A
      };
    }
    if (B === "number") {
      if (!Number.isInteger(A)) {
        return {
          doubleValue: A
        };
      }
      return {
        intValue: A
      };
    }
    if (B === "boolean") {
      return {
        boolValue: A
      };
    }
    if (A instanceof Uint8Array) {
      return {
        bytesValue: A
      };
    }
    if (Array.isArray(A)) {
      return {
        arrayValue: {
          values: A.map(N$0)
        }
      };
    }
    if (B === "object" && A != null) {
      return {
        kvlistValue: {
          values: Object.entries(A).map(([Q, Z]) => q$0(Q, Z))
        }
      };
    }
    return {};
  }
  yCB.toAnyValue = N$0;
}