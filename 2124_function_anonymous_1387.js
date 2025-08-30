(j_8, UR2) => {
  var DR2 = Symbol("kDone");
  var qI0 = Symbol("kRun");
  class CR2 {
    constructor(A) {
      this[DR2] = () => {
        this.pending--;
        this[qI0]();
      };
      this.concurrency = A || Infinity;
      this.jobs = [];
      this.pending = 0;
    }
    add(A) {
      this.jobs.push(A);
      this[qI0]();
    }
    [qI0]() {
      if (this.pending === this.concurrency) {
        return;
      }
      if (this.jobs.length) {
        let A = this.jobs.shift();
        this.pending++;
        A(this[DR2]);
      }
    }
  }
  UR2.exports = CR2;
}