readdirCached() {
    let A = this.children();
    return A.slice(0, A.provisional);
  }