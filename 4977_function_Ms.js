function Ms() {
  if (o2() && !OG()) {
    return {
      value: null,
      label: "Sonnet",
      description: $g.description
    };
  }
  if (OG()) {
    return {
      value: null,
      label: "Default (recommended)",
      description: $q1()
    };
  }
  return {
    value: null,
    label: "Default (recommended)",
    description: `Use the default model (currently ${WX4(Eq1({
      forDisplay: true
    }))}) · $3/$15 per Mtok`
  };
}