CRB => {
  Object.defineProperty(CRB, "__esModule", {
    value: true
  });
  CRB.PrometheusSerializer = undefined;
  var tW5 = F9();
  var Ad = nx();
  var HRB = g7();
  function Ab1(A) {
    return A.replace(/\\/g, "\\\\").replace(/\n/g, "\\n");
  }
  function zRB(A = "") {
    if (typeof A !== "string") {
      A = JSON.stringify(A);
    }
    return Ab1(A).replace(/"/g, "\\\"");
  }
  var eW5 = /[^a-z0-9_]/gi;
  var AJ5 = /_{2,}/g;
  function UN0(A) {
    return A.replace(eW5, "_").replace(AJ5, "_");
  }
  function CN0(A, B) {
    if (!A.endsWith("_total") && B.dataPointType === Ad.DataPointType.SUM && B.isMonotonic) {
      A = A + "_total";
    }
    return A;
  }
  function BJ5(A) {
    if (A === Infinity) {
      return "+Inf";
    } else if (A === -Infinity) {
      return "-Inf";
    } else {
      return `${A}`;
    }
  }
  function QJ5(A) {
    switch (A.dataPointType) {
      case Ad.DataPointType.SUM:
        if (A.isMonotonic) {
          return "counter";
        }
        return "gauge";
      case Ad.DataPointType.GAUGE:
        return "gauge";
      case Ad.DataPointType.HISTOGRAM:
        return "histogram";
      default:
        return "untyped";
    }
  }
  function ev1(A, B, Q, Z, G) {
    let Y = false;
    let I = "";
    for (let [W, J] of Object.entries(B)) {
      let X = UN0(W);
      Y = true;
      I += `${I.length > 0 ? "," : ""}${X}="${zRB(J)}"`;
    }
    if (G) {
      for (let [W, J] of Object.entries(G)) {
        let X = UN0(W);
        Y = true;
        I += `${I.length > 0 ? "," : ""}${X}="${zRB(J)}"`;
      }
    }
    if (Y) {
      A += `{${I}}`;
    }
    return `${A} ${BJ5(Q)}${Z !== undefined ? " " + String(Z) : ""}
`;
  }
  var ZJ5 = "# no registered metrics";
  class DRB {
    _prefix;
    _appendTimestamp;
    _additionalAttributes;
    _withResourceConstantLabels;
    constructor(A, B = false, Q) {
      if (A) {
        this._prefix = A + "_";
      }
      this._appendTimestamp = B;
      this._withResourceConstantLabels = Q;
    }
    serialize(A) {
      let B = "";
      this._additionalAttributes = this._filterResourceConstantLabels(A.resource.attributes, this._withResourceConstantLabels);
      for (let Q of A.scopeMetrics) {
        B += this._serializeScopeMetrics(Q);
      }
      if (B === "") {
        B += ZJ5;
      }
      return this._serializeResource(A.resource) + B;
    }
    _filterResourceConstantLabels(A, B) {
      if (B) {
        let Q = {};
        for (let [Z, G] of Object.entries(A)) {
          if (Z.match(B)) {
            Q[Z] = G;
          }
        }
        return Q;
      }
      return;
    }
    _serializeScopeMetrics(A) {
      let B = "";
      for (let Q of A.metrics) {
        B += `${this._serializeMetricData(Q)}
`;
      }
      return B;
    }
    _serializeMetricData(A) {
      let B = UN0(Ab1(A.descriptor.name));
      if (this._prefix) {
        B = `${this._prefix}${B}`;
      }
      let Q = A.dataPointType;
      B = CN0(B, A);
      let Z = `# HELP ${B} ${Ab1(A.descriptor.description || "description missing")}`;
      let G = A.descriptor.unit ? `
# UNIT ${B} ${Ab1(A.descriptor.unit)}` : "";
      let Y = `# TYPE ${B} ${QJ5(A)}`;
      let I = "";
      switch (Q) {
        case Ad.DataPointType.SUM:
        case Ad.DataPointType.GAUGE:
          {
            I = A.dataPoints.map(W => this._serializeSingularDataPoint(B, A, W)).join("");
            break;
          }
        case Ad.DataPointType.HISTOGRAM:
          {
            I = A.dataPoints.map(W => this._serializeHistogramDataPoint(B, A, W)).join("");
            break;
          }
        default:
          tW5.diag.error(`Unrecognizable DataPointType: ${Q} for metric "${B}"`);
      }
      return `${Z}${G}
${Y}
${I}`.trim();
    }
    _serializeSingularDataPoint(A, B, Q) {
      let Z = "";
      A = CN0(A, B);
      let {
        value: G,
        attributes: Y
      } = Q;
      let I = HRB.hrTimeToMilliseconds(Q.endTime);
      Z += ev1(A, Y, G, this._appendTimestamp ? I : undefined, this._additionalAttributes);
      return Z;
    }
    _serializeHistogramDataPoint(A, B, Q) {
      let Z = "";
      A = CN0(A, B);
      let {
        attributes: G,
        value: Y
      } = Q;
      let I = HRB.hrTimeToMilliseconds(Q.endTime);
      for (let F of ["count", "sum"]) {
        let V = Y[F];
        if (V != null) {
          Z += ev1(A + "_" + F, G, V, this._appendTimestamp ? I : undefined, this._additionalAttributes);
        }
      }
      let W = 0;
      let J = Y.buckets.counts.entries();
      let X = false;
      for (let [F, V] of J) {
        W += V;
        let K = Y.buckets.boundaries[F];
        if (K === undefined && X) {
          break;
        }
        if (K === Infinity) {
          X = true;
        }
        Z += ev1(A + "_bucket", G, W, this._appendTimestamp ? I : undefined, Object.assign({}, this._additionalAttributes ?? {}, {
          le: K === undefined || K === Infinity ? "+Inf" : String(K)
        }));
      }
      return Z;
    }
    _serializeResource(A) {
      return `# HELP target_info Target metadata
# TYPE target_info gauge
${ev1("target_info", A.attributes, 1).trim()}
`;
    }
  }
  CRB.PrometheusSerializer = DRB;
}