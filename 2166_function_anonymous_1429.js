(gf8, cS2) => {
  var A26 = lR1();
  var i0 = dL();
  var dS2 = {
    integer: "integer",
    float: "float",
    approximate: "approximate"
  };
  function B26(A, B) {
    if (this.options.useExifOrientation || this.options.angle || this.options.rotationAngle) {
      this.options.debuglog("ignoring previous rotate options");
    }
    if (!i0.defined(A)) {
      this.options.useExifOrientation = true;
    } else if (i0.integer(A) && !(A % 90)) {
      this.options.angle = A;
    } else if (i0.number(A)) {
      this.options.rotationAngle = A;
      if (i0.object(B) && B.background) {
        let Q = A26(B.background);
        this.options.rotationBackground = [Q.red(), Q.green(), Q.blue(), Math.round(Q.alpha() * 255)];
      }
    } else {
      throw i0.invalidParameterError("angle", "numeric", A);
    }
    return this;
  }
  function Q26(A) {
    this.options.flip = i0.bool(A) ? A : true;
    return this;
  }
  function Z26(A) {
    this.options.flop = i0.bool(A) ? A : true;
    return this;
  }
  function G26(A, B) {
    let Q = [].concat(...A);
    if (Q.length === 4 && Q.every(i0.number)) {
      this.options.affineMatrix = Q;
    } else {
      throw i0.invalidParameterError("matrix", "1x4 or 2x2 array", A);
    }
    if (i0.defined(B)) {
      if (i0.object(B)) {
        this._setBackgroundColourOption("affineBackground", B.background);
        if (i0.defined(B.idx)) {
          if (i0.number(B.idx)) {
            this.options.affineIdx = B.idx;
          } else {
            throw i0.invalidParameterError("options.idx", "number", B.idx);
          }
        }
        if (i0.defined(B.idy)) {
          if (i0.number(B.idy)) {
            this.options.affineIdy = B.idy;
          } else {
            throw i0.invalidParameterError("options.idy", "number", B.idy);
          }
        }
        if (i0.defined(B.odx)) {
          if (i0.number(B.odx)) {
            this.options.affineOdx = B.odx;
          } else {
            throw i0.invalidParameterError("options.odx", "number", B.odx);
          }
        }
        if (i0.defined(B.ody)) {
          if (i0.number(B.ody)) {
            this.options.affineOdy = B.ody;
          } else {
            throw i0.invalidParameterError("options.ody", "number", B.ody);
          }
        }
        if (i0.defined(B.interpolator)) {
          if (i0.inArray(B.interpolator, Object.values(this.constructor.interpolators))) {
            this.options.affineInterpolator = B.interpolator;
          } else {
            throw i0.invalidParameterError("options.interpolator", "valid interpolator name", B.interpolator);
          }
        }
      } else {
        throw i0.invalidParameterError("options", "object", B);
      }
    }
    return this;
  }
  function Y26(A, B, Q) {
    if (!i0.defined(A)) {
      this.options.sharpenSigma = -1;
    } else if (i0.bool(A)) {
      this.options.sharpenSigma = A ? -1 : 0;
    } else if (i0.number(A) && i0.inRange(A, 0.01, 10000)) {
      this.options.sharpenSigma = A;
      if (i0.defined(B)) {
        if (i0.number(B) && i0.inRange(B, 0, 10000)) {
          this.options.sharpenM1 = B;
        } else {
          throw i0.invalidParameterError("flat", "number between 0 and 10000", B);
        }
      }
      if (i0.defined(Q)) {
        if (i0.number(Q) && i0.inRange(Q, 0, 10000)) {
          this.options.sharpenM2 = Q;
        } else {
          throw i0.invalidParameterError("jagged", "number between 0 and 10000", Q);
        }
      }
    } else if (i0.plainObject(A)) {
      if (i0.number(A.sigma) && i0.inRange(A.sigma, 0.000001, 10)) {
        this.options.sharpenSigma = A.sigma;
      } else {
        throw i0.invalidParameterError("options.sigma", "number between 0.000001 and 10", A.sigma);
      }
      if (i0.defined(A.m1)) {
        if (i0.number(A.m1) && i0.inRange(A.m1, 0, 1000000)) {
          this.options.sharpenM1 = A.m1;
        } else {
          throw i0.invalidParameterError("options.m1", "number between 0 and 1000000", A.m1);
        }
      }
      if (i0.defined(A.m2)) {
        if (i0.number(A.m2) && i0.inRange(A.m2, 0, 1000000)) {
          this.options.sharpenM2 = A.m2;
        } else {
          throw i0.invalidParameterError("options.m2", "number between 0 and 1000000", A.m2);
        }
      }
      if (i0.defined(A.x1)) {
        if (i0.number(A.x1) && i0.inRange(A.x1, 0, 1000000)) {
          this.options.sharpenX1 = A.x1;
        } else {
          throw i0.invalidParameterError("options.x1", "number between 0 and 1000000", A.x1);
        }
      }
      if (i0.defined(A.y2)) {
        if (i0.number(A.y2) && i0.inRange(A.y2, 0, 1000000)) {
          this.options.sharpenY2 = A.y2;
        } else {
          throw i0.invalidParameterError("options.y2", "number between 0 and 1000000", A.y2);
        }
      }
      if (i0.defined(A.y3)) {
        if (i0.number(A.y3) && i0.inRange(A.y3, 0, 1000000)) {
          this.options.sharpenY3 = A.y3;
        } else {
          throw i0.invalidParameterError("options.y3", "number between 0 and 1000000", A.y3);
        }
      }
    } else {
      throw i0.invalidParameterError("sigma", "number between 0.01 and 10000", A);
    }
    return this;
  }
  function I26(A) {
    if (!i0.defined(A)) {
      this.options.medianSize = 3;
    } else if (i0.integer(A) && i0.inRange(A, 1, 1000)) {
      this.options.medianSize = A;
    } else {
      throw i0.invalidParameterError("size", "integer between 1 and 1000", A);
    }
    return this;
  }
  function W26(A) {
    let B;
    if (i0.number(A)) {
      B = A;
    } else if (i0.plainObject(A)) {
      if (!i0.number(A.sigma)) {
        throw i0.invalidParameterError("options.sigma", "number between 0.3 and 1000", B);
      }
      B = A.sigma;
      if ("precision" in A) {
        if (i0.string(dS2[A.precision])) {
          this.options.precision = dS2[A.precision];
        } else {
          throw i0.invalidParameterError("precision", "one of: integer, float, approximate", A.precision);
        }
      }
      if ("minAmplitude" in A) {
        if (i0.number(A.minAmplitude) && i0.inRange(A.minAmplitude, 0.001, 1)) {
          this.options.minAmpl = A.minAmplitude;
        } else {
          throw i0.invalidParameterError("minAmplitude", "number between 0.001 and 1", A.minAmplitude);
        }
      }
    }
    if (!i0.defined(A)) {
      this.options.blurSigma = -1;
    } else if (i0.bool(A)) {
      this.options.blurSigma = A ? -1 : 0;
    } else if (i0.number(B) && i0.inRange(B, 0.3, 1000)) {
      this.options.blurSigma = B;
    } else {
      throw i0.invalidParameterError("sigma", "number between 0.3 and 1000", B);
    }
    return this;
  }
  function J26(A) {
    this.options.flatten = i0.bool(A) ? A : true;
    if (i0.object(A)) {
      this._setBackgroundColourOption("flattenBackground", A.background);
    }
    return this;
  }
  function X26() {
    this.options.unflatten = true;
    return this;
  }
  function F26(A, B) {
    if (!i0.defined(A)) {
      this.options.gamma = 2.2;
    } else if (i0.number(A) && i0.inRange(A, 1, 3)) {
      this.options.gamma = A;
    } else {
      throw i0.invalidParameterError("gamma", "number between 1.0 and 3.0", A);
    }
    if (!i0.defined(B)) {
      this.options.gammaOut = this.options.gamma;
    } else if (i0.number(B) && i0.inRange(B, 1, 3)) {
      this.options.gammaOut = B;
    } else {
      throw i0.invalidParameterError("gammaOut", "number between 1.0 and 3.0", B);
    }
    return this;
  }
  function V26(A) {
    this.options.negate = i0.bool(A) ? A : true;
    if (i0.plainObject(A) && "alpha" in A) {
      if (!i0.bool(A.alpha)) {
        throw i0.invalidParameterError("alpha", "should be boolean value", A.alpha);
      } else {
        this.options.negateAlpha = A.alpha;
      }
    }
    return this;
  }
  function K26(A) {
    if (i0.plainObject(A)) {
      if (i0.defined(A.lower)) {
        if (i0.number(A.lower) && i0.inRange(A.lower, 0, 99)) {
          this.options.normaliseLower = A.lower;
        } else {
          throw i0.invalidParameterError("lower", "number between 0 and 99", A.lower);
        }
      }
      if (i0.defined(A.upper)) {
        if (i0.number(A.upper) && i0.inRange(A.upper, 1, 100)) {
          this.options.normaliseUpper = A.upper;
        } else {
          throw i0.invalidParameterError("upper", "number between 1 and 100", A.upper);
        }
      }
    }
    if (this.options.normaliseLower >= this.options.normaliseUpper) {
      throw i0.invalidParameterError("range", "lower to be less than upper", `${this.options.normaliseLower} >= ${this.options.normaliseUpper}`);
    }
    this.options.normalise = true;
    return this;
  }
  function H26(A) {
    return this.normalise(A);
  }
  function z26(A) {
    if (i0.plainObject(A)) {
      if (i0.integer(A.width) && A.width > 0) {
        this.options.claheWidth = A.width;
      } else {
        throw i0.invalidParameterError("width", "integer greater than zero", A.width);
      }
      if (i0.integer(A.height) && A.height > 0) {
        this.options.claheHeight = A.height;
      } else {
        throw i0.invalidParameterError("height", "integer greater than zero", A.height);
      }
      if (i0.defined(A.maxSlope)) {
        if (i0.integer(A.maxSlope) && i0.inRange(A.maxSlope, 0, 100)) {
          this.options.claheMaxSlope = A.maxSlope;
        } else {
          throw i0.invalidParameterError("maxSlope", "integer between 0 and 100", A.maxSlope);
        }
      }
    } else {
      throw i0.invalidParameterError("options", "plain object", A);
    }
    return this;
  }
  function D26(A) {
    if (!i0.object(A) || !Array.isArray(A.kernel) || !i0.integer(A.width) || !i0.integer(A.height) || !i0.inRange(A.width, 3, 1001) || !i0.inRange(A.height, 3, 1001) || A.height * A.width !== A.kernel.length) {
      throw new Error("Invalid convolution kernel");
    }
    if (!i0.integer(A.scale)) {
      A.scale = A.kernel.reduce(function (B, Q) {
        return B + Q;
      }, 0);
    }
    if (A.scale < 1) {
      A.scale = 1;
    }
    if (!i0.integer(A.offset)) {
      A.offset = 0;
    }
    this.options.convKernel = A;
    return this;
  }
  function C26(A, B) {
    if (!i0.defined(A)) {
      this.options.threshold = 128;
    } else if (i0.bool(A)) {
      this.options.threshold = A ? 128 : 0;
    } else if (i0.integer(A) && i0.inRange(A, 0, 255)) {
      this.options.threshold = A;
    } else {
      throw i0.invalidParameterError("threshold", "integer between 0 and 255", A);
    }
    if (!i0.object(B) || B.greyscale === true || B.grayscale === true) {
      this.options.thresholdGrayscale = true;
    } else {
      this.options.thresholdGrayscale = false;
    }
    return this;
  }
  function U26(A, B, Q) {
    this.options.boolean = this._createInputDescriptor(A, Q);
    if (i0.string(B) && i0.inArray(B, ["and", "or", "eor"])) {
      this.options.booleanOp = B;
    } else {
      throw i0.invalidParameterError("operator", "one of: and, or, eor", B);
    }
    return this;
  }
  function E26(A, B) {
    if (!i0.defined(A) && i0.number(B)) {
      A = 1;
    } else if (i0.number(A) && !i0.defined(B)) {
      B = 0;
    }
    if (!i0.defined(A)) {
      this.options.linearA = [];
    } else if (i0.number(A)) {
      this.options.linearA = [A];
    } else if (Array.isArray(A) && A.length && A.every(i0.number)) {
      this.options.linearA = A;
    } else {
      throw i0.invalidParameterError("a", "number or array of numbers", A);
    }
    if (!i0.defined(B)) {
      this.options.linearB = [];
    } else if (i0.number(B)) {
      this.options.linearB = [B];
    } else if (Array.isArray(B) && B.length && B.every(i0.number)) {
      this.options.linearB = B;
    } else {
      throw i0.invalidParameterError("b", "number or array of numbers", B);
    }
    if (this.options.linearA.length !== this.options.linearB.length) {
      throw new Error("Expected a and b to be arrays of the same length");
    }
    return this;
  }
  function $26(A) {
    if (!Array.isArray(A)) {
      throw i0.invalidParameterError("inputMatrix", "array", A);
    }
    if (A.length !== 3 && A.length !== 4) {
      throw i0.invalidParameterError("inputMatrix", "3x3 or 4x4 array", A.length);
    }
    let B = A.flat().map(Number);
    if (B.length !== 9 && B.length !== 16) {
      throw i0.invalidParameterError("inputMatrix", "cardinality of 9 or 16", B.length);
    }
    this.options.recombMatrix = B;
    return this;
  }
  function w26(A) {
    if (!i0.plainObject(A)) {
      throw i0.invalidParameterError("options", "plain object", A);
    }
    if ("brightness" in A) {
      if (i0.number(A.brightness) && A.brightness >= 0) {
        this.options.brightness = A.brightness;
      } else {
        throw i0.invalidParameterError("brightness", "number above zero", A.brightness);
      }
    }
    if ("saturation" in A) {
      if (i0.number(A.saturation) && A.saturation >= 0) {
        this.options.saturation = A.saturation;
      } else {
        throw i0.invalidParameterError("saturation", "number above zero", A.saturation);
      }
    }
    if ("hue" in A) {
      if (i0.integer(A.hue)) {
        this.options.hue = A.hue % 360;
      } else {
        throw i0.invalidParameterError("hue", "number", A.hue);
      }
    }
    if ("lightness" in A) {
      if (i0.number(A.lightness)) {
        this.options.lightness = A.lightness;
      } else {
        throw i0.invalidParameterError("lightness", "number", A.lightness);
      }
    }
    return this;
  }
  cS2.exports = function (A) {
    Object.assign(A.prototype, {
      rotate: B26,
      flip: Q26,
      flop: Z26,
      affine: G26,
      sharpen: Y26,
      median: I26,
      blur: W26,
      flatten: J26,
      unflatten: X26,
      gamma: F26,
      negate: V26,
      normalise: K26,
      normalize: H26,
      clahe: z26,
      convolve: D26,
      threshold: C26,
      boolean: U26,
      linear: E26,
      recomb: $26,
      modulate: w26
    });
  };
}