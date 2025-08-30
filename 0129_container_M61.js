class M61 {
    constructor(A) {
      this[Mw1] = A;
    }
    delay(A) {
      if (typeof A !== "number" || !Number.isInteger(A) || A <= 0) {
        throw new WL("waitInMs must be a valid integer > 0");
      }
      this[Mw1].delay = A;
      return this;
    }
    persist() {
      this[Mw1].persist = true;
      return this;
    }
    times(A) {
      if (typeof A !== "number" || !Number.isInteger(A) || A <= 0) {
        throw new WL("repeatTimes must be a valid integer > 0");
      }
      this[Mw1].times = A;
      return this;
    }
  }