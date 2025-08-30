class gLB {
    constructor(A, B) {
      this.totalLimit = A;
      this.limitPerCall = B;
      this.totalAllocated = 0;
      this.allocatedPerCall = new Map();
    }
    allocate(A, B) {
      let Z = this.allocatedPerCall.get(B) ?? 0;
      if (this.limitPerCall - Z < A || this.totalLimit - this.totalAllocated < A) {
        return false;
      }
      this.allocatedPerCall.set(B, Z + A);
      this.totalAllocated += A;
      return true;
    }
    free(A, B) {
      if (this.totalAllocated < A) {
        throw new Error(`Invalid buffer allocation state: call ${B} freed ${A} > total allocated ${this.totalAllocated}`);
      }
      this.totalAllocated -= A;
      let Z = this.allocatedPerCall.get(B) ?? 0;
      if (Z < A) {
        throw new Error(`Invalid buffer allocation state: call ${B} freed ${A} > allocated for call ${Z}`);
      }
      this.allocatedPerCall.set(B, Z - A);
    }
    freeAll(A) {
      let Q = this.allocatedPerCall.get(A) ?? 0;
      if (this.totalAllocated < Q) {
        throw new Error(`Invalid buffer allocation state: call ${A} allocated ${Q} > total allocated ${this.totalAllocated}`);
      }
      this.totalAllocated -= Q;
      this.allocatedPerCall.delete(A);
    }
  }