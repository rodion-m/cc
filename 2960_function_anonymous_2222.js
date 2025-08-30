(Xf7, _hB) => {
  var Mq5 = fI1();
  var Oq5 = NO0();
  var Rq5 = ThB();
  var gI1 = vG();
  _hB.exports = Sh1;
  function Sh1(A) {
    this.document = A || new Mq5(null).createHTMLDocument("");
    this.document._scripting_enabled = true;
    this.document.defaultView = this;
    this.location = new Rq5(this, this.document._address || "about:blank");
  }
  Sh1.prototype = Object.create(Oq5.prototype, {
    console: {
      value: console
    },
    history: {
      value: {
        back: gI1.nyi,
        forward: gI1.nyi,
        go: gI1.nyi
      }
    },
    navigator: {
      value: ShB()
    },
    window: {
      get: function () {
        return this;
      }
    },
    self: {
      get: function () {
        return this;
      }
    },
    frames: {
      get: function () {
        return this;
      }
    },
    parent: {
      get: function () {
        return this;
      }
    },
    top: {
      get: function () {
        return this;
      }
    },
    length: {
      value: 0
    },
    frameElement: {
      value: null
    },
    opener: {
      value: null
    },
    onload: {
      get: function () {
        return this._getEventHandler("load");
      },
      set: function (A) {
        this._setEventHandler("load", A);
      }
    },
    getComputedStyle: {
      value: function A(B) {
        return B.style;
      }
    }
  });
  gI1.expose(yhB(), Sh1);
  gI1.expose(yR0(), Sh1);
}