(Kb7, vvB) => {
  var xvB = $O0();
  vvB.exports = wO0;
  function wO0() {
    xvB.call(this);
    this.screenX = this.screenY = this.clientX = this.clientY = 0;
    this.ctrlKey = this.altKey = this.shiftKey = this.metaKey = false;
    this.button = 0;
    this.buttons = 1;
    this.relatedTarget = null;
  }
  wO0.prototype = Object.create(xvB.prototype, {
    constructor: {
      value: wO0
    },
    initMouseEvent: {
      value: function (A, B, Q, Z, G, Y, I, W, J, X, F, V, K, H, z) {
        this.initEvent(A, B, Q, Z, G);
        this.screenX = Y;
        this.screenY = I;
        this.clientX = W;
        this.clientY = J;
        this.ctrlKey = X;
        this.altKey = F;
        this.shiftKey = V;
        this.metaKey = K;
        this.button = H;
        switch (H) {
          case 0:
            this.buttons = 1;
            break;
          case 1:
            this.buttons = 4;
            break;
          case 2:
            this.buttons = 2;
            break;
          default:
            this.buttons = 0;
            break;
        }
        this.relatedTarget = z;
      }
    },
    getModifierState: {
      value: function (A) {
        switch (A) {
          case "Alt":
            return this.altKey;
          case "Control":
            return this.ctrlKey;
          case "Shift":
            return this.shiftKey;
          case "Meta":
            return this.metaKey;
          default:
            return false;
        }
      }
    }
  });
}