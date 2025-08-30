class ExitStatus {
      static {
        p0(this, "ExitStatus");
      }
      name = "ExitStatus";
      constructor(A) {
        this.message = `Program terminated with exit(${A})`;
        this.status = A;
      }
    }