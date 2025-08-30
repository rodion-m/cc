class KP extends Jw {
  constructor({
    message: A
  } = {}) {
    super({
      message: A ?? "Request timed out."
    });
  }
}