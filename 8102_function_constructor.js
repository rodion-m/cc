constructor({
    getFn: A = i9.getFn,
    fieldNormWeight: B = i9.fieldNormWeight
  } = {}) {
    this.norm = IR5(B, 3);
    this.getFn = A;
    this.isCreated = false;
    this.setIndexRecords();
  }