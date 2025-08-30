(pm5, Ck0) => {
  Ck0.exports = sAQ;
  function sAQ(A) {
    var B = typeof setImmediate == "function" ? setImmediate : typeof process == "object" && typeof process.nextTick == "function" ? process.nextTick : null;
    if (B) {
      B(A);
    } else {
      setTimeout(A, 0);
    }
  }
}