constructor(A = {}) {
    this.endpoint = "https://api.anthropic.com/api/claude_code/metrics";
    this.timeout = A.timeout || 5000;
  }