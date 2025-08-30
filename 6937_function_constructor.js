constructor(A, B) {
    super(`Model fallback triggered: ${A} -> ${B}`);
    this.originalModel = A;
    this.fallbackModel = B;
    this.name = "FallbackTriggeredError";
  }