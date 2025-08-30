(Vb7, _vB) => {
  var kvB = b01();
  _vB.exports = EO0;
  function EO0() {
    kvB.call(this);
    this.view = null;
    this.detail = 0;
  }
  EO0.prototype = Object.create(kvB.prototype, {
    constructor: {
      value: EO0
    },
    initUIEvent: {
      value: function (A, B, Q, Z, G) {
        this.initEvent(A, B, Q);
        this.view = Z;
        this.detail = G;
      }
    }
  });
}