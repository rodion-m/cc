delete() {
    t1._ts_parser_delete(this[0]);
    t1._free(this[1]);
    this[0] = 0;
    this[1] = 0;
  }