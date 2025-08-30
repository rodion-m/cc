class ORB {
    instrumentationScope;
    _sharedState;
    constructor(A, B) {
      this.instrumentationScope = A;
      this._sharedState = B;
    }
    emit(A) {
      let B = A.context || KJ5.context.active();
      let Q = new HJ5.LogRecord(this._sharedState, this.instrumentationScope, {
        context: B,
        ...A
      });
      this._sharedState.activeProcessor.onEmit(Q, B);
      Q._makeReadonly();
    }
  }