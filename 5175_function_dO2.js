A => {
  function B(G, Y, I) {
    let W = G[Y];
    G[Y] = function (...J) {
      return I.call(this, W, ...J);
    };
  }
  for (let G of ["setPosition", "setMargin", "setFlexBasis", "setWidth", "setHeight", "setMinWidth", "setMinHeight", "setMaxWidth", "setMaxHeight", "setPadding"]) {
    let Y = {
      [p2.UNIT_POINT]: A.Node.prototype[G],
      [p2.UNIT_PERCENT]: A.Node.prototype[`${G}Percent`],
      [p2.UNIT_AUTO]: A.Node.prototype[`${G}Auto`]
    };
    B(A.Node.prototype, G, function (I, ...W) {
      let J;
      let X;
      let F = W.pop();
      if (F === "auto") {
        J = p2.UNIT_AUTO;
        X = undefined;
      } else if (typeof F == "object") {
        J = F.unit;
        X = F.valueOf();
      } else {
        J = typeof F == "string" && F.endsWith("%") ? p2.UNIT_PERCENT : p2.UNIT_POINT;
        X = parseFloat(F);
        if (!Number.isNaN(F) && Number.isNaN(X)) {
          throw Error(`Invalid value ${F} for ${G}`);
        }
      }
      if (!Y[J]) {
        throw Error(`Failed to execute "${G}": Unsupported unit '${F}'`);
      }
      if (X !== undefined) {
        return Y[J].call(this, ...W, X);
      } else {
        return Y[J].call(this, ...W);
      }
    });
  }
  function Q(G) {
    return A.MeasureCallback.implement({
      measure: (...Y) => {
        let {
          width: I,
          height: W
        } = G(...Y);
        return {
          width: I ?? NaN,
          height: W ?? NaN
        };
      }
    });
  }
  function Z(G) {
    return A.DirtiedCallback.implement({
      dirtied: G
    });
  }
  B(A.Node.prototype, "setMeasureFunc", function (G, Y) {
    if (Y) {
      return G.call(this, Q(Y));
    } else {
      return this.unsetMeasureFunc();
    }
  });
  B(A.Node.prototype, "setDirtiedFunc", function (G, Y) {
    G.call(this, Z(Y));
  });
  B(A.Config.prototype, "free", function () {
    A.Config.destroy(this);
  });
  B(A.Node, "create", (G, Y) => Y ? A.Node.createWithConfig(Y) : A.Node.createDefault());
  B(A.Node.prototype, "free", function () {
    A.Node.destroy(this);
  });
  B(A.Node.prototype, "freeRecursive", function () {
    for (let G = 0, Y = this.getChildCount(); G < Y; ++G) {
      this.getChild(0).freeRecursive();
    }
    this.free();
  });
  B(A.Node.prototype, "calculateLayout", function (G, Y = NaN, I = NaN, W = p2.DIRECTION_LTR) {
    return G.call(this, Y, I, W);
  });
  return {
    Config: A.Config,
    Node: A.Node,
    ...p2
  };
}