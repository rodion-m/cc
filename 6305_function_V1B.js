async function V1B(A) {
  let B = async function* () {
    for await (let Q of A) {
      if (Q.type === "result") {
        yield Q;
      }
    }
  }();
  return await UM(B);
}