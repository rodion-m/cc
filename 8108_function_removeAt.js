removeAt(A) {
    this.records.splice(A, 1);
    for (let B = A, Q = this.size(); B < Q; B += 1) {
      this.records[B].i -= 1;
    }
  }