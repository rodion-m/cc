(BxB, QxB) => {
  (function () {
    var A;
    var B;
    var Q;
    var Z;
    var G;
    var Y;
    var I;
    var W;
    var J;
    var X;
    var F;
    var V;
    var K;
    var H;
    var z;
    var D;
    var C;
    var w;
    var L = {}.hasOwnProperty;
    var N = [].splice;
    ({
      isObject: w,
      isFunction: C,
      isEmpty: D,
      getValue: z
    } = QO());
    W = null;
    Q = null;
    Z = null;
    G = null;
    Y = null;
    K = null;
    H = null;
    V = null;
    I = null;
    B = null;
    F = null;
    J = null;
    A = null;
    QxB.exports = X = function () {
      class T {
        constructor(M) {
          this.parent = M;
          if (this.parent) {
            this.options = this.parent.options;
            this.stringify = this.parent.stringify;
          }
          this.value = null;
          this.children = [];
          this.baseURI = null;
          if (!W) {
            W = Mf1();
            Q = Of1();
            Z = Rf1();
            G = Tf1();
            Y = kf1();
            K = _f1();
            H = xf1();
            V = vf1();
            I = iM0();
            B = wY();
            F = o_B();
            J = Lf1();
            A = AxB();
          }
        }
        setParent(M) {
          var P;
          var _;
          var b;
          var j;
          var l;
          this.parent = M;
          if (M) {
            this.options = M.options;
            this.stringify = M.stringify;
          }
          j = this.children;
          l = [];
          _ = 0;
          b = j.length;
          for (; _ < b; _++) {
            P = j[_];
            l.push(P.setParent(this));
          }
          return l;
        }
        element(M, P, _) {
          var b;
          var j;
          var l;
          var u;
          var o;
          var m;
          var S;
          var a;
          var W1;
          m = null;
          if (P === null && _ == null) {
            [P, _] = [{}, null];
          }
          if (P == null) {
            P = {};
          }
          P = z(P);
          if (!w(P)) {
            [_, P] = [P, _];
          }
          if (M != null) {
            M = z(M);
          }
          if (Array.isArray(M)) {
            l = 0;
            S = M.length;
            for (; l < S; l++) {
              j = M[l];
              m = this.element(j);
            }
          } else if (C(M)) {
            m = this.element(M.apply());
          } else if (w(M)) {
            for (o in M) {
              if (!L.call(M, o)) {
                continue;
              }
              W1 = M[o];
              if (C(W1)) {
                W1 = W1.apply();
              }
              if (!this.options.ignoreDecorators && this.stringify.convertAttKey && o.indexOf(this.stringify.convertAttKey) === 0) {
                m = this.attribute(o.substr(this.stringify.convertAttKey.length), W1);
              } else if (!this.options.separateArrayItems && Array.isArray(W1) && D(W1)) {
                m = this.dummy();
              } else if (w(W1) && D(W1)) {
                m = this.element(o);
              } else if (!this.options.keepNullNodes && W1 == null) {
                m = this.dummy();
              } else if (!this.options.separateArrayItems && Array.isArray(W1)) {
                u = 0;
                a = W1.length;
                for (; u < a; u++) {
                  j = W1[u];
                  b = {};
                  b[o] = j;
                  m = this.element(b);
                }
              } else if (w(W1)) {
                if (!this.options.ignoreDecorators && this.stringify.convertTextKey && o.indexOf(this.stringify.convertTextKey) === 0) {
                  m = this.element(W1);
                } else {
                  m = this.element(o);
                  m.element(W1);
                }
              } else {
                m = this.element(o, W1);
              }
            }
          } else if (!this.options.keepNullNodes && _ === null) {
            m = this.dummy();
          } else if (!this.options.ignoreDecorators && this.stringify.convertTextKey && M.indexOf(this.stringify.convertTextKey) === 0) {
            m = this.text(_);
          } else if (!this.options.ignoreDecorators && this.stringify.convertCDataKey && M.indexOf(this.stringify.convertCDataKey) === 0) {
            m = this.cdata(_);
          } else if (!this.options.ignoreDecorators && this.stringify.convertCommentKey && M.indexOf(this.stringify.convertCommentKey) === 0) {
            m = this.comment(_);
          } else if (!this.options.ignoreDecorators && this.stringify.convertRawKey && M.indexOf(this.stringify.convertRawKey) === 0) {
            m = this.raw(_);
          } else if (!this.options.ignoreDecorators && this.stringify.convertPIKey && M.indexOf(this.stringify.convertPIKey) === 0) {
            m = this.instruction(M.substr(this.stringify.convertPIKey.length), _);
          } else {
            m = this.node(M, P, _);
          }
          if (m == null) {
            throw new Error("Could not create any elements with: " + M + ". " + this.debugInfo());
          }
          return m;
        }
        insertBefore(M, P, _) {
          var b;
          var j;
          var l;
          var u;
          var o;
          if (M != null ? M.type : undefined) {
            l = M;
            u = P;
            l.setParent(this);
            if (u) {
              j = children.indexOf(u);
              o = children.splice(j);
              children.push(l);
              Array.prototype.push.apply(children, o);
            } else {
              children.push(l);
            }
            return l;
          } else {
            if (this.isRoot) {
              throw new Error("Cannot insert elements at root level. " + this.debugInfo(M));
            }
            j = this.parent.children.indexOf(this);
            o = this.parent.children.splice(j);
            b = this.parent.element(M, P, _);
            Array.prototype.push.apply(this.parent.children, o);
            return b;
          }
        }
        insertAfter(M, P, _) {
          var b;
          var j;
          var l;
          if (this.isRoot) {
            throw new Error("Cannot insert elements at root level. " + this.debugInfo(M));
          }
          j = this.parent.children.indexOf(this);
          l = this.parent.children.splice(j + 1);
          b = this.parent.element(M, P, _);
          Array.prototype.push.apply(this.parent.children, l);
          return b;
        }
        remove() {
          var M;
          var P;
          if (this.isRoot) {
            throw new Error("Cannot remove the root element. " + this.debugInfo());
          }
          M = this.parent.children.indexOf(this);
          N.apply(this.parent.children, [M, M - M + 1].concat(P = []));
          return this.parent;
        }
        node(M, P, _) {
          var b;
          if (M != null) {
            M = z(M);
          }
          P ||= {};
          P = z(P);
          if (!w(P)) {
            [_, P] = [P, _];
          }
          b = new W(this, M, P);
          if (_ != null) {
            b.text(_);
          }
          this.children.push(b);
          return b;
        }
        text(M) {
          var P;
          if (w(M)) {
            this.element(M);
          }
          P = new H(this, M);
          this.children.push(P);
          return this;
        }
        cdata(M) {
          var P = new Q(this, M);
          this.children.push(P);
          return this;
        }
        comment(M) {
          var P = new Z(this, M);
          this.children.push(P);
          return this;
        }
        commentBefore(M) {
          var P;
          var _;
          var b;
          _ = this.parent.children.indexOf(this);
          b = this.parent.children.splice(_);
          P = this.parent.comment(M);
          Array.prototype.push.apply(this.parent.children, b);
          return this;
        }
        commentAfter(M) {
          var P;
          var _;
          var b;
          _ = this.parent.children.indexOf(this);
          b = this.parent.children.splice(_ + 1);
          P = this.parent.comment(M);
          Array.prototype.push.apply(this.parent.children, b);
          return this;
        }
        raw(M) {
          var P = new K(this, M);
          this.children.push(P);
          return this;
        }
        dummy() {
          var M = new I(this);
          return M;
        }
        instruction(M, P) {
          var _;
          var b;
          var j;
          var l;
          var u;
          if (M != null) {
            M = z(M);
          }
          if (P != null) {
            P = z(P);
          }
          if (Array.isArray(M)) {
            l = 0;
            u = M.length;
            for (; l < u; l++) {
              _ = M[l];
              this.instruction(_);
            }
          } else if (w(M)) {
            for (_ in M) {
              if (!L.call(M, _)) {
                continue;
              }
              b = M[_];
              this.instruction(_, b);
            }
          } else {
            if (C(P)) {
              P = P.apply();
            }
            j = new V(this, M, P);
            this.children.push(j);
          }
          return this;
        }
        instructionBefore(M, P) {
          var _;
          var b;
          var j;
          b = this.parent.children.indexOf(this);
          j = this.parent.children.splice(b);
          _ = this.parent.instruction(M, P);
          Array.prototype.push.apply(this.parent.children, j);
          return this;
        }
        instructionAfter(M, P) {
          var _;
          var b;
          var j;
          b = this.parent.children.indexOf(this);
          j = this.parent.children.splice(b + 1);
          _ = this.parent.instruction(M, P);
          Array.prototype.push.apply(this.parent.children, j);
          return this;
        }
        declaration(M, P, _) {
          var b;
          var j;
          b = this.document();
          j = new G(b, M, P, _);
          if (b.children.length === 0) {
            b.children.unshift(j);
          } else if (b.children[0].type === B.Declaration) {
            b.children[0] = j;
          } else {
            b.children.unshift(j);
          }
          return b.root() || b;
        }
        dtd(M, P) {
          var _;
          var b;
          var j;
          var l;
          var u;
          var o;
          var m;
          var S;
          var a;
          var W1;
          b = this.document();
          j = new Y(b, M, P);
          a = b.children;
          l = u = 0;
          m = a.length;
          for (; u < m; l = ++u) {
            _ = a[l];
            if (_.type === B.DocType) {
              b.children[l] = j;
              return j;
            }
          }
          W1 = b.children;
          l = o = 0;
          S = W1.length;
          for (; o < S; l = ++o) {
            _ = W1[l];
            if (_.isRoot) {
              b.children.splice(l, 0, j);
              return j;
            }
          }
          b.children.push(j);
          return j;
        }
        up() {
          if (this.isRoot) {
            throw new Error("The root node has no parent. Use doc() if you need to get the document object.");
          }
          return this.parent;
        }
        root() {
          var M = this;
          while (M) {
            if (M.type === B.Document) {
              return M.rootObject;
            } else if (M.isRoot) {
              return M;
            } else {
              M = M.parent;
            }
          }
        }
        document() {
          var M = this;
          while (M) {
            if (M.type === B.Document) {
              return M;
            } else {
              M = M.parent;
            }
          }
        }
        end(M) {
          return this.document().end(M);
        }
        prev() {
          var M = this.parent.children.indexOf(this);
          if (M < 1) {
            throw new Error("Already at the first node. " + this.debugInfo());
          }
          return this.parent.children[M - 1];
        }
        next() {
          var M = this.parent.children.indexOf(this);
          if (M === -1 || M === this.parent.children.length - 1) {
            throw new Error("Already at the last node. " + this.debugInfo());
          }
          return this.parent.children[M + 1];
        }
        importDocument(M) {
          var P;
          var _;
          var b;
          var j;
          var l;
          _ = M.root().clone();
          _.parent = this;
          _.isRoot = false;
          this.children.push(_);
          if (this.type === B.Document) {
            _.isRoot = true;
            _.documentObject = this;
            this.rootObject = _;
            if (this.children) {
              l = this.children;
              b = 0;
              j = l.length;
              for (; b < j; b++) {
                P = l[b];
                if (P.type === B.DocType) {
                  P.name = _.name;
                  break;
                }
              }
            }
          }
          return this;
        }
        debugInfo(M) {
          var P;
          var _;
          M = M || this.name;
          if (M == null && !((P = this.parent) != null ? P.name : undefined)) {
            return "";
          } else if (M == null) {
            return "parent: <" + this.parent.name + ">";
          } else if (!((_ = this.parent) != null ? _.name : undefined)) {
            return "node: <" + M + ">";
          } else {
            return "node: <" + M + ">, parent: <" + this.parent.name + ">";
          }
        }
        ele(M, P, _) {
          return this.element(M, P, _);
        }
        nod(M, P, _) {
          return this.node(M, P, _);
        }
        txt(M) {
          return this.text(M);
        }
        dat(M) {
          return this.cdata(M);
        }
        com(M) {
          return this.comment(M);
        }
        ins(M, P) {
          return this.instruction(M, P);
        }
        doc() {
          return this.document();
        }
        dec(M, P, _) {
          return this.declaration(M, P, _);
        }
        e(M, P, _) {
          return this.element(M, P, _);
        }
        n(M, P, _) {
          return this.node(M, P, _);
        }
        t(M) {
          return this.text(M);
        }
        d(M) {
          return this.cdata(M);
        }
        c(M) {
          return this.comment(M);
        }
        r(M) {
          return this.raw(M);
        }
        i(M, P) {
          return this.instruction(M, P);
        }
        u() {
          return this.up();
        }
        importXMLBuilder(M) {
          return this.importDocument(M);
        }
        attribute(M, P) {
          throw new Error("attribute() applies to element nodes only.");
        }
        att(M, P) {
          return this.attribute(M, P);
        }
        a(M, P) {
          return this.attribute(M, P);
        }
        removeAttribute(M) {
          throw new Error("attribute() applies to element nodes only.");
        }
        replaceChild(M, P) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        removeChild(M) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        appendChild(M) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        hasChildNodes() {
          return this.children.length !== 0;
        }
        cloneNode(M) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        normalize() {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        isSupported(M, P) {
          return true;
        }
        hasAttributes() {
          return this.attribs.length !== 0;
        }
        compareDocumentPosition(M) {
          var P;
          var _;
          P = this;
          if (P === M) {
            return 0;
          } else if (this.document() !== M.document()) {
            _ = A.Disconnected | A.ImplementationSpecific;
            if (Math.random() < 0.5) {
              _ |= A.Preceding;
            } else {
              _ |= A.Following;
            }
            return _;
          } else if (P.isAncestor(M)) {
            return A.Contains | A.Preceding;
          } else if (P.isDescendant(M)) {
            return A.Contains | A.Following;
          } else if (P.isPreceding(M)) {
            return A.Preceding;
          } else {
            return A.Following;
          }
        }
        isSameNode(M) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        lookupPrefix(M) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        isDefaultNamespace(M) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        lookupNamespaceURI(M) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        isEqualNode(M) {
          var P;
          var _;
          var b;
          if (M.nodeType !== this.nodeType) {
            return false;
          }
          if (M.children.length !== this.children.length) {
            return false;
          }
          P = _ = 0;
          b = this.children.length - 1;
          for (; b >= 0 ? _ <= b : _ >= b; P = b >= 0 ? ++_ : --_) {
            if (!this.children[P].isEqualNode(M.children[P])) {
              return false;
            }
          }
          return true;
        }
        getFeature(M, P) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        setUserData(M, P, _) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        getUserData(M) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
        contains(M) {
          if (!M) {
            return false;
          }
          return M === this || this.isDescendant(M);
        }
        isDescendant(M) {
          var P;
          var _;
          var b;
          var j;
          var l;
          l = this.children;
          b = 0;
          j = l.length;
          for (; b < j; b++) {
            P = l[b];
            if (M === P) {
              return true;
            }
            _ = P.isDescendant(M);
            if (_) {
              return true;
            }
          }
          return false;
        }
        isAncestor(M) {
          return M.isDescendant(this);
        }
        isPreceding(M) {
          var P;
          var _;
          P = this.treePosition(M);
          _ = this.treePosition(this);
          if (P === -1 || _ === -1) {
            return false;
          } else {
            return P < _;
          }
        }
        isFollowing(M) {
          var P;
          var _;
          P = this.treePosition(M);
          _ = this.treePosition(this);
          if (P === -1 || _ === -1) {
            return false;
          } else {
            return P > _;
          }
        }
        treePosition(M) {
          var P;
          var _;
          _ = 0;
          P = false;
          this.foreachTreeNode(this.document(), function (b) {
            _++;
            if (!P && b === M) {
              return P = true;
            }
          });
          if (P) {
            return _;
          } else {
            return -1;
          }
        }
        foreachTreeNode(M, P) {
          var _;
          var b;
          var j;
          var l;
          var u;
          M ||= this.document();
          l = M.children;
          b = 0;
          j = l.length;
          for (; b < j; b++) {
            _ = l[b];
            if (u = P(_)) {
              return u;
            } else {
              u = this.foreachTreeNode(_, P);
              if (u) {
                return u;
              }
            }
          }
        }
      }
      Object.defineProperty(T.prototype, "nodeName", {
        get: function () {
          return this.name;
        }
      });
      Object.defineProperty(T.prototype, "nodeType", {
        get: function () {
          return this.type;
        }
      });
      Object.defineProperty(T.prototype, "nodeValue", {
        get: function () {
          return this.value;
        }
      });
      Object.defineProperty(T.prototype, "parentNode", {
        get: function () {
          return this.parent;
        }
      });
      Object.defineProperty(T.prototype, "childNodes", {
        get: function () {
          if (!this.childNodeList || !this.childNodeList.nodes) {
            this.childNodeList = new F(this.children);
          }
          return this.childNodeList;
        }
      });
      Object.defineProperty(T.prototype, "firstChild", {
        get: function () {
          return this.children[0] || null;
        }
      });
      Object.defineProperty(T.prototype, "lastChild", {
        get: function () {
          return this.children[this.children.length - 1] || null;
        }
      });
      Object.defineProperty(T.prototype, "previousSibling", {
        get: function () {
          var M = this.parent.children.indexOf(this);
          return this.parent.children[M - 1] || null;
        }
      });
      Object.defineProperty(T.prototype, "nextSibling", {
        get: function () {
          var M = this.parent.children.indexOf(this);
          return this.parent.children[M + 1] || null;
        }
      });
      Object.defineProperty(T.prototype, "ownerDocument", {
        get: function () {
          return this.document() || null;
        }
      });
      Object.defineProperty(T.prototype, "textContent", {
        get: function () {
          var M;
          var P;
          var _;
          var b;
          var j;
          if (this.nodeType === B.Element || this.nodeType === B.DocumentFragment) {
            j = "";
            b = this.children;
            P = 0;
            _ = b.length;
            for (; P < _; P++) {
              M = b[P];
              if (M.textContent) {
                j += M.textContent;
              }
            }
            return j;
          } else {
            return null;
          }
        },
        set: function (M) {
          throw new Error("This DOM method is not implemented." + this.debugInfo());
        }
      });
      return T;
    }.call(this);
  }).call(BxB);
}