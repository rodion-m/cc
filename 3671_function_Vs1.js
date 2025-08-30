function Vs1(A, B = [], Q = ZQ1.DEFAULT) {
  let Z = {
    type: "array",
    offset: -1,
    length: -1,
    children: [],
    parent: undefined
  };
  function G(J) {
    if (Z.type === "property") {
      Z.length = J - Z.offset;
      Z = Z.parent;
    }
  }
  function Y(J) {
    Z.children.push(J);
    return J;
  }
  Ks1(A, {
    onObjectBegin: J => {
      Z = Y({
        type: "object",
        offset: J,
        length: -1,
        parent: Z,
        children: []
      });
    },
    onObjectProperty: (J, X, F) => {
      Z = Y({
        type: "property",
        offset: X,
        length: -1,
        parent: Z,
        children: []
      });
      Z.children.push({
        type: "string",
        value: J,
        offset: X,
        length: F,
        parent: Z
      });
    },
    onObjectEnd: (J, X) => {
      G(J + X);
      Z.length = J + X - Z.offset;
      Z = Z.parent;
      G(J + X);
    },
    onArrayBegin: (J, X) => {
      Z = Y({
        type: "array",
        offset: J,
        length: -1,
        parent: Z,
        children: []
      });
    },
    onArrayEnd: (J, X) => {
      Z.length = J + X - Z.offset;
      Z = Z.parent;
      G(J + X);
    },
    onLiteralValue: (J, X, F) => {
      Y({
        type: _29(J),
        offset: X,
        length: F,
        parent: Z,
        value: J
      });
      G(X + F);
    },
    onSeparator: (J, X, F) => {
      if (Z.type === "property") {
        if (J === ":") {
          Z.colonOffset = X;
        } else if (J === ",") {
          G(X);
        }
      }
    },
    onError: (J, X, F) => {
      B.push({
        error: J,
        offset: X,
        length: F
      });
    }
  }, Q);
  let W = Z.children[0];
  if (W) {
    delete W.parent;
  }
  return W;
}