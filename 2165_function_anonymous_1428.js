(hf8, uS2) => {
  var X7 = dL();
  var RW0 = {
    clear: "clear",
    source: "source",
    over: "over",
    in: "in",
    out: "out",
    atop: "atop",
    dest: "dest",
    "dest-over": "dest-over",
    "dest-in": "dest-in",
    "dest-out": "dest-out",
    "dest-atop": "dest-atop",
    xor: "xor",
    add: "add",
    saturate: "saturate",
    multiply: "multiply",
    screen: "screen",
    overlay: "overlay",
    darken: "darken",
    lighten: "lighten",
    "colour-dodge": "colour-dodge",
    "color-dodge": "colour-dodge",
    "colour-burn": "colour-burn",
    "color-burn": "colour-burn",
    "hard-light": "hard-light",
    "soft-light": "soft-light",
    difference: "difference",
    exclusion: "exclusion"
  };
  function eA6(A) {
    if (!Array.isArray(A)) {
      throw X7.invalidParameterError("images to composite", "array", A);
    }
    this.options.composite = A.map(B => {
      if (!X7.object(B)) {
        throw X7.invalidParameterError("image to composite", "object", B);
      }
      let Q = this._inputOptionsFromObject(B);
      let Z = {
        input: this._createInputDescriptor(B.input, Q, {
          allowStream: false
        }),
        blend: "over",
        tile: false,
        left: 0,
        top: 0,
        hasOffset: false,
        gravity: 0,
        premultiplied: false
      };
      if (X7.defined(B.blend)) {
        if (X7.string(RW0[B.blend])) {
          Z.blend = RW0[B.blend];
        } else {
          throw X7.invalidParameterError("blend", "valid blend name", B.blend);
        }
      }
      if (X7.defined(B.tile)) {
        if (X7.bool(B.tile)) {
          Z.tile = B.tile;
        } else {
          throw X7.invalidParameterError("tile", "boolean", B.tile);
        }
      }
      if (X7.defined(B.left)) {
        if (X7.integer(B.left)) {
          Z.left = B.left;
        } else {
          throw X7.invalidParameterError("left", "integer", B.left);
        }
      }
      if (X7.defined(B.top)) {
        if (X7.integer(B.top)) {
          Z.top = B.top;
        } else {
          throw X7.invalidParameterError("top", "integer", B.top);
        }
      }
      if (X7.defined(B.top) !== X7.defined(B.left)) {
        throw new Error("Expected both left and top to be set");
      } else {
        Z.hasOffset = X7.integer(B.top) && X7.integer(B.left);
      }
      if (X7.defined(B.gravity)) {
        if (X7.integer(B.gravity) && X7.inRange(B.gravity, 0, 8)) {
          Z.gravity = B.gravity;
        } else if (X7.string(B.gravity) && X7.integer(this.constructor.gravity[B.gravity])) {
          Z.gravity = this.constructor.gravity[B.gravity];
        } else {
          throw X7.invalidParameterError("gravity", "valid gravity", B.gravity);
        }
      }
      if (X7.defined(B.premultiplied)) {
        if (X7.bool(B.premultiplied)) {
          Z.premultiplied = B.premultiplied;
        } else {
          throw X7.invalidParameterError("premultiplied", "boolean", B.premultiplied);
        }
      }
      return Z;
    });
    return this;
  }
  uS2.exports = function (A) {
    A.prototype.composite = eA6;
    A.blend = RW0;
  };
}