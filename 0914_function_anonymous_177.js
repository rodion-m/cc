Xm0 => {
  Object.defineProperty(Xm0, "__esModule", {
    value: true
  });
  var XKQ = EA();
  var FKQ = jl();
  var Wm0 = eD();
  var VKQ = kl();
  var ec1 = DK();
  function Jm0(A, B, Q) {
    let Z = B.getOptions();
    let {
      publicKey: G
    } = B.getDsn() || {};
    let {
      segment: Y
    } = Q && Q.getUser() || {};
    let I = XKQ.dropUndefinedKeys({
      environment: Z.environment || FKQ.DEFAULT_ENVIRONMENT,
      release: Z.release,
      user_segment: Y,
      public_key: G,
      trace_id: A
    });
    if (B.emit) {
      B.emit("createDsc", I);
    }
    return I;
  }
  function KKQ(A) {
    let B = Wm0.getClient();
    if (!B) {
      return {};
    }
    let Q = Jm0(ec1.spanToJSON(A).trace_id || "", B, Wm0.getCurrentScope());
    let Z = VKQ.getRootSpan(A);
    if (!Z) {
      return Q;
    }
    let G = Z && Z._frozenDynamicSamplingContext;
    if (G) {
      return G;
    }
    let {
      sampleRate: Y,
      source: I
    } = Z.metadata;
    if (Y != null) {
      Q.sample_rate = `${Y}`;
    }
    let W = ec1.spanToJSON(Z);
    if (I && I !== "url") {
      Q.transaction = W.description;
    }
    Q.sampled = String(ec1.spanIsSampled(Z));
    if (B.emit) {
      B.emit("createDsc", Q);
    }
    return Q;
  }
  Xm0.getDynamicSamplingContextFromClient = Jm0;
  Xm0.getDynamicSamplingContextFromSpan = KKQ;
}