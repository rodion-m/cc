async *call(A, {
    abortController: B,
    getToolPermissionContext: Q
  }) {
    let Z = Date.now();
    let {
      files: G,
      truncated: Y
    } = await xVA(A.pattern, Zq.getPath(A), {
      limit: 100,
      offset: 0
    }, B.signal, Q());
    yield {
      type: "result",
      data: {
        filenames: G,
        durationMs: Date.now() - Z,
        numFiles: G.length,
        truncated: Y
      }
    };
  }