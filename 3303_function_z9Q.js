({
  address: A,
  family: B
}) => {
  if (!P0.isString(A)) {
    throw TypeError("address must be a string");
  }
  return {
    address: A,
    family: B || (A.indexOf(".") < 0 ? 6 : 4)
  };
}