hasMagic() {
    if (this.options.magicalBraces && this.set.length > 1) {
      return true;
    }
    for (let A of this.set) {
      for (let B of A) {
        if (typeof B !== "string") {
          return true;
        }
      }
    }
    return false;
  }