function i6A(A, B, Q, Z) {
  let G = B.slice();
  let I = Vs1(A, []);
  let W = undefined;
  let J = undefined;
  while (G.length > 0) {
    J = G.pop();
    W = zH1(I, G);
    if (W === undefined && Q !== undefined) {
      if (typeof J === "string") {
        Q = {
          [J]: Q
        };
      } else {
        Q = [Q];
      }
    } else {
      break;
    }
  }
  if (!W) {
    if (Q === undefined) {
      throw new Error("Can not delete in empty document");
    }
    return df(A, {
      offset: I ? I.offset : 0,
      length: I ? I.length : 0,
      content: JSON.stringify(Q)
    }, Z);
  } else if (W.type === "object" && typeof J === "string" && Array.isArray(W.children)) {
    let X = zH1(W, [J]);
    if (X !== undefined) {
      if (Q === undefined) {
        if (!X.parent) {
          throw new Error("Malformed AST");
        }
        let F = W.children.indexOf(X.parent);
        let V;
        let K = X.parent.offset + X.parent.length;
        if (F > 0) {
          let H = W.children[F - 1];
          V = H.offset + H.length;
        } else {
          V = W.offset + 1;
          if (W.children.length > 1) {
            K = W.children[1].offset;
          }
        }
        return df(A, {
          offset: V,
          length: K - V,
          content: ""
        }, Z);
      } else {
        return df(A, {
          offset: X.offset,
          length: X.length,
          content: JSON.stringify(Q)
        }, Z);
      }
    } else {
      if (Q === undefined) {
        return [];
      }
      let F = `${JSON.stringify(J)}: ${JSON.stringify(Q)}`;
      let V = Z.getInsertionIndex ? Z.getInsertionIndex(W.children.map(H => H.children[0].value)) : W.children.length;
      let K;
      if (V > 0) {
        let H = W.children[V - 1];
        K = {
          offset: H.offset + H.length,
          length: 0,
          content: "," + F
        };
      } else if (W.children.length === 0) {
        K = {
          offset: W.offset + 1,
          length: 0,
          content: F
        };
      } else {
        K = {
          offset: W.offset + 1,
          length: 0,
          content: F + ","
        };
      }
      return df(A, K, Z);
    }
  } else if (W.type === "array" && typeof J === "number" && Array.isArray(W.children)) {
    let X = J;
    if (X === -1) {
      let F = `${JSON.stringify(Q)}`;
      let V;
      if (W.children.length === 0) {
        V = {
          offset: W.offset + 1,
          length: 0,
          content: F
        };
      } else {
        let K = W.children[W.children.length - 1];
        V = {
          offset: K.offset + K.length,
          length: 0,
          content: "," + F
        };
      }
      return df(A, V, Z);
    } else if (Q === undefined && W.children.length >= 0) {
      let F = J;
      let V = W.children[F];
      let K;
      if (W.children.length === 1) {
        K = {
          offset: W.offset + 1,
          length: W.length - 2,
          content: ""
        };
      } else if (W.children.length - 1 === F) {
        let H = W.children[F - 1];
        let z = H.offset + H.length;
        let D = W.offset + W.length;
        K = {
          offset: z,
          length: D - 2 - z,
          content: ""
        };
      } else {
        K = {
          offset: V.offset,
          length: W.children[F + 1].offset - V.offset,
          content: ""
        };
      }
      return df(A, K, Z);
    } else if (Q !== undefined) {
      let F;
      let V = `${JSON.stringify(Q)}`;
      if (!Z.isArrayInsertion && W.children.length > J) {
        let K = W.children[J];
        F = {
          offset: K.offset,
          length: K.length,
          content: V
        };
      } else if (W.children.length === 0 || J === 0) {
        F = {
          offset: W.offset + 1,
          length: 0,
          content: W.children.length === 0 ? V : V + ","
        };
      } else {
        let K = J > W.children.length ? W.children.length : J;
        let H = W.children[K - 1];
        F = {
          offset: H.offset + H.length,
          length: 0,
          content: "," + V
        };
      }
      return df(A, F, Z);
    } else {
      throw new Error(`Can not ${Q === undefined ? "remove" : Z.isArrayInsertion ? "insert" : "modify"} Array index ${X} as length is not sufficient`);
    }
  } else {
    throw new Error(`Can not add ${typeof J !== "number" ? "index" : "property"} to parent of type ${W.type}`);
  }
}