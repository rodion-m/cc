async function Ru() {
  let A = await pW0();
  let B = {
    ...Ou
  };
  let Q = A.filter(I => I.source === "policySettings");
  let Z = A.filter(I => I.source === "userSettings");
  let G = A.filter(I => I.source === "projectSettings");
  let Y = [Z, G, Q];
  for (let I of Y) {
    for (let W of I) {
      B[W.name] = {
        name: W.name,
        description: W.description,
        prompt: W.prompt,
        source: W.source
      };
    }
  }
  return B;
}