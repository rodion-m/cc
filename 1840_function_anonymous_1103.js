(Aw8, w12) => {
  var {
    staticPropertyDescriptors: Vs,
    readOperation: aw1,
    fireAProgressEvent: E12
  } = U12();
  var {
    kState: Kg,
    kError: $12,
    kResult: sw1,
    kEvents: $8,
    kAborted: XI4
  } = O40();
  var {
    webidl: J7
  } = gJ();
  var {
    kEnumerableProperty: dK
  } = s4();
  class c8 extends EventTarget {
    constructor() {
      super();
      this[Kg] = "empty";
      this[sw1] = null;
      this[$12] = null;
      this[$8] = {
        loadend: null,
        error: null,
        abort: null,
        load: null,
        progress: null,
        loadstart: null
      };
    }
    readAsArrayBuffer(A) {
      J7.brandCheck(this, c8);
      J7.argumentLengthCheck(arguments, 1, "FileReader.readAsArrayBuffer");
      A = J7.converters.Blob(A, {
        strict: false
      });
      aw1(this, A, "ArrayBuffer");
    }
    readAsBinaryString(A) {
      J7.brandCheck(this, c8);
      J7.argumentLengthCheck(arguments, 1, "FileReader.readAsBinaryString");
      A = J7.converters.Blob(A, {
        strict: false
      });
      aw1(this, A, "BinaryString");
    }
    readAsText(A, B = undefined) {
      J7.brandCheck(this, c8);
      J7.argumentLengthCheck(arguments, 1, "FileReader.readAsText");
      A = J7.converters.Blob(A, {
        strict: false
      });
      if (B !== undefined) {
        B = J7.converters.DOMString(B, "FileReader.readAsText", "encoding");
      }
      aw1(this, A, "Text", B);
    }
    readAsDataURL(A) {
      J7.brandCheck(this, c8);
      J7.argumentLengthCheck(arguments, 1, "FileReader.readAsDataURL");
      A = J7.converters.Blob(A, {
        strict: false
      });
      aw1(this, A, "DataURL");
    }
    abort() {
      if (this[Kg] === "empty" || this[Kg] === "done") {
        this[sw1] = null;
        return;
      }
      if (this[Kg] === "loading") {
        this[Kg] = "done";
        this[sw1] = null;
      }
      this[XI4] = true;
      E12("abort", this);
      if (this[Kg] !== "loading") {
        E12("loadend", this);
      }
    }
    get readyState() {
      J7.brandCheck(this, c8);
      switch (this[Kg]) {
        case "empty":
          return this.EMPTY;
        case "loading":
          return this.LOADING;
        case "done":
          return this.DONE;
      }
    }
    get result() {
      J7.brandCheck(this, c8);
      return this[sw1];
    }
    get error() {
      J7.brandCheck(this, c8);
      return this[$12];
    }
    get onloadend() {
      J7.brandCheck(this, c8);
      return this[$8].loadend;
    }
    set onloadend(A) {
      J7.brandCheck(this, c8);
      if (this[$8].loadend) {
        this.removeEventListener("loadend", this[$8].loadend);
      }
      if (typeof A === "function") {
        this[$8].loadend = A;
        this.addEventListener("loadend", A);
      } else {
        this[$8].loadend = null;
      }
    }
    get onerror() {
      J7.brandCheck(this, c8);
      return this[$8].error;
    }
    set onerror(A) {
      J7.brandCheck(this, c8);
      if (this[$8].error) {
        this.removeEventListener("error", this[$8].error);
      }
      if (typeof A === "function") {
        this[$8].error = A;
        this.addEventListener("error", A);
      } else {
        this[$8].error = null;
      }
    }
    get onloadstart() {
      J7.brandCheck(this, c8);
      return this[$8].loadstart;
    }
    set onloadstart(A) {
      J7.brandCheck(this, c8);
      if (this[$8].loadstart) {
        this.removeEventListener("loadstart", this[$8].loadstart);
      }
      if (typeof A === "function") {
        this[$8].loadstart = A;
        this.addEventListener("loadstart", A);
      } else {
        this[$8].loadstart = null;
      }
    }
    get onprogress() {
      J7.brandCheck(this, c8);
      return this[$8].progress;
    }
    set onprogress(A) {
      J7.brandCheck(this, c8);
      if (this[$8].progress) {
        this.removeEventListener("progress", this[$8].progress);
      }
      if (typeof A === "function") {
        this[$8].progress = A;
        this.addEventListener("progress", A);
      } else {
        this[$8].progress = null;
      }
    }
    get onload() {
      J7.brandCheck(this, c8);
      return this[$8].load;
    }
    set onload(A) {
      J7.brandCheck(this, c8);
      if (this[$8].load) {
        this.removeEventListener("load", this[$8].load);
      }
      if (typeof A === "function") {
        this[$8].load = A;
        this.addEventListener("load", A);
      } else {
        this[$8].load = null;
      }
    }
    get onabort() {
      J7.brandCheck(this, c8);
      return this[$8].abort;
    }
    set onabort(A) {
      J7.brandCheck(this, c8);
      if (this[$8].abort) {
        this.removeEventListener("abort", this[$8].abort);
      }
      if (typeof A === "function") {
        this[$8].abort = A;
        this.addEventListener("abort", A);
      } else {
        this[$8].abort = null;
      }
    }
  }
  c8.EMPTY = c8.prototype.EMPTY = 0;
  c8.LOADING = c8.prototype.LOADING = 1;
  c8.DONE = c8.prototype.DONE = 2;
  Object.defineProperties(c8.prototype, {
    EMPTY: Vs,
    LOADING: Vs,
    DONE: Vs,
    readAsArrayBuffer: dK,
    readAsBinaryString: dK,
    readAsText: dK,
    readAsDataURL: dK,
    abort: dK,
    readyState: dK,
    result: dK,
    error: dK,
    onloadstart: dK,
    onprogress: dK,
    onload: dK,
    onabort: dK,
    onerror: dK,
    onloadend: dK,
    [Symbol.toStringTag]: {
      value: "FileReader",
      writable: false,
      enumerable: false,
      configurable: true
    }
  });
  Object.defineProperties(c8, {
    EMPTY: Vs,
    LOADING: Vs,
    DONE: Vs
  });
  w12.exports = {
    FileReader: c8
  };
}