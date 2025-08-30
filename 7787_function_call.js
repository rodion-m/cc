async *call({
    bash_id: A,
    filter: B
  }) {
    let Q = $y1(A);
    let Z = UuB(Q.stdout, B);
    let G = UuB(Q.stderr, B);
    let {
      truncatedContent: Y
    } = ZT0(yP(Z));
    let {
      truncatedContent: I
    } = ZT0(yP(G));
    let W = Q.stdout.split(`
`).length;
    let J = Q.stderr.split(`
`).length;
    yield {
      type: "result",
      data: {
        ...Q,
        stdout: Y,
        stderr: I,
        stdoutLines: W,
        stderrLines: J,
        timestamp: new Date().toISOString(),
        ...(B && {
          filterPattern: B
        })
      }
    };
  }