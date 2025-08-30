Kh0 => {
  Object.defineProperty(Kh0, "__esModule", {
    value: true
  });
  var k8Q = rD();
  var _8Q = bX();
  var Ol = _8Q.getGlobalObject();
  var x8Q = 80;
  function v8Q(A, B = {}) {
    if (!A) {
      return "<unknown>";
    }
    try {
      let Q = A;
      let Z = 5;
      let G = [];
      let Y = 0;
      let I = 0;
      let W = " > ";
      let J = W.length;
      let X;
      let F = Array.isArray(B) ? B : B.keyAttrs;
      let V = !Array.isArray(B) && B.maxStringLength || x8Q;
      while (Q && Y++ < Z) {
        X = b8Q(Q, F);
        if (X === "html" || Y > 1 && I + G.length * J + X.length >= V) {
          break;
        }
        G.push(X);
        I += X.length;
        Q = Q.parentNode;
      }
      return G.reverse().join(W);
    } catch (Q) {
      return "<unknown>";
    }
  }
  function b8Q(A, B) {
    let Q = A;
    let Z = [];
    let G;
    let Y;
    let I;
    let W;
    let J;
    if (!Q || !Q.tagName) {
      return "";
    }
    if (Ol.HTMLElement) {
      if (Q instanceof HTMLElement && Q.dataset && Q.dataset.sentryComponent) {
        return Q.dataset.sentryComponent;
      }
    }
    Z.push(Q.tagName.toLowerCase());
    let X = B && B.length ? B.filter(V => Q.getAttribute(V)).map(V => [V, Q.getAttribute(V)]) : null;
    if (X && X.length) {
      X.forEach(V => {
        Z.push(`[${V[0]}="${V[1]}"]`);
      });
    } else {
      if (Q.id) {
        Z.push(`#${Q.id}`);
      }
      G = Q.className;
      if (G && k8Q.isString(G)) {
        Y = G.split(/\s+/);
        for (J = 0; J < Y.length; J++) {
          Z.push(`.${Y[J]}`);
        }
      }
    }
    let F = ["aria-label", "type", "name", "title", "alt"];
    for (J = 0; J < F.length; J++) {
      I = F[J];
      W = Q.getAttribute(I);
      if (W) {
        Z.push(`[${I}="${W}"]`);
      }
    }
    return Z.join("");
  }
  function f8Q() {
    try {
      return Ol.document.location.href;
    } catch (A) {
      return "";
    }
  }
  function h8Q(A) {
    if (Ol.document && Ol.document.querySelector) {
      return Ol.document.querySelector(A);
    }
    return null;
  }
  function g8Q(A) {
    if (!Ol.HTMLElement) {
      return null;
    }
    let B = A;
    let Q = 5;
    for (let Z = 0; Z < Q; Z++) {
      if (!B) {
        return null;
      }
      if (B instanceof HTMLElement && B.dataset.sentryComponent) {
        return B.dataset.sentryComponent;
      }
      B = B.parentNode;
    }
    return null;
  }
  Kh0.getComponentName = g8Q;
  Kh0.getDomElement = h8Q;
  Kh0.getLocationHref = f8Q;
  Kh0.htmlTreeAsString = v8Q;
}