cacheToolOutputSchemas(A) {
    this._cachedToolOutputValidators.clear();
    for (let B of A) {
      if (B.outputSchema) {
        try {
          let Q = this._ajv.compile(B.outputSchema);
          this._cachedToolOutputValidators.set(B.name, Q);
        } catch (Q) {}
      }
    }
  }