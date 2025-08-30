class nY extends Error {
  formattedMessage;
  constructor(A, B) {
    super(A);
    this.formattedMessage = B;
    this.name = "TeleportOperationError";
  }
}