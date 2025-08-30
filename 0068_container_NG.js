class NG extends Error {
    constructor(A) {
      super(A);
      this.name = "UndiciError";
      this.code = "UND_ERR";
    }
  }