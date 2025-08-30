A => {
  return {
    onExit(B, Q) {
      return A.onExit(B, Q);
    },
    load() {
      return A.load();
    },
    unload() {
      return A.unload();
    }
  };
}