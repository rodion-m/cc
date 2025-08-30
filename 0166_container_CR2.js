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