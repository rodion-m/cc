constructor({
    message: A
  } = {}) {
    super(undefined, undefined, A || "Request was aborted.", undefined);
  }