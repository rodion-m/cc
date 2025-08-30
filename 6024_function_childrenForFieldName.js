childrenForFieldName(A) {
    let B = this.tree.language.fields.indexOf(A);
    if (B !== -1 && B !== 0) {
      return this.childrenForFieldId(B);
    }
    return [];
  }