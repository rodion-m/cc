(Rb7, zbB) => {
  zbB.exports = HbB;
  var _$5 = CX();
  function HbB(A, B) {
    this.root = A;
    this.filter = B;
    this.lastModTime = A.lastModTime;
    this.done = false;
    this.cache = [];
    this.traverse();
  }
  HbB.prototype = Object.create(Object.prototype, {
    length: {
      get: function () {
        this.checkcache();
        if (!this.done) {
          this.traverse();
        }
        return this.cache.length;
      }
    },
    item: {
      value: function (A) {
        this.checkcache();
        if (!this.done && A >= this.cache.length) {
          this.traverse();
        }
        return this.cache[A];
      }
    },
    checkcache: {
      value: function () {
        if (this.lastModTime !== this.root.lastModTime) {
          for (var A = this.cache.length - 1; A >= 0; A--) {
            this[A] = undefined;
          }
          this.cache.length = 0;
          this.done = false;
          this.lastModTime = this.root.lastModTime;
        }
      }
    },
    traverse: {
      value: function (A) {
        if (A !== undefined) {
          A++;
        }
        var B;
        while ((B = this.next()) !== null) {
          this[this.cache.length] = B;
          this.cache.push(B);
          if (A && this.cache.length === A) {
            return;
          }
        }
        this.done = true;
      }
    },
    next: {
      value: function () {
        var A = this.cache.length === 0 ? this.root : this.cache[this.cache.length - 1];
        var B;
        if (A.nodeType === _$5.DOCUMENT_NODE) {
          B = A.documentElement;
        } else {
          B = A.nextElement(this.root);
        }
        while (B) {
          if (this.filter(B)) {
            return B;
          }
          B = B.nextElement(this.root);
        }
        return null;
      }
    }
  });
}