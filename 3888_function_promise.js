async promise() {
    return new Promise((A, B) => {
      this.on(aG, () => B(new Error("stream destroyed")));
      this.on("error", Q => B(Q));
      this.on("end", () => A());
    });
  }