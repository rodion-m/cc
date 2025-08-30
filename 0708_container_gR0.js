class gR0 extends Error {
  constructor(A) {
    super(`Claude Code is unable to fetch from ${A}`);
    this.name = "DomainBlockedError";
  }
}