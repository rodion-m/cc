class i4B {
    constructor(A = Hh6.INVALID_SPAN_CONTEXT) {
      this._spanContext = A;
    }
    spanContext() {
      return this._spanContext;
    }
    setAttribute(A, B) {
      return this;
    }
    setAttributes(A) {
      return this;
    }
    addEvent(A, B) {
      return this;
    }
    addLink(A) {
      return this;
    }
    addLinks(A) {
      return this;
    }
    setStatus(A) {
      return this;
    }
    updateName(A) {
      return this;
    }
    end(A) {}
    isRecording() {
      return false;
    }
    recordException(A, B) {}
  }