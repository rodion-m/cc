class uR0 extends Error {
  constructor(A) {
    super(`Unable to verify if domain ${A} is safe to fetch. This may be due to network restrictions or enterprise security policies blocking claude.ai.`);
    this.name = "DomainCheckFailedError";
  }
}