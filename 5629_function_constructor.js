constructor(A, B, Q, Z) {
    super(A, B, Q, Z);
    this.data = Q.data || [];
    this.has_more = Q.has_more || false;
    this.first_id = Q.first_id || null;
    this.last_id = Q.last_id || null;
  }