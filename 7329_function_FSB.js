function FSB() {
  return jt0().map(B => ({
    name: B.name,
    value: process.env[B.name],
    ...B.validate(process.env[B.name])
  })).filter(B => B.status !== "valid");
}