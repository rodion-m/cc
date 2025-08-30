(ff8, hS2) => {
  var DQ = dL();
  var vS2 = {
    center: 0,
    centre: 0,
    north: 1,
    east: 2,
    south: 3,
    west: 4,
    northeast: 5,
    southeast: 6,
    southwest: 7,
    northwest: 8
  };
  var bS2 = {
    top: 1,
    right: 2,
    bottom: 3,
    left: 4,
    "right top": 5,
    "right bottom": 6,
    "left bottom": 7,
    "left top": 8
  };
  var xS2 = {
    background: "background",
    copy: "copy",
    repeat: "repeat",
    mirror: "mirror"
  };
  var fS2 = {
    entropy: 16,
    attention: 17
  };
  var MW0 = {
    nearest: "nearest",
    linear: "linear",
    cubic: "cubic",
    mitchell: "mitchell",
    lanczos2: "lanczos2",
    lanczos3: "lanczos3"
  };
  var nA6 = {
    contain: "contain",
    cover: "cover",
    fill: "fill",
    inside: "inside",
    outside: "outside"
  };
  var aA6 = {
    contain: "embed",
    cover: "crop",
    fill: "ignore_aspect",
    inside: "max",
    outside: "min"
  };
  function OW0(A) {
    return A.angle % 360 !== 0 || A.useExifOrientation === true || A.rotationAngle !== 0;
  }
  function pR1(A) {
    return A.width !== -1 || A.height !== -1;
  }
  function sA6(A, B, Q) {
    if (pR1(this.options)) {
      this.options.debuglog("ignoring previous resize options");
    }
    if (this.options.widthPost !== -1) {
      this.options.debuglog("operation order will be: extract, resize, extract");
    }
    if (DQ.defined(A)) {
      if (DQ.object(A) && !DQ.defined(Q)) {
        Q = A;
      } else if (DQ.integer(A) && A > 0) {
        this.options.width = A;
      } else {
        throw DQ.invalidParameterError("width", "positive integer", A);
      }
    } else {
      this.options.width = -1;
    }
    if (DQ.defined(B)) {
      if (DQ.integer(B) && B > 0) {
        this.options.height = B;
      } else {
        throw DQ.invalidParameterError("height", "positive integer", B);
      }
    } else {
      this.options.height = -1;
    }
    if (DQ.object(Q)) {
      if (DQ.defined(Q.width)) {
        if (DQ.integer(Q.width) && Q.width > 0) {
          this.options.width = Q.width;
        } else {
          throw DQ.invalidParameterError("width", "positive integer", Q.width);
        }
      }
      if (DQ.defined(Q.height)) {
        if (DQ.integer(Q.height) && Q.height > 0) {
          this.options.height = Q.height;
        } else {
          throw DQ.invalidParameterError("height", "positive integer", Q.height);
        }
      }
      if (DQ.defined(Q.fit)) {
        let Z = aA6[Q.fit];
        if (DQ.string(Z)) {
          this.options.canvas = Z;
        } else {
          throw DQ.invalidParameterError("fit", "valid fit", Q.fit);
        }
      }
      if (DQ.defined(Q.position)) {
        let Z = DQ.integer(Q.position) ? Q.position : fS2[Q.position] || bS2[Q.position] || vS2[Q.position];
        if (DQ.integer(Z) && (DQ.inRange(Z, 0, 8) || DQ.inRange(Z, 16, 17))) {
          this.options.position = Z;
        } else {
          throw DQ.invalidParameterError("position", "valid position/gravity/strategy", Q.position);
        }
      }
      this._setBackgroundColourOption("resizeBackground", Q.background);
      if (DQ.defined(Q.kernel)) {
        if (DQ.string(MW0[Q.kernel])) {
          this.options.kernel = MW0[Q.kernel];
        } else {
          throw DQ.invalidParameterError("kernel", "valid kernel name", Q.kernel);
        }
      }
      if (DQ.defined(Q.withoutEnlargement)) {
        this._setBooleanOption("withoutEnlargement", Q.withoutEnlargement);
      }
      if (DQ.defined(Q.withoutReduction)) {
        this._setBooleanOption("withoutReduction", Q.withoutReduction);
      }
      if (DQ.defined(Q.fastShrinkOnLoad)) {
        this._setBooleanOption("fastShrinkOnLoad", Q.fastShrinkOnLoad);
      }
    }
    if (OW0(this.options) && pR1(this.options)) {
      this.options.rotateBeforePreExtract = true;
    }
    return this;
  }
  function rA6(A) {
    if (DQ.integer(A) && A > 0) {
      this.options.extendTop = A;
      this.options.extendBottom = A;
      this.options.extendLeft = A;
      this.options.extendRight = A;
    } else if (DQ.object(A)) {
      if (DQ.defined(A.top)) {
        if (DQ.integer(A.top) && A.top >= 0) {
          this.options.extendTop = A.top;
        } else {
          throw DQ.invalidParameterError("top", "positive integer", A.top);
        }
      }
      if (DQ.defined(A.bottom)) {
        if (DQ.integer(A.bottom) && A.bottom >= 0) {
          this.options.extendBottom = A.bottom;
        } else {
          throw DQ.invalidParameterError("bottom", "positive integer", A.bottom);
        }
      }
      if (DQ.defined(A.left)) {
        if (DQ.integer(A.left) && A.left >= 0) {
          this.options.extendLeft = A.left;
        } else {
          throw DQ.invalidParameterError("left", "positive integer", A.left);
        }
      }
      if (DQ.defined(A.right)) {
        if (DQ.integer(A.right) && A.right >= 0) {
          this.options.extendRight = A.right;
        } else {
          throw DQ.invalidParameterError("right", "positive integer", A.right);
        }
      }
      this._setBackgroundColourOption("extendBackground", A.background);
      if (DQ.defined(A.extendWith)) {
        if (DQ.string(xS2[A.extendWith])) {
          this.options.extendWith = xS2[A.extendWith];
        } else {
          throw DQ.invalidParameterError("extendWith", "one of: background, copy, repeat, mirror", A.extendWith);
        }
      }
    } else {
      throw DQ.invalidParameterError("extend", "integer or object", A);
    }
    return this;
  }
  function oA6(A) {
    let B = pR1(this.options) || this.options.widthPre !== -1 ? "Post" : "Pre";
    if (this.options[`width${B}`] !== -1) {
      this.options.debuglog("ignoring previous extract options");
    }
    ["left", "top", "width", "height"].forEach(function (Q) {
      let Z = A[Q];
      if (DQ.integer(Z) && Z >= 0) {
        this.options[Q + (Q === "left" || Q === "top" ? "Offset" : "") + B] = Z;
      } else {
        throw DQ.invalidParameterError(Q, "integer", Z);
      }
    }, this);
    if (OW0(this.options) && !pR1(this.options)) {
      if (this.options.widthPre === -1 || this.options.widthPost === -1) {
        this.options.rotateBeforePreExtract = true;
      }
    }
    return this;
  }
  function tA6(A) {
    this.options.trimThreshold = 10;
    if (DQ.defined(A)) {
      if (DQ.object(A)) {
        if (DQ.defined(A.background)) {
          this._setBackgroundColourOption("trimBackground", A.background);
        }
        if (DQ.defined(A.threshold)) {
          if (DQ.number(A.threshold) && A.threshold >= 0) {
            this.options.trimThreshold = A.threshold;
          } else {
            throw DQ.invalidParameterError("threshold", "positive number", A.threshold);
          }
        }
        if (DQ.defined(A.lineArt)) {
          this._setBooleanOption("trimLineArt", A.lineArt);
        }
      } else {
        throw DQ.invalidParameterError("trim", "object", A);
      }
    }
    if (OW0(this.options)) {
      this.options.rotateBeforePreExtract = true;
    }
    return this;
  }
  hS2.exports = function (A) {
    Object.assign(A.prototype, {
      resize: sA6,
      extend: rA6,
      extract: oA6,
      trim: tA6
    });
    A.gravity = vS2;
    A.strategy = fS2;
    A.kernel = MW0;
    A.fit = nA6;
    A.position = bS2;
  };
}