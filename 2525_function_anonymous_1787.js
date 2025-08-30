Z7B => {
  Object.defineProperty(Z7B, "__esModule", {
    value: true
  });
  Z7B.W3CBaggagePropagator = undefined;
  var GE0 = F9();
  var qm6 = CG1();
  var Nm = QE0();
  var YE0 = ZE0();
  class Q7B {
    inject(A, B, Q) {
      let Z = GE0.propagation.getBaggage(A);
      if (!Z || qm6.isTracingSuppressed(A)) {
        return;
      }
      let G = YE0.getKeyPairs(Z).filter(I => {
        return I.length <= Nm.BAGGAGE_MAX_PER_NAME_VALUE_PAIRS;
      }).slice(0, Nm.BAGGAGE_MAX_NAME_VALUE_PAIRS);
      let Y = YE0.serializeKeyPairs(G);
      if (Y.length > 0) {
        Q.set(B, Nm.BAGGAGE_HEADER, Y);
      }
    }
    extract(A, B, Q) {
      let Z = Q.get(B, Nm.BAGGAGE_HEADER);
      let G = Array.isArray(Z) ? Z.join(Nm.BAGGAGE_ITEMS_SEPARATOR) : Z;
      if (!G) {
        return A;
      }
      let Y = {};
      if (G.length === 0) {
        return A;
      }
      G.split(Nm.BAGGAGE_ITEMS_SEPARATOR).forEach(W => {
        let J = YE0.parsePairKeyValue(W);
        if (J) {
          let X = {
            value: J.value
          };
          if (J.metadata) {
            X.metadata = J.metadata;
          }
          Y[J.key] = X;
        }
      });
      if (Object.entries(Y).length === 0) {
        return A;
      }
      return GE0.propagation.setBaggage(A, GE0.propagation.createBaggage(Y));
    }
    fields() {
      return [Nm.BAGGAGE_HEADER];
    }
  }
  Z7B.W3CBaggagePropagator = Q7B;
}