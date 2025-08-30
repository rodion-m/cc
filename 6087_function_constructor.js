constructor(B, Q) {
    Ze(B);
    this[0] = Q;
    this.types = new Array(t1._ts_language_symbol_count(this[0]));
    for (let Z = 0, G = this.types.length; Z < G; Z++) {
      if (t1._ts_language_symbol_type(this[0], Z) < 2) {
        this.types[Z] = t1.UTF8ToString(t1._ts_language_symbol_name(this[0], Z));
      }
    }
    this.fields = new Array(t1._ts_language_field_count(this[0]) + 1);
    for (let Z = 0, G = this.fields.length; Z < G; Z++) {
      let Y = t1._ts_language_field_name_for_id(this[0], Z);
      if (Y !== 0) {
        this.fields[Z] = t1.UTF8ToString(Y);
      } else {
        this.fields[Z] = null;
      }
    }
  }