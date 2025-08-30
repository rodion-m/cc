class zo0 extends op1 {
  #A = rp1.platform === "win32" ? "SIGINT" : "SIGHUP";
  #B = new Ko0();
  #Q;
  #Z;
  #G;
  #J = {};
  #Y = false;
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
  onExit(A, B) {
    if (!DK1(this.#Q)) {
      return () => {};
    }
    if (this.#Y === false) {
      this.load();
    }
    let Q = B?.alwaysLast ? "afterExit" : "exit";
    this.#B.on(Q, A);
    return () => {
      this.#B.removeListener(Q, A);
      if (this.#B.listeners.exit.length === 0 && this.#B.listeners.afterExit.length === 0) {
        this.unload();
      }
    };
  }
  load() {
    if (this.#Y) {
      return;
    }
    this.#Y = true;
    this.#B.count += 1;
    for (let A of ff) {
      try {
        let B = this.#J[A];
        if (B) {
          this.#Q.on(A, B);
        }
      } catch (B) {}
    }
    this.#Q.emit = (A, ...B) => {
      return this.#X(A, ...B);
    };
    this.#Q.reallyExit = A => {
      return this.#F(A);
    };
  }
  unload() {
    if (!this.#Y) {
      return;
    }
    this.#Y = false;
    ff.forEach(A => {
      let B = this.#J[A];
      if (!B) {
        throw new Error("Listener not defined for signal: " + A);
      }
      try {
        this.#Q.removeListener(A, B);
      } catch (Q) {}
    });
    this.#Q.emit = this.#Z;
    this.#Q.reallyExit = this.#G;
    this.#B.count -= 1;
  }
  #F(A) {
    if (!DK1(this.#Q)) {
      return 0;
    }
    this.#Q.exitCode = A || 0;
    this.#B.emit("exit", this.#Q.exitCode, null);
    return this.#G.call(this.#Q, this.#Q.exitCode);
  }
  #X(A, ...B) {
    let Q = this.#Z;
    if (A === "exit" && DK1(this.#Q)) {
      if (typeof B[0] === "number") {
        this.#Q.exitCode = B[0];
      }
      let Z = Q.call(this.#Q, A, ...B);
      this.#B.emit("exit", this.#Q.exitCode, null);
      return Z;
    } else {
      return Q.call(this.#Q, A, ...B);
    }
  }
}