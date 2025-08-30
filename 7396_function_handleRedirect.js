handleRedirect(A, B) {
    let Q = oyB.parse(A.url || "", true);
    if (Q.pathname !== "/callback") {
      B.writeHead(404);
      B.end();
      return;
    }
    let Z = Q.query.code;
    let G = Q.query.state;
    this.validateAndRespond(Z, G, B);
  }