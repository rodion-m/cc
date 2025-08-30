VNB => {
  Object.defineProperty(VNB, "__esModule", {
    value: true
  });
  VNB.loadFileDescriptorSetFromObject = VNB.loadFileDescriptorSetFromBuffer = VNB.fromJSON = VNB.loadSync = VNB.load = VNB.IdempotencyLevel = VNB.isAnyExtension = VNB.Long = undefined;
  var g75 = fwB();
  var hM = Cv1();
  var ow0 = nqB();
  var tw0 = QNB();
  var u75 = ZNB();
  VNB.Long = u75;
  function m75(A) {
    return "@type" in A && typeof A["@type"] === "string";
  }
  VNB.isAnyExtension = m75;
  var WNB;
  (function (A) {
    A.IDEMPOTENCY_UNKNOWN = "IDEMPOTENCY_UNKNOWN";
    A.NO_SIDE_EFFECTS = "NO_SIDE_EFFECTS";
    A.IDEMPOTENT = "IDEMPOTENT";
  })(WNB = VNB.IdempotencyLevel ||= {});
  var JNB = {
    longs: String,
    enums: String,
    bytes: String,
    defaults: true,
    oneofs: true,
    json: true
  };
  function d75(A, B) {
    if (A === "") {
      return B;
    } else {
      return A + "." + B;
    }
  }
  function c75(A) {
    return A instanceof hM.Service || A instanceof hM.Type || A instanceof hM.Enum;
  }
  function l75(A) {
    return A instanceof hM.Namespace || A instanceof hM.Root;
  }
  function XNB(A, B) {
    let Q = d75(B, A.name);
    if (c75(A)) {
      return [[Q, A]];
    } else if (l75(A) && typeof A.nested !== "undefined") {
      return Object.keys(A.nested).map(Z => {
        return XNB(A.nested[Z], Q);
      }).reduce((Z, G) => Z.concat(G), []);
    }
    return [];
  }
  function GNB(A, B) {
    return function Q(Z) {
      return A.toObject(A.decode(Z), B);
    };
  }
  function YNB(A) {
    return function B(Q) {
      if (Array.isArray(Q)) {
        throw new Error(`Failed to serialize message: expected object with ${A.name} structure, got array instead`);
      }
      let Z = A.fromObject(Q);
      return A.encode(Z).finish();
    };
  }
  function p75(A) {
    return (A || []).reduce((B, Q) => {
      for (let [Z, G] of Object.entries(Q)) {
        switch (Z) {
          case "uninterpreted_option":
            B.uninterpreted_option.push(Q.uninterpreted_option);
            break;
          default:
            B[Z] = G;
        }
      }
      return B;
    }, {
      deprecated: false,
      idempotency_level: WNB.IDEMPOTENCY_UNKNOWN,
      uninterpreted_option: []
    });
  }
  function i75(A, B, Q, Z) {
    let {
      resolvedRequestType: G,
      resolvedResponseType: Y
    } = A;
    return {
      path: "/" + B + "/" + A.name,
      requestStream: !!A.requestStream,
      responseStream: !!A.responseStream,
      requestSerialize: YNB(G),
      requestDeserialize: GNB(G, Q),
      responseSerialize: YNB(Y),
      responseDeserialize: GNB(Y, Q),
      originalName: g75(A.name),
      requestType: rw0(G, Z),
      responseType: rw0(Y, Z),
      options: p75(A.parsedOptions)
    };
  }
  function n75(A, B, Q, Z) {
    let G = {};
    for (let Y of A.methodsArray) {
      G[Y.name] = i75(Y, B, Q, Z);
    }
    return G;
  }
  function rw0(A, B) {
    let Q = A.toDescriptor("proto3");
    return {
      format: "Protocol Buffer 3 DescriptorProto",
      type: Q.$type.toObject(Q, JNB),
      fileDescriptorProtos: B
    };
  }
  function a75(A, B) {
    let Q = A.toDescriptor("proto3");
    return {
      format: "Protocol Buffer 3 EnumDescriptorProto",
      type: Q.$type.toObject(Q, JNB),
      fileDescriptorProtos: B
    };
  }
  function s75(A, B, Q, Z) {
    if (A instanceof hM.Service) {
      return n75(A, B, Q, Z);
    } else if (A instanceof hM.Type) {
      return rw0(A, Z);
    } else if (A instanceof hM.Enum) {
      return a75(A, Z);
    } else {
      throw new Error("Type mismatch in reflection object handling");
    }
  }
  function $v1(A, B) {
    let Q = {};
    A.resolveAll();
    let G = A.toDescriptor("proto3").file.map(Y => Buffer.from(ow0.FileDescriptorProto.encode(Y).finish()));
    for (let [Y, I] of XNB(A, "")) {
      Q[Y] = s75(I, Y, B, G);
    }
    return Q;
  }
  function FNB(A, B) {
    B = B || {};
    let Q = hM.Root.fromDescriptor(A);
    Q.resolveAll();
    return $v1(Q, B);
  }
  function r75(A, B) {
    return tw0.loadProtosWithOptions(A, B).then(Q => {
      return $v1(Q, B);
    });
  }
  VNB.load = r75;
  function o75(A, B) {
    let Q = tw0.loadProtosWithOptionsSync(A, B);
    return $v1(Q, B);
  }
  VNB.loadSync = o75;
  function t75(A, B) {
    B = B || {};
    let Q = hM.Root.fromJSON(A);
    Q.resolveAll();
    return $v1(Q, B);
  }
  VNB.fromJSON = t75;
  function e75(A, B) {
    let Q = ow0.FileDescriptorSet.decode(A);
    return FNB(Q, B);
  }
  VNB.loadFileDescriptorSetFromBuffer = e75;
  function A35(A, B) {
    let Q = ow0.FileDescriptorSet.fromObject(A);
    return FNB(Q, B);
  }
  VNB.loadFileDescriptorSetFromObject = A35;
  tw0.addCommonProtos();
}