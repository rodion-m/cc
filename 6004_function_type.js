get type() {
    return this.tree.language.types[this.typeId] || "ERROR";
  }