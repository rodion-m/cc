(uf8, iS2) => {
  var q26 = lR1();
  var IP = dL();
  var pS2 = {
    multiband: "multiband",
    "b-w": "b-w",
    bw: "b-w",
    cmyk: "cmyk",
    srgb: "srgb"
  };
  function N26(A) {
    this._setBackgroundColourOption("tint", A);
    return this;
  }
  function L26(A) {
    this.options.greyscale = IP.bool(A) ? A : true;
    return this;
  }
  function M26(A) {
    return this.greyscale(A);
  }
  function O26(A) {
    if (!IP.string(A)) {
      throw IP.invalidParameterError("colourspace", "string", A);
    }
    this.options.colourspacePipeline = A;
    return this;
  }
  function R26(A) {
    return this.pipelineColourspace(A);
  }
  function T26(A) {
    if (!IP.string(A)) {
      throw IP.invalidParameterError("colourspace", "string", A);
    }
    this.options.colourspace = A;
    return this;
  }
  function P26(A) {
    return this.toColourspace(A);
  }
  function S26(A, B) {
    if (IP.defined(B)) {
      if (IP.object(B) || IP.string(B)) {
        let Q = q26(B);
        this.options[A] = [Q.red(), Q.green(), Q.blue(), Math.round(Q.alpha() * 255)];
      } else {
        throw IP.invalidParameterError("background", "object or string", B);
      }
    }
  }
  iS2.exports = function (A) {
    Object.assign(A.prototype, {
      tint: N26,
      greyscale: L26,
      grayscale: M26,
      pipelineColourspace: O26,
      pipelineColorspace: R26,
      toColourspace: T26,
      toColorspace: P26,
      _setBackgroundColourOption: S26
    });
    A.colourspace = pS2;
    A.colorspace = pS2;
  };
}