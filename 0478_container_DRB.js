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