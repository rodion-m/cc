async collect() {
    let A = Object.assign([], {
      dataLength: 0
    });
    if (!this[mX]) {
      A.dataLength = 0;
    }
    let B = this.promise();
    this.on("data", Q => {
      A.push(Q);
      if (!this[mX]) {
        A.dataLength += Q.length;
      }
    });
    await B;
    return A;
  }