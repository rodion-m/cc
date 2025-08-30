({
  input: A,
  inputFile: B,
  stdio: Q
}) => A === undefined && B === undefined && Q === undefined ? {
  stdin: "inherit"
} : {}