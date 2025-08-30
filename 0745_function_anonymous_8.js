(nm5, wk0) => {
  wk0.exports = oAQ;
  function oAQ(A) {
    Object.keys(A.jobs).forEach(tAQ.bind(A));
    A.jobs = {};
  }
  function tAQ(A) {
    if (typeof this.jobs[A] == "function") {
      this.jobs[A]();
    }
  }
}