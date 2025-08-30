_parse(A) {
    let B = this._def.innerType._parse(A);
    let Q = Z => {
      if (Ry(Z)) {
        Z.value = Object.freeze(Z.value);
      }
      return Z;
    };
    if ($i(B)) {
      return B.then(Z => Q(Z));
    } else {
      return Q(B);
    }
  }