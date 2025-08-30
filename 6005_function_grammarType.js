get grammarType() {
    return this.tree.language.types[this.grammarId] || "ERROR";
  }