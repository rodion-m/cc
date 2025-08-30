function L6A(A) {
  let B = {};
  if (A) {
    for (let Q of A) {
      let [Z, ...G] = Q.split("=");
      if (!Z || G.length === 0) {
        throw new Error(`Invalid environment variable format: ${Q}, environment variables should be added as: -e KEY1=value1 -e KEY2=value2`);
      }
      B[Z] = G.join("=");
    }
  }
  return B;
}