function LP0(A) {
  return {
    Authorization: `Bearer ${A}`,
    "Content-Type": "application/json"
  };
}