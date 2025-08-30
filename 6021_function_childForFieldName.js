childForFieldName(A) {
    let B = this.tree.language.fields.indexOf(A);
    if (B !== -1) {
      return this.childForFieldId(B);
    }
    return null;
  }