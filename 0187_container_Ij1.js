class Ij1 extends WU6.EventEmitter {
    constructor(A, B) {
      super();
      this.namespace = A;
      this.upstream = B;
      this.func = Object.assign(this.invoke.bind(this), {
        instance: this,
        on: (Q, Z) => this.on(Q, Z)
      });
      this.func.debug = (...Q) => this.invokeSeverity(Dw.DEBUG, ...Q);
      this.func.info = (...Q) => this.invokeSeverity(Dw.INFO, ...Q);
      this.func.warn = (...Q) => this.invokeSeverity(Dw.WARNING, ...Q);
      this.func.error = (...Q) => this.invokeSeverity(Dw.ERROR, ...Q);
      this.func.sublog = Q => ki2(Q, this.func);
    }
    invoke(A, ...B) {
      if (this.upstream) {
        this.upstream(A, ...B);
      }
      this.emit("log", A, B);
    }
    invokeSeverity(A, ...B) {
      this.invoke({
        severity: A
      }, ...B);
    }
  }