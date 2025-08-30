function ASB(A) {
  return Object.entries(A).map(([B, Q]) => ({
    label: Q?.name ?? ZV5,
    value: B,
    description: Q?.description ?? GV5
  }));
}