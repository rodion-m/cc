async (A, B) => {
  let Q = {
    ...process.env
  };
  try {
    A();
    return await B();
  } finally {
    process.env = Q;
  }
}