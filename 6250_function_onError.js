onError(A, B) {
    return Q => {
      Q.message += `
Please report this to https://github.com/markedjs/marked.`;
      if (A) {
        let Z = "<p>An error occurred:</p><pre>" + zM(Q.message + "", true) + "</pre>";
        if (B) {
          return Promise.resolve(Z);
        }
        return Z;
      }
      if (B) {
        return Promise.reject(Q);
      }
      throw Q;
    };
  }