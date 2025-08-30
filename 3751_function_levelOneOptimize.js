levelOneOptimize(A) {
    return A.map(B => {
      B = B.reduce((Q, Z) => {
        let G = Q[Q.length - 1];
        if (Z === "**" && G === "**") {
          return Q;
        }
        if (Z === "..") {
          if (G && G !== ".." && G !== "." && G !== "**") {
            Q.pop();
            return Q;
          }
        }
        Q.push(Z);
        return Q;
      }, []);
      if (B.length === 0) {
        return [""];
      } else {
        return B;
      }
    });
  }