Tp0 => {
  Object.defineProperty(Tp0, "__esModule", {
    value: true
  });
  var $p0 = EA();
  var ALQ = EK();
  var BLQ = Bp0();
  var QLQ = Gp0();
  var ZLQ = Hp0();
  var GLQ = Cp0();
  var YLQ = Lf();
  var ILQ = Ep0();
  var FB1 = {};
  var kV1 = {};
  var wp0;
  var qp0;
  var Np0;
  var Lp0;
  var Mp0;
  function WLQ(A, B = false) {
    return VB1("cls", A, HLQ, wp0, B);
  }
  function JLQ(A, B = false) {
    return VB1("lcp", A, DLQ, Np0, B);
  }
  function XLQ(A) {
    return VB1("ttfb", A, CLQ, Lp0);
  }
  function FLQ(A) {
    return VB1("fid", A, zLQ, qp0);
  }
  function VLQ(A) {
    return VB1("inp", A, ULQ, Mp0);
  }
  function KLQ(A, B) {
    Op0(A, B);
    if (!kV1[A]) {
      ELQ(A);
      kV1[A] = true;
    }
    return Rp0(A, B);
  }
  function al(A, B) {
    let Q = FB1[A];
    if (!Q || !Q.length) {
      return;
    }
    for (let Z of Q) {
      try {
        Z(B);
      } catch (G) {
        if (ALQ.DEBUG_BUILD) {
          $p0.logger.error(`Error while triggering instrumentation handler.
Type: ${A}
Name: ${$p0.getFunctionName(Z)}
Error:`, G);
        }
      }
    }
  }
  function HLQ() {
    return BLQ.onCLS(A => {
      al("cls", {
        metric: A
      });
      wp0 = A;
    }, {
      reportAllChanges: true
    });
  }
  function zLQ() {
    return QLQ.onFID(A => {
      al("fid", {
        metric: A
      });
      qp0 = A;
    });
  }
  function DLQ() {
    return GLQ.onLCP(A => {
      al("lcp", {
        metric: A
      });
      Np0 = A;
    });
  }
  function CLQ() {
    return ILQ.onTTFB(A => {
      al("ttfb", {
        metric: A
      });
      Lp0 = A;
    });
  }
  function ULQ() {
    return ZLQ.onINP(A => {
      al("inp", {
        metric: A
      });
      Mp0 = A;
    });
  }
  function VB1(A, B, Q, Z, G = false) {
    Op0(A, B);
    let Y;
    if (!kV1[A]) {
      Y = Q();
      kV1[A] = true;
    }
    if (Z) {
      B({
        metric: Z
      });
    }
    return Rp0(A, B, G ? Y : undefined);
  }
  function ELQ(A) {
    let B = {};
    if (A === "event") {
      B.durationThreshold = 0;
    }
    YLQ.observe(A, Q => {
      al(A, {
        entries: Q
      });
    }, B);
  }
  function Op0(A, B) {
    FB1[A] = FB1[A] || [];
    FB1[A].push(B);
  }
  function Rp0(A, B, Q) {
    return () => {
      if (Q) {
        Q();
      }
      let Z = FB1[A];
      if (!Z) {
        return;
      }
      let G = Z.indexOf(B);
      if (G !== -1) {
        Z.splice(G, 1);
      }
    };
  }
  Tp0.addClsInstrumentationHandler = WLQ;
  Tp0.addFidInstrumentationHandler = FLQ;
  Tp0.addInpInstrumentationHandler = VLQ;
  Tp0.addLcpInstrumentationHandler = JLQ;
  Tp0.addPerformanceInstrumentationHandler = KLQ;
  Tp0.addTtfbInstrumentationHandler = XLQ;
}