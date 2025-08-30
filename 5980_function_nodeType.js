get nodeType() {
    return this.tree.language.types[this.nodeTypeId] || "ERROR";
  }