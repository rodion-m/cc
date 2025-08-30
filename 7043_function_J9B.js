async function* J9B(A) {
  let B = [];
  for await (let Q of A) {
    if (rb6(Q.message)) {
      B.push(Q);
    } else {
      yield Q;
    }
  }
  for (let Q of B) {
    yield Q;
  }
}