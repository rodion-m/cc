async function mU5() {
  let A = await Ld();
  if (A.length === 0) {
    return null;
  }
  return {
    title: "Installation",
    command: "",
    items: A.map(Q => ({
      label: Q,
      type: "info"
    }))
  };
}