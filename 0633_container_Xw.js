class Xw extends My2 {
  constructor(A, B, Q, Z) {
    super(A, B, Q, Z);
    this.data = Q.data || [];
    this.has_more = Q.has_more || false;
    this.first_id = Q.first_id || null;
    this.last_id = Q.last_id || null;
  }
  getPaginatedItems() {
    return this.data ?? [];
  }
  hasNextPage() {
    if (this.has_more === false) {
      return false;
    }
    return super.hasNextPage();
  }
  nextPageRequestOptions() {
    if (this.options.query?.before_id) {
      let B = this.first_id;
      if (!B) {
        return null;
      }
      return {
        ...this.options,
        query: {
          ...sW0(this.options.query),
          before_id: B
        }
      };
    }
    let A = this.last_id;
    if (!A) {
      return null;
    }
    return {
      ...this.options,
      query: {
        ...sW0(this.options.query),
        after_id: A
      }
    };
  }
}