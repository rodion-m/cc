_parseSync(A) {
    let B = this._parse(A);
    if ($i(B)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return B;
  }