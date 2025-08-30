async concat() {
    if (this[mX]) {
      throw new Error("cannot concat in objectMode");
    }
    let A = await this.collect();
    if (this[C$]) {
      return A.join("");
    } else {
      return Buffer.concat(A, A.dataLength);
    }
  }