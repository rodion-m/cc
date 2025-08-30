(kb7, gbB) => {
  gbB.exports = hbB;
  var bbB = CX();
  var Qw5 = Sd();
  var fbB = vG();
  var vbB = fbB.HierarchyRequestError;
  var Zw5 = fbB.NotFoundError;
  function hbB() {
    bbB.call(this);
  }
  hbB.prototype = Object.create(bbB.prototype, {
    hasChildNodes: {
      value: function () {
        return false;
      }
    },
    firstChild: {
      value: null
    },
    lastChild: {
      value: null
    },
    insertBefore: {
      value: function (A, B) {
        if (!A.nodeType) {
          throw new TypeError("not a node");
        }
        vbB();
      }
    },
    replaceChild: {
      value: function (A, B) {
        if (!A.nodeType) {
          throw new TypeError("not a node");
        }
        vbB();
      }
    },
    removeChild: {
      value: function (A) {
        if (!A.nodeType) {
          throw new TypeError("not a node");
        }
        Zw5();
      }
    },
    removeChildren: {
      value: function () {}
    },
    childNodes: {
      get: function () {
        if (!this._childNodes) {
          this._childNodes = new Qw5();
        }
        return this._childNodes;
      }
    }
  });
}