testGlobstar(A, B, Q, Z) {
    if (this.dot || !A.name.startsWith(".")) {
      if (!B.hasMore()) {
        this.matches.add(A, Z, false);
      }
      if (A.canReaddir()) {
        if (this.follow || !A.isSymbolicLink()) {
          this.subwalks.add(A, B);
        } else if (A.isSymbolicLink()) {
          if (Q && B.checkFollowGlobstar()) {
            this.subwalks.add(A, Q);
          } else if (B.markFollowGlobstar()) {
            this.subwalks.add(A, B);
          }
        }
      }
    }
    if (Q) {
      let G = Q.pattern();
      if (typeof G === "string" && G !== ".." && G !== "" && G !== ".") {
        this.testString(A, G, Q.rest(), Z);
      } else if (G === "..") {
        let Y = A.parent || A;
        this.subwalks.add(Y, Q);
      } else if (G instanceof RegExp) {
        this.testRegExp(A, G, Q.rest(), Z);
      }
    }
  }