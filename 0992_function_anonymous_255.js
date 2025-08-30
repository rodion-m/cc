xp0 => {
  Object.defineProperty(xp0, "__esModule", {
    value: true
  });
  var VR = j9();
  var R7 = EA();
  var Az = EK();
  var Mf = sl();
  var KR = eH();
  var SLQ = jV1();
  var HR = Sp0();
  var jLQ = XB1();
  var yLQ = 2147483647;
  function _I(A) {
    return A / 1000;
  }
  function el1() {
    return KR.WINDOW && KR.WINDOW.addEventListener && KR.WINDOW.performance;
  }
  var jp0 = 0;
  var CG = {};
  var aq;
  var KB1;
  function kLQ() {
    let A = el1();
    if (A && R7.browserPerformanceTimeOrigin) {
      if (A.mark) {
        KR.WINDOW.performance.mark("sentry-tracing-init");
      }
      let B = hLQ();
      let Q = bLQ();
      let Z = fLQ();
      let G = gLQ();
      return () => {
        B();
        Q();
        Z();
        G();
      };
    }
    return () => {
      return;
    };
  }
  function _LQ() {
    Mf.addPerformanceInstrumentationHandler("longtask", ({
      entries: A
    }) => {
      for (let B of A) {
        let Q = VR.getActiveTransaction();
        if (!Q) {
          return;
        }
        let Z = _I(R7.browserPerformanceTimeOrigin + B.startTime);
        let G = _I(B.duration);
        Q.startChild({
          description: "Main UI thread blocked",
          op: "ui.long-task",
          origin: "auto.ui.browser.metrics",
          startTimestamp: Z,
          endTimestamp: Z + G
        });
      }
    });
  }
  function xLQ() {
    Mf.addPerformanceInstrumentationHandler("event", ({
      entries: A
    }) => {
      for (let B of A) {
        let Q = VR.getActiveTransaction();
        if (!Q) {
          return;
        }
        if (B.name === "click") {
          let Z = _I(R7.browserPerformanceTimeOrigin + B.startTime);
          let G = _I(B.duration);
          let Y = {
            description: R7.htmlTreeAsString(B.target),
            op: `ui.interaction.${B.name}`,
            origin: "auto.ui.browser.metrics",
            startTimestamp: Z,
            endTimestamp: Z + G
          };
          let I = R7.getComponentName(B.target);
          if (I) {
            Y.attributes = {
              "ui.component_name": I
            };
          }
          Q.startChild(Y);
        }
      }
    });
  }
  function vLQ(A, B) {
    if (el1() && R7.browserPerformanceTimeOrigin) {
      let Z = uLQ(A, B);
      return () => {
        Z();
      };
    }
    return () => {
      return;
    };
  }
  function bLQ() {
    return Mf.addClsInstrumentationHandler(({
      metric: A
    }) => {
      let B = A.entries[A.entries.length - 1];
      if (!B) {
        return;
      }
      if (Az.DEBUG_BUILD) {
        R7.logger.log("[Measurements] Adding CLS");
      }
      CG.cls = {
        value: A.value,
        unit: ""
      };
      KB1 = B;
    }, true);
  }
  function fLQ() {
    return Mf.addLcpInstrumentationHandler(({
      metric: A
    }) => {
      let B = A.entries[A.entries.length - 1];
      if (!B) {
        return;
      }
      if (Az.DEBUG_BUILD) {
        R7.logger.log("[Measurements] Adding LCP");
      }
      CG.lcp = {
        value: A.value,
        unit: "millisecond"
      };
      aq = B;
    }, true);
  }
  function hLQ() {
    return Mf.addFidInstrumentationHandler(({
      metric: A
    }) => {
      let B = A.entries[A.entries.length - 1];
      if (!B) {
        return;
      }
      let Q = _I(R7.browserPerformanceTimeOrigin);
      let Z = _I(B.startTime);
      if (Az.DEBUG_BUILD) {
        R7.logger.log("[Measurements] Adding FID");
      }
      CG.fid = {
        value: A.value,
        unit: "millisecond"
      };
      CG["mark.fid"] = {
        value: Q + Z,
        unit: "second"
      };
    });
  }
  function gLQ() {
    return Mf.addTtfbInstrumentationHandler(({
      metric: A
    }) => {
      if (!A.entries[A.entries.length - 1]) {
        return;
      }
      if (Az.DEBUG_BUILD) {
        R7.logger.log("[Measurements] Adding TTFB");
      }
      CG.ttfb = {
        value: A.value,
        unit: "millisecond"
      };
    });
  }
  var yp0 = {
    click: "click",
    pointerdown: "click",
    pointerup: "click",
    mousedown: "click",
    mouseup: "click",
    touchstart: "click",
    touchend: "click",
    mouseover: "hover",
    mouseout: "hover",
    mouseenter: "hover",
    mouseleave: "hover",
    pointerover: "hover",
    pointerout: "hover",
    pointerenter: "hover",
    pointerleave: "hover",
    dragstart: "drag",
    dragend: "drag",
    drag: "drag",
    dragenter: "drag",
    dragleave: "drag",
    dragover: "drag",
    drop: "drag",
    keydown: "press",
    keyup: "press",
    keypress: "press",
    input: "press"
  };
  function uLQ(A, B) {
    return Mf.addInpInstrumentationHandler(({
      metric: Q
    }) => {
      if (Q.value === undefined) {
        return;
      }
      let Z = Q.entries.find(N => N.duration === Q.value && yp0[N.name] !== undefined);
      let G = VR.getClient();
      if (!Z || !G) {
        return;
      }
      let Y = yp0[Z.name];
      let I = G.getOptions();
      let W = _I(R7.browserPerformanceTimeOrigin + Z.startTime);
      let J = _I(Q.value);
      let X = Z.interactionId !== undefined ? A[Z.interactionId] : undefined;
      if (X === undefined) {
        return;
      }
      let {
        routeName: F,
        parentContext: V,
        activeTransaction: K,
        user: H,
        replayId: z
      } = X;
      let D = H !== undefined ? H.email || H.id || H.ip_address : undefined;
      let C = K !== undefined ? K.getProfileId() : undefined;
      let w = new VR.Span({
        startTimestamp: W,
        endTimestamp: W + J,
        op: `ui.interaction.${Y}`,
        name: R7.htmlTreeAsString(Z.target),
        attributes: {
          release: I.release,
          environment: I.environment,
          transaction: F,
          ...(D !== undefined && D !== "" ? {
            user: D
          } : {}),
          ...(C !== undefined ? {
            profile_id: C
          } : {}),
          ...(z !== undefined ? {
            replay_id: z
          } : {})
        },
        exclusiveTime: Q.value,
        measurements: {
          inp: {
            value: Q.value,
            unit: "millisecond"
          }
        }
      });
      let L = nLQ(V, I, B);
      if (!L) {
        return;
      }
      if (Math.random() < L) {
        let N = w ? VR.createSpanEnvelope([w], G.getDsn()) : undefined;
        let T = G && G.getTransport();
        if (T && N) {
          T.send(N).then(null, M => {
            if (Az.DEBUG_BUILD) {
              R7.logger.error("Error while sending interaction:", M);
            }
          });
        }
        return;
      }
    });
  }
  function mLQ(A) {
    let B = el1();
    if (!B || !KR.WINDOW.performance.getEntries || !R7.browserPerformanceTimeOrigin) {
      return;
    }
    if (Az.DEBUG_BUILD) {
      R7.logger.log("[Tracing] Adding & adjusting spans using Performance API");
    }
    let Q = _I(R7.browserPerformanceTimeOrigin);
    let Z = B.getEntries();
    let {
      op: G,
      start_timestamp: Y
    } = VR.spanToJSON(A);
    Z.slice(jp0).forEach(I => {
      let W = _I(I.startTime);
      let J = _I(I.duration);
      if (A.op === "navigation" && Y && Q + W < Y) {
        return;
      }
      switch (I.entryType) {
        case "navigation":
          {
            dLQ(A, I, Q);
            break;
          }
        case "mark":
        case "paint":
        case "measure":
          {
            kp0(A, I, W, J, Q);
            let X = SLQ.getVisibilityWatcher();
            let F = I.startTime < X.firstHiddenTime;
            if (I.name === "first-paint" && F) {
              if (Az.DEBUG_BUILD) {
                R7.logger.log("[Measurements] Adding FP");
              }
              CG.fp = {
                value: I.startTime,
                unit: "millisecond"
              };
            }
            if (I.name === "first-contentful-paint" && F) {
              if (Az.DEBUG_BUILD) {
                R7.logger.log("[Measurements] Adding FCP");
              }
              CG.fcp = {
                value: I.startTime,
                unit: "millisecond"
              };
            }
            break;
          }
        case "resource":
          {
            _p0(A, I, I.name, W, J, Q);
            break;
          }
      }
    });
    jp0 = Math.max(Z.length - 1, 0);
    lLQ(A);
    if (G === "pageload") {
      iLQ(CG);
      ["fcp", "fp", "lcp"].forEach(W => {
        if (!CG[W] || !Y || Q >= Y) {
          return;
        }
        let J = CG[W].value;
        let X = Q + _I(J);
        let F = Math.abs((X - Y) * 1000);
        let V = F - J;
        if (Az.DEBUG_BUILD) {
          R7.logger.log(`[Measurements] Normalized ${W} from ${J} to ${F} (${V})`);
        }
        CG[W].value = F;
      });
      let I = CG["mark.fid"];
      if (I && CG.fid) {
        HR._startChild(A, {
          description: "first input delay",
          endTimestamp: I.value + _I(CG.fid.value),
          op: "ui.action",
          origin: "auto.ui.browser.metrics",
          startTimestamp: I.value
        });
        delete CG["mark.fid"];
      }
      if (!("fcp" in CG)) {
        delete CG.cls;
      }
      Object.keys(CG).forEach(W => {
        VR.setMeasurement(W, CG[W].value, CG[W].unit);
      });
      pLQ(A);
    }
    aq = undefined;
    KB1 = undefined;
    CG = {};
  }
  function kp0(A, B, Q, Z, G) {
    let Y = G + Q;
    let I = Y + Z;
    HR._startChild(A, {
      description: B.name,
      endTimestamp: I,
      op: B.entryType,
      origin: "auto.resource.browser.metrics",
      startTimestamp: Y
    });
    return Y;
  }
  function dLQ(A, B, Q) {
    ["unloadEvent", "redirect", "domContentLoadedEvent", "loadEvent", "connect"].forEach(Z => {
      _V1(A, B, Z, Q);
    });
    _V1(A, B, "secureConnection", Q, "TLS/SSL", "connectEnd");
    _V1(A, B, "fetch", Q, "cache", "domainLookupStart");
    _V1(A, B, "domainLookup", Q, "DNS");
    cLQ(A, B, Q);
  }
  function _V1(A, B, Q, Z, G, Y) {
    let I = Y ? B[Y] : B[`${Q}End`];
    let W = B[`${Q}Start`];
    if (!W || !I) {
      return;
    }
    HR._startChild(A, {
      op: "browser",
      origin: "auto.browser.browser.metrics",
      description: G || Q,
      startTimestamp: Z + _I(W),
      endTimestamp: Z + _I(I)
    });
  }
  function cLQ(A, B, Q) {
    if (B.responseEnd) {
      HR._startChild(A, {
        op: "browser",
        origin: "auto.browser.browser.metrics",
        description: "request",
        startTimestamp: Q + _I(B.requestStart),
        endTimestamp: Q + _I(B.responseEnd)
      });
      HR._startChild(A, {
        op: "browser",
        origin: "auto.browser.browser.metrics",
        description: "response",
        startTimestamp: Q + _I(B.responseStart),
        endTimestamp: Q + _I(B.responseEnd)
      });
    }
  }
  function _p0(A, B, Q, Z, G, Y) {
    if (B.initiatorType === "xmlhttprequest" || B.initiatorType === "fetch") {
      return;
    }
    let I = R7.parseUrl(Q);
    let W = {};
    tl1(W, B, "transferSize", "http.response_transfer_size");
    tl1(W, B, "encodedBodySize", "http.response_content_length");
    tl1(W, B, "decodedBodySize", "http.decoded_response_content_length");
    if ("renderBlockingStatus" in B) {
      W["resource.render_blocking_status"] = B.renderBlockingStatus;
    }
    if (I.protocol) {
      W["url.scheme"] = I.protocol.split(":").pop();
    }
    if (I.host) {
      W["server.address"] = I.host;
    }
    W["url.same_origin"] = Q.includes(KR.WINDOW.location.origin);
    let J = Y + Z;
    let X = J + G;
    HR._startChild(A, {
      description: Q.replace(KR.WINDOW.location.origin, ""),
      endTimestamp: X,
      op: B.initiatorType ? `resource.${B.initiatorType}` : "resource.other",
      origin: "auto.resource.browser.metrics",
      startTimestamp: J,
      data: W
    });
  }
  function lLQ(A) {
    let B = KR.WINDOW.navigator;
    if (!B) {
      return;
    }
    let Q = B.connection;
    if (Q) {
      if (Q.effectiveType) {
        A.setTag("effectiveConnectionType", Q.effectiveType);
      }
      if (Q.type) {
        A.setTag("connectionType", Q.type);
      }
      if (HR.isMeasurementValue(Q.rtt)) {
        CG["connection.rtt"] = {
          value: Q.rtt,
          unit: "millisecond"
        };
      }
    }
    if (HR.isMeasurementValue(B.deviceMemory)) {
      A.setTag("deviceMemory", `${B.deviceMemory} GB`);
    }
    if (HR.isMeasurementValue(B.hardwareConcurrency)) {
      A.setTag("hardwareConcurrency", String(B.hardwareConcurrency));
    }
  }
  function pLQ(A) {
    if (aq) {
      if (Az.DEBUG_BUILD) {
        R7.logger.log("[Measurements] Adding LCP Data");
      }
      if (aq.element) {
        A.setTag("lcp.element", R7.htmlTreeAsString(aq.element));
      }
      if (aq.id) {
        A.setTag("lcp.id", aq.id);
      }
      if (aq.url) {
        A.setTag("lcp.url", aq.url.trim().slice(0, 200));
      }
      A.setTag("lcp.size", aq.size);
    }
    if (KB1 && KB1.sources) {
      if (Az.DEBUG_BUILD) {
        R7.logger.log("[Measurements] Adding CLS Data");
      }
      KB1.sources.forEach((B, Q) => A.setTag(`cls.source.${Q + 1}`, R7.htmlTreeAsString(B.node)));
    }
  }
  function tl1(A, B, Q, Z) {
    let G = B[Q];
    if (G != null && G < yLQ) {
      A[Z] = G;
    }
  }
  function iLQ(A) {
    let B = jLQ.getNavigationEntry();
    if (!B) {
      return;
    }
    let {
      responseStart: Q,
      requestStart: Z
    } = B;
    if (Z <= Q) {
      if (Az.DEBUG_BUILD) {
        R7.logger.log("[Measurements] Adding TTFB Request Time");
      }
      A["ttfb.requestTime"] = {
        value: Q - Z,
        unit: "millisecond"
      };
    }
  }
  function nLQ(A, B, Q) {
    if (!VR.hasTracingEnabled(B)) {
      return false;
    }
    let Z;
    if (A !== undefined && typeof B.tracesSampler === "function") {
      Z = B.tracesSampler({
        transactionContext: A,
        name: A.name,
        parentSampled: A.parentSampled,
        attributes: {
          ...A.data,
          ...A.attributes
        },
        location: KR.WINDOW.location
      });
    } else if (A !== undefined && A.sampled !== undefined) {
      Z = A.sampled;
    } else if (typeof B.tracesSampleRate !== "undefined") {
      Z = B.tracesSampleRate;
    } else {
      Z = 1;
    }
    if (!VR.isValidSampleRate(Z)) {
      if (Az.DEBUG_BUILD) {
        R7.logger.warn("[Tracing] Discarding interaction span because of invalid sample rate.");
      }
      return false;
    }
    if (Z === true) {
      return Q;
    } else if (Z === false) {
      return 0;
    }
    return Z * Q;
  }
  xp0._addMeasureSpans = kp0;
  xp0._addResourceSpans = _p0;
  xp0.addPerformanceEntries = mLQ;
  xp0.startTrackingINP = vLQ;
  xp0.startTrackingInteractions = xLQ;
  xp0.startTrackingLongTasks = _LQ;
  xp0.startTrackingWebVitals = kLQ;
}