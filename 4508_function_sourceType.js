sourceType() {
    if (this._def.schema._def.typeName === eA.ZodEffects) {
      return this._def.schema.sourceType();
    } else {
      return this._def.schema;
    }
  }