function WL6(A) {
  let {
    unquotedContent: B
  } = A;
  let Q = "Command contains shell metacharacters (;, |, or &) in arguments";
  if (/(?:^|\s)["'][^"']*[;&][^"']*["'](?:\s|$)/.test(B)) {
    return {
      behavior: "ask",
      message: "Command contains shell metacharacters (;, |, or &) in arguments"
    };
  }
  if ([/-name\s+["'][^"']*[;|&][^"']*["']/, /-path\s+["'][^"']*[;|&][^"']*["']/, /-iname\s+["'][^"']*[;|&][^"']*["']/].some(G => G.test(B))) {
    return {
      behavior: "ask",
      message: "Command contains shell metacharacters (;, |, or &) in arguments"
    };
  }
  if (/-regex\s+["'][^"']*[;&][^"']*["']/.test(B)) {
    return {
      behavior: "ask",
      message: "Command contains shell metacharacters (;, |, or &) in arguments"
    };
  }
  return {
    behavior: "passthrough",
    message: "No metacharacters"
  };
}