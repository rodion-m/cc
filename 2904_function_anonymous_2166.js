(HxB, zxB) => {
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
    var L;
    var N;
    var T;
    var M;
    var P;
    var _ = {}.hasOwnProperty;
    ({
      isObject: M,
      isFunction: T,
      isPlainObject: P,
      getValue: N
    } = QO());
    A = wY();
    V = sM0();
    H = Mf1();
    Z = Of1();
    G = Rf1();
    D = _f1();
    L = xf1();
    z = vf1();
    X = Tf1();
    F = kf1();
    Y = Pf1();
    W = Sf1();
    I = jf1();
    J = yf1();
    Q = pM0();
    w = nM0();
    C = bf1();
    B = zI1();
    zxB.exports = K = class b {
      constructor(j, l, u) {
        var o;
        this.name = "?xml";
        this.type = A.Document;
        j ||= {};
        o = {};
        if (!j.writer) {
          j.writer = new C();
        } else if (P(j.writer)) {
          o = j.writer;
          j.writer = new C();
        }
        this.options = j;
        this.writer = j.writer;
        this.writerOptions = this.writer.filterOptions(o);
        this.stringify = new w(j);
        this.onDataCallback = l || function () {};
        this.onEndCallback = u || function () {};
        this.currentNode = null;
        this.currentLevel = -1;
        this.openTags = {};
        this.documentStarted = false;
        this.documentCompleted = false;
        this.root = null;
      }
      createChildNode(j) {
        var l;
        var u;
        var o;
        var m;
        var S;
        var a;
        var W1;
        var I1;
        switch (j.type) {
          case A.CData:
            this.cdata(j.value);
            break;
          case A.Comment:
            this.comment(j.value);
            break;
          case A.Element:
            o = {};
            W1 = j.attribs;
            for (u in W1) {
              if (!_.call(W1, u)) {
                continue;
              }
              l = W1[u];
              o[u] = l.value;
            }
            this.node(j.name, o);
            break;
          case A.Dummy:
            this.dummy();
            break;
          case A.Raw:
            this.raw(j.value);
            break;
          case A.Text:
            this.text(j.value);
            break;
          case A.ProcessingInstruction:
            this.instruction(j.target, j.value);
            break;
          default:
            throw new Error("This XML node type is not supported in a JS object: " + j.constructor.name);
        }
        I1 = j.children;
        S = 0;
        a = I1.length;
        for (; S < a; S++) {
          m = I1[S];
          this.createChildNode(m);
          if (m.type === A.Element) {
            this.up();
          }
        }
        return this;
      }
      dummy() {
        return this;
      }
      node(j, l, u) {
        if (j == null) {
          throw new Error("Missing node name.");
        }
        if (this.root && this.currentLevel === -1) {
          throw new Error("Document can only have one root node. " + this.debugInfo(j));
        }
        this.openCurrent();
        j = N(j);
        if (l == null) {
          l = {};
        }
        l = N(l);
        if (!M(l)) {
          [u, l] = [l, u];
        }
        this.currentNode = new H(this, j, l);
        this.currentNode.children = false;
        this.currentLevel++;
        this.openTags[this.currentLevel] = this.currentNode;
        if (u != null) {
          this.text(u);
        }
        return this;
      }
      element(j, l, u) {
        var o;
        var m;
        var S;
        var a;
        var W1;
        var I1;
        if (this.currentNode && this.currentNode.type === A.DocType) {
          this.dtdElement(...arguments);
        } else if (Array.isArray(j) || M(j) || T(j)) {
          a = this.options.noValidation;
          this.options.noValidation = true;
          I1 = new V(this.options).element("TEMP_ROOT");
          I1.element(j);
          this.options.noValidation = a;
          W1 = I1.children;
          m = 0;
          S = W1.length;
          for (; m < S; m++) {
            o = W1[m];
            this.createChildNode(o);
            if (o.type === A.Element) {
              this.up();
            }
          }
        } else {
          this.node(j, l, u);
        }
        return this;
      }
      attribute(j, l) {
        var u;
        var o;
        if (!this.currentNode || this.currentNode.children) {
          throw new Error("att() can only be used immediately after an ele() call in callback mode. " + this.debugInfo(j));
        }
        if (j != null) {
          j = N(j);
        }
        if (M(j)) {
          for (u in j) {
            if (!_.call(j, u)) {
              continue;
            }
            o = j[u];
            this.attribute(u, o);
          }
        } else {
          if (T(l)) {
            l = l.apply();
          }
          if (this.options.keepNullAttributes && l == null) {
            this.currentNode.attribs[j] = new Q(this, j, "");
          } else if (l != null) {
            this.currentNode.attribs[j] = new Q(this, j, l);
          }
        }
        return this;
      }
      text(j) {
        var l;
        this.openCurrent();
        l = new L(this, j);
        this.onData(this.writer.text(l, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1);
        return this;
      }
      cdata(j) {
        var l;
        this.openCurrent();
        l = new Z(this, j);
        this.onData(this.writer.cdata(l, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1);
        return this;
      }
      comment(j) {
        var l;
        this.openCurrent();
        l = new G(this, j);
        this.onData(this.writer.comment(l, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1);
        return this;
      }
      raw(j) {
        var l;
        this.openCurrent();
        l = new D(this, j);
        this.onData(this.writer.raw(l, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1);
        return this;
      }
      instruction(j, l) {
        var u;
        var o;
        var m;
        var S;
        var a;
        this.openCurrent();
        if (j != null) {
          j = N(j);
        }
        if (l != null) {
          l = N(l);
        }
        if (Array.isArray(j)) {
          u = 0;
          S = j.length;
          for (; u < S; u++) {
            o = j[u];
            this.instruction(o);
          }
        } else if (M(j)) {
          for (o in j) {
            if (!_.call(j, o)) {
              continue;
            }
            m = j[o];
            this.instruction(o, m);
          }
        } else {
          if (T(l)) {
            l = l.apply();
          }
          a = new z(this, j, l);
          this.onData(this.writer.processingInstruction(a, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1);
        }
        return this;
      }
      declaration(j, l, u) {
        var o;
        this.openCurrent();
        if (this.documentStarted) {
          throw new Error("declaration() must be the first node.");
        }
        o = new X(this, j, l, u);
        this.onData(this.writer.declaration(o, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1);
        return this;
      }
      doctype(j, l, u) {
        this.openCurrent();
        if (j == null) {
          throw new Error("Missing root node name.");
        }
        if (this.root) {
          throw new Error("dtd() must come before the root node.");
        }
        this.currentNode = new F(this, l, u);
        this.currentNode.rootNodeName = j;
        this.currentNode.children = false;
        this.currentLevel++;
        this.openTags[this.currentLevel] = this.currentNode;
        return this;
      }
      dtdElement(j, l) {
        var u;
        this.openCurrent();
        u = new I(this, j, l);
        this.onData(this.writer.dtdElement(u, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1);
        return this;
      }
      attList(j, l, u, o, m) {
        var S;
        this.openCurrent();
        S = new Y(this, j, l, u, o, m);
        this.onData(this.writer.dtdAttList(S, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1);
        return this;
      }
      entity(j, l) {
        var u;
        this.openCurrent();
        u = new W(this, false, j, l);
        this.onData(this.writer.dtdEntity(u, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1);
        return this;
      }
      pEntity(j, l) {
        var u;
        this.openCurrent();
        u = new W(this, true, j, l);
        this.onData(this.writer.dtdEntity(u, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1);
        return this;
      }
      notation(j, l) {
        var u;
        this.openCurrent();
        u = new J(this, j, l);
        this.onData(this.writer.dtdNotation(u, this.writerOptions, this.currentLevel + 1), this.currentLevel + 1);
        return this;
      }
      up() {
        if (this.currentLevel < 0) {
          throw new Error("The document node has no parent.");
        }
        if (this.currentNode) {
          if (this.currentNode.children) {
            this.closeNode(this.currentNode);
          } else {
            this.openNode(this.currentNode);
          }
          this.currentNode = null;
        } else {
          this.closeNode(this.openTags[this.currentLevel]);
        }
        delete this.openTags[this.currentLevel];
        this.currentLevel--;
        return this;
      }
      end() {
        while (this.currentLevel >= 0) {
          this.up();
        }
        return this.onEnd();
      }
      openCurrent() {
        if (this.currentNode) {
          this.currentNode.children = true;
          return this.openNode(this.currentNode);
        }
      }
      openNode(j) {
        var l;
        var u;
        var o;
        var m;
        if (!j.isOpen) {
          if (!this.root && this.currentLevel === 0 && j.type === A.Element) {
            this.root = j;
          }
          u = "";
          if (j.type === A.Element) {
            this.writerOptions.state = B.OpenTag;
            u = this.writer.indent(j, this.writerOptions, this.currentLevel) + "<" + j.name;
            m = j.attribs;
            for (o in m) {
              if (!_.call(m, o)) {
                continue;
              }
              l = m[o];
              u += this.writer.attribute(l, this.writerOptions, this.currentLevel);
            }
            u += (j.children ? ">" : "/>") + this.writer.endline(j, this.writerOptions, this.currentLevel);
            this.writerOptions.state = B.InsideTag;
          } else {
            this.writerOptions.state = B.OpenTag;
            u = this.writer.indent(j, this.writerOptions, this.currentLevel) + "<!DOCTYPE " + j.rootNodeName;
            if (j.pubID && j.sysID) {
              u += " PUBLIC \"" + j.pubID + "\" \"" + j.sysID + "\"";
            } else if (j.sysID) {
              u += " SYSTEM \"" + j.sysID + "\"";
            }
            if (j.children) {
              u += " [";
              this.writerOptions.state = B.InsideTag;
            } else {
              this.writerOptions.state = B.CloseTag;
              u += ">";
            }
            u += this.writer.endline(j, this.writerOptions, this.currentLevel);
          }
          this.onData(u, this.currentLevel);
          return j.isOpen = true;
        }
      }
      closeNode(j) {
        var l;
        if (!j.isClosed) {
          l = "";
          this.writerOptions.state = B.CloseTag;
          if (j.type === A.Element) {
            l = this.writer.indent(j, this.writerOptions, this.currentLevel) + "</" + j.name + ">" + this.writer.endline(j, this.writerOptions, this.currentLevel);
          } else {
            l = this.writer.indent(j, this.writerOptions, this.currentLevel) + "]>" + this.writer.endline(j, this.writerOptions, this.currentLevel);
          }
          this.writerOptions.state = B.None;
          this.onData(l, this.currentLevel);
          return j.isClosed = true;
        }
      }
      onData(j, l) {
        this.documentStarted = true;
        return this.onDataCallback(j, l + 1);
      }
      onEnd() {
        this.documentCompleted = true;
        return this.onEndCallback();
      }
      debugInfo(j) {
        if (j == null) {
          return "";
        } else {
          return "node: <" + j + ">";
        }
      }
      ele() {
        return this.element(...arguments);
      }
      nod(j, l, u) {
        return this.node(j, l, u);
      }
      txt(j) {
        return this.text(j);
      }
      dat(j) {
        return this.cdata(j);
      }
      com(j) {
        return this.comment(j);
      }
      ins(j, l) {
        return this.instruction(j, l);
      }
      dec(j, l, u) {
        return this.declaration(j, l, u);
      }
      dtd(j, l, u) {
        return this.doctype(j, l, u);
      }
      e(j, l, u) {
        return this.element(j, l, u);
      }
      n(j, l, u) {
        return this.node(j, l, u);
      }
      t(j) {
        return this.text(j);
      }
      d(j) {
        return this.cdata(j);
      }
      c(j) {
        return this.comment(j);
      }
      r(j) {
        return this.raw(j);
      }
      i(j, l) {
        return this.instruction(j, l);
      }
      att() {
        if (this.currentNode && this.currentNode.type === A.DocType) {
          return this.attList(...arguments);
        } else {
          return this.attribute(...arguments);
        }
      }
      a() {
        if (this.currentNode && this.currentNode.type === A.DocType) {
          return this.attList(...arguments);
        } else {
          return this.attribute(...arguments);
        }
      }
      ent(j, l) {
        return this.entity(j, l);
      }
      pent(j, l) {
        return this.pEntity(j, l);
      }
      not(j, l) {
        return this.notation(j, l);
      }
    };
  }).call(HxB);
}