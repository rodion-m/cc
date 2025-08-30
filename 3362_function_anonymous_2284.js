(A, B) => {
    if (A === "beforeunload") {
      process.on("exit", () => {
        if (typeof B === "function") {
          B({});
        } else {
          B.handleEvent({});
        }
      });
    }
  }