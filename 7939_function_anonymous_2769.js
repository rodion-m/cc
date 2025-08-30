async () => {
  return (await GA1()).filter(B => B.type === "prompt");
}