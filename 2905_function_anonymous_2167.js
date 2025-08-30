(CxB, UxB) => {
  (function () {
    var A;
    var B;
    var Q;
    var Z;
    var G = {}.hasOwnProperty;
    A = wY();
    Z = aM0();
    B = zI1();
    UxB.exports = Q = class Y extends Z {
      constructor(I, W) {
        super(W);
        this.stream = I;
      }
      endline(I, W, J) {
        if (I.isLastRootNode && W.state === B.CloseTag) {
          return "";
        } else {
          return super.endline(I, W, J);
        }
      }
      document(I, W) {
        var J;
        var X;
        var F;
        var V;
        var K;
        var H;
        var z;
        var D;
        var C;
        z = I.children;
        X = F = 0;
        K = z.length;
        for (; F < K; X = ++F) {
          J = z[X];
          J.isLastRootNode = X === I.children.length - 1;
        }
        W = this.filterOptions(W);
        D = I.children;
        C = [];
        V = 0;
        H = D.length;
        for (; V < H; V++) {
          J = D[V];
          C.push(this.writeChildNode(J, W, 0));
        }
        return C;
      }
      cdata(I, W, J) {
        return this.stream.write(super.cdata(I, W, J));
      }
      comment(I, W, J) {
        return this.stream.write(super.comment(I, W, J));
      }
      declaration(I, W, J) {
        return this.stream.write(super.declaration(I, W, J));
      }
      docType(I, W, J) {
        var X;
        var F;
        var V;
        var K;
        J ||= 0;
        this.openNode(I, W, J);
        W.state = B.OpenTag;
        this.stream.write(this.indent(I, W, J));
        this.stream.write("<!DOCTYPE " + I.root().name);
        if (I.pubID && I.sysID) {
          this.stream.write(" PUBLIC \"" + I.pubID + "\" \"" + I.sysID + "\"");
        } else if (I.sysID) {
          this.stream.write(" SYSTEM \"" + I.sysID + "\"");
        }
        if (I.children.length > 0) {
          this.stream.write(" [");
          this.stream.write(this.endline(I, W, J));
          W.state = B.InsideTag;
          K = I.children;
          F = 0;
          V = K.length;
          for (; F < V; F++) {
            X = K[F];
            this.writeChildNode(X, W, J + 1);
          }
          W.state = B.CloseTag;
          this.stream.write("]");
        }
        W.state = B.CloseTag;
        this.stream.write(W.spaceBeforeSlash + ">");
        this.stream.write(this.endline(I, W, J));
        W.state = B.None;
        return this.closeNode(I, W, J);
      }
      element(I, W, J) {
        var X;
        var F;
        var V;
        var K;
        var H;
        var z;
        var D;
        var C;
        var w;
        var L;
        var N;
        var T;
        var M;
        var P;
        var _;
        var b;
        J ||= 0;
        this.openNode(I, W, J);
        W.state = B.OpenTag;
        N = this.indent(I, W, J) + "<" + I.name;
        if (W.pretty && W.width > 0) {
          D = N.length;
          M = I.attribs;
          for (w in M) {
            if (!G.call(M, w)) {
              continue;
            }
            X = M[w];
            T = this.attribute(X, W, J);
            F = T.length;
            if (D + F > W.width) {
              b = this.indent(I, W, J + 1) + T;
              N += this.endline(I, W, J) + b;
              D = b.length;
            } else {
              b = " " + T;
              N += b;
              D += b.length;
            }
          }
        } else {
          P = I.attribs;
          for (w in P) {
            if (!G.call(P, w)) {
              continue;
            }
            X = P[w];
            N += this.attribute(X, W, J);
          }
        }
        this.stream.write(N);
        K = I.children.length;
        H = K === 0 ? null : I.children[0];
        if (K === 0 || I.children.every(function (j) {
          return (j.type === A.Text || j.type === A.Raw || j.type === A.CData) && j.value === "";
        })) {
          if (W.allowEmpty) {
            this.stream.write(">");
            W.state = B.CloseTag;
            this.stream.write("</" + I.name + ">");
          } else {
            W.state = B.CloseTag;
            this.stream.write(W.spaceBeforeSlash + "/>");
          }
        } else if (W.pretty && K === 1 && (H.type === A.Text || H.type === A.Raw || H.type === A.CData) && H.value != null) {
          this.stream.write(">");
          W.state = B.InsideTag;
          W.suppressPrettyCount++;
          L = true;
          this.writeChildNode(H, W, J + 1);
          W.suppressPrettyCount--;
          L = false;
          W.state = B.CloseTag;
          this.stream.write("</" + I.name + ">");
        } else {
          this.stream.write(">" + this.endline(I, W, J));
          W.state = B.InsideTag;
          _ = I.children;
          z = 0;
          C = _.length;
          for (; z < C; z++) {
            V = _[z];
            this.writeChildNode(V, W, J + 1);
          }
          W.state = B.CloseTag;
          this.stream.write(this.indent(I, W, J) + "</" + I.name + ">");
        }
        this.stream.write(this.endline(I, W, J));
        W.state = B.None;
        return this.closeNode(I, W, J);
      }
      processingInstruction(I, W, J) {
        return this.stream.write(super.processingInstruction(I, W, J));
      }
      raw(I, W, J) {
        return this.stream.write(super.raw(I, W, J));
      }
      text(I, W, J) {
        return this.stream.write(super.text(I, W, J));
      }
      dtdAttList(I, W, J) {
        return this.stream.write(super.dtdAttList(I, W, J));
      }
      dtdElement(I, W, J) {
        return this.stream.write(super.dtdElement(I, W, J));
      }
      dtdEntity(I, W, J) {
        return this.stream.write(super.dtdEntity(I, W, J));
      }
      dtdNotation(I, W, J) {
        return this.stream.write(super.dtdNotation(I, W, J));
      }
    };
  }).call(CxB);
}