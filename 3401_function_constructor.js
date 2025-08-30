constructor(A) {
    super();
    this.#Q = A;
    this.#J = {};
    for (let B of ff) {
      this.#J[B] = () => {
        let Q = this.#Q.listeners(B);
        let {
          count: Z
        } = this.#B;
        let G = A;
        if (typeof G.__signal_exit_emitter__ === "object" && typeof G.__signal_exit_emitter__.count === "number") {
          Z += G.__signal_exit_emitter__.count;
        }
        if (Q.length === Z) {
          this.unload();
          let Y = this.#B.emit("exit", null, B);
          let I = B === "SIGHUP" ? this.#A : B;
          if (!Y) {
            A.kill(A.pid, I);
          }
        }
      };
    }
    this.#G = A.reallyExit;
    this.#Z = A.emit;
  }