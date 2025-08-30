get currentType() {
    return this.language.types[this.currentTypeId] || "ERROR";
  }