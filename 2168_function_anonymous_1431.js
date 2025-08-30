(mf8, aS2) => {
  var pL = dL();
  var j26 = {
    and: "and",
    or: "or",
    eor: "eor"
  };
  function y26() {
    this.options.removeAlpha = true;
    return this;
  }
  function k26(A) {
    if (pL.defined(A)) {
      if (pL.number(A) && pL.inRange(A, 0, 1)) {
        this.options.ensureAlpha = A;
      } else {
        throw pL.invalidParameterError("alpha", "number between 0 and 1", A);
      }
    } else {
      this.options.ensureAlpha = 1;
    }
    return this;
  }
  function _26(A) {
    let B = {
      red: 0,
      green: 1,
      blue: 2,
      alpha: 3
    };
    if (Object.keys(B).includes(A)) {
      A = B[A];
    }
    if (pL.integer(A) && pL.inRange(A, 0, 4)) {
      this.options.extractChannel = A;
    } else {
      throw pL.invalidParameterError("channel", "integer or one of: red, green, blue, alpha", A);
    }
    return this;
  }
  function x26(A, B) {
    if (Array.isArray(A)) {
      A.forEach(function (Q) {
        this.options.joinChannelIn.push(this._createInputDescriptor(Q, B));
      }, this);
    } else {
      this.options.joinChannelIn.push(this._createInputDescriptor(A, B));
    }
    return this;
  }
  function v26(A) {
    if (pL.string(A) && pL.inArray(A, ["and", "or", "eor"])) {
      this.options.bandBoolOp = A;
    } else {
      throw pL.invalidParameterError("boolOp", "one of: and, or, eor", A);
    }
    return this;
  }
  aS2.exports = function (A) {
    Object.assign(A.prototype, {
      removeAlpha: y26,
      ensureAlpha: k26,
      extractChannel: _26,
      joinChannel: x26,
      bandbool: v26
    });
    A.bool = j26;
  };
}