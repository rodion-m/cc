async *decoder() {
    let A = new p_();
    for await (let B of this.iterator) {
      for (let Q of A.decode(B)) {
        yield JSON.parse(Q);
      }
    }
    for (let B of A.flush()) {
      yield JSON.parse(B);
    }
  }