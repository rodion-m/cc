({
  textDecoder: A
}) => {
  let B = A.decode();
  if (B === "") {
    return undefined;
  } else {
    return B;
  }
}