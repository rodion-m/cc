edit(A) {
    if (this.startIndex >= A.oldEndIndex) {
      this.startIndex = A.newEndIndex + (this.startIndex - A.oldEndIndex);
      let B;
      let Q;
      if (this.startPosition.row > A.oldEndPosition.row) {
        B = this.startPosition.row - A.oldEndPosition.row;
        Q = this.startPosition.column;
      } else {
        B = 0;
        Q = this.startPosition.column;
        if (this.startPosition.column >= A.oldEndPosition.column) {
          Q = this.startPosition.column - A.oldEndPosition.column;
        }
      }
      if (B > 0) {
        this.startPosition.row += B;
        this.startPosition.column = Q;
      } else {
        this.startPosition.column += Q;
      }
    } else if (this.startIndex > A.startIndex) {
      this.startIndex = A.newEndIndex;
      this.startPosition.row = A.newEndPosition.row;
      this.startPosition.column = A.newEndPosition.column;
    }
  }