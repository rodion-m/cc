(Cb7, gvB) => {
  var Td = b01();
  var G$5 = qO0();
  var Y$5 = vG();
  gvB.exports = hvB;
  function hvB() {}
  hvB.prototype = {
    addEventListener: function A(B, Q, Z) {
      if (!Q) {
        return;
      }
      if (Z === undefined) {
        Z = false;
      }
      if (!this._listeners) {
        this._listeners = Object.create(null);
      }
      if (!this._listeners[B]) {
        this._listeners[B] = [];
      }
      var G = this._listeners[B];
      for (var Y = 0, I = G.length; Y < I; Y++) {
        var W = G[Y];
        if (W.listener === Q && W.capture === Z) {
          return;
        }
      }
      var J = {
        listener: Q,
        capture: Z
      };
      if (typeof Q === "function") {
        J.f = Q;
      }
      G.push(J);
    },
    removeEventListener: function A(B, Q, Z = false) {
      if (this._listeners) {
        var G = this._listeners[B];
        if (G) {
          for (var Y = 0, I = G.length; Y < I; Y++) {
            var W = G[Y];
            if (W.listener === Q && W.capture === Z) {
              if (G.length === 1) {
                this._listeners[B] = undefined;
              } else {
                G.splice(Y, 1);
              }
              return;
            }
          }
        }
      }
    },
    dispatchEvent: function A(B) {
      return this._dispatchEvent(B, false);
    },
    _dispatchEvent: function A(B, Q) {
      if (typeof Q !== "boolean") {
        Q = false;
      }
      function Z(X, F) {
        var {
          type: V,
          eventPhase: K
        } = F;
        F.currentTarget = X;
        if (K !== Td.CAPTURING_PHASE && X._handlers && X._handlers[V]) {
          var H = X._handlers[V];
          var z;
          if (typeof H === "function") {
            z = H.call(F.currentTarget, F);
          } else {
            var D = H.handleEvent;
            if (typeof D !== "function") {
              throw new TypeError("handleEvent property of event handler object isnot a function.");
            }
            z = D.call(H, F);
          }
          switch (F.type) {
            case "mouseover":
              if (z === true) {
                F.preventDefault();
              }
              break;
            case "beforeunload":
            default:
              if (z === false) {
                F.preventDefault();
              }
              break;
          }
        }
        var C = X._listeners && X._listeners[V];
        if (!C) {
          return;
        }
        C = C.slice();
        for (var w = 0, L = C.length; w < L; w++) {
          if (F._immediatePropagationStopped) {
            return;
          }
          var N = C[w];
          if (K === Td.CAPTURING_PHASE && !N.capture || K === Td.BUBBLING_PHASE && N.capture) {
            continue;
          }
          if (N.f) {
            N.f.call(F.currentTarget, F);
          } else {
            var T = N.listener.handleEvent;
            if (typeof T !== "function") {
              throw new TypeError("handleEvent property of event listener object is not a function.");
            }
            T.call(N.listener, F);
          }
        }
      }
      if (!B._initialized || B._dispatching) {
        Y$5.InvalidStateError();
      }
      B.isTrusted = Q;
      B._dispatching = true;
      B.target = this;
      var G = [];
      for (var Y = this.parentNode; Y; Y = Y.parentNode) {
        G.push(Y);
      }
      B.eventPhase = Td.CAPTURING_PHASE;
      for (var I = G.length - 1; I >= 0; I--) {
        Z(G[I], B);
        if (B._propagationStopped) {
          break;
        }
      }
      if (!B._propagationStopped) {
        B.eventPhase = Td.AT_TARGET;
        Z(this, B);
      }
      if (B.bubbles && !B._propagationStopped) {
        B.eventPhase = Td.BUBBLING_PHASE;
        for (var W = 0, J = G.length; W < J; W++) {
          Z(G[W], B);
          if (B._propagationStopped) {
            break;
          }
        }
      }
      B._dispatching = false;
      B.eventPhase = Td.AT_TARGET;
      B.currentTarget = null;
      if (Q && !B.defaultPrevented && B instanceof G$5) {
        switch (B.type) {
          case "mousedown":
            this._armed = {
              x: B.clientX,
              y: B.clientY,
              t: B.timeStamp
            };
            break;
          case "mouseout":
          case "mouseover":
            this._armed = null;
            break;
          case "mouseup":
            if (this._isClick(B)) {
              this._doClick(B);
            }
            this._armed = null;
            break;
        }
      }
      return !B.defaultPrevented;
    },
    _isClick: function (A) {
      return this._armed !== null && A.type === "mouseup" && A.isTrusted && A.button === 0 && A.timeStamp - this._armed.t < 1000 && Math.abs(A.clientX - this._armed.x) < 10 && Math.abs(A.clientY - this._armed.Y) < 10;
    },
    _doClick: function (A) {
      if (this._click_in_progress) {
        return;
      }
      this._click_in_progress = true;
      var B = this;
      while (B && !B._post_click_activation_steps) {
        B = B.parentNode;
      }
      if (B && B._pre_click_activation_steps) {
        B._pre_click_activation_steps();
      }
      var Q = this.ownerDocument.createEvent("MouseEvent");
      Q.initMouseEvent("click", true, true, this.ownerDocument.defaultView, 1, A.screenX, A.screenY, A.clientX, A.clientY, A.ctrlKey, A.altKey, A.shiftKey, A.metaKey, A.button, null);
      var Z = this._dispatchEvent(Q, true);
      if (B) {
        if (Z) {
          if (B._post_click_activation_steps) {
            B._post_click_activation_steps(Q);
          }
        } else if (B._cancelled_activation_steps) {
          B._cancelled_activation_steps();
        }
      }
    },
    _setEventHandler: function A(B, Q) {
      if (!this._handlers) {
        this._handlers = Object.create(null);
      }
      this._handlers[B] = Q;
    },
    _getEventHandler: function A(B) {
      return this._handlers && this._handlers[B] || null;
    }
  };
}