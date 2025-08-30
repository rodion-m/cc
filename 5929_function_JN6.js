function JN6(A, B) {
  let Q = [`socat TCP-LISTEN:3128,fork,reuseaddr,keepalive,keepidle=10,keepintvl=5,keepcnt=3 UNIX-CONNECT:${A} &`, "SANDBOX_SOCAT_PID=$!", "trap \"kill $SANDBOX_SOCAT_PID 2>/dev/null\" EXIT", `eval ${fj1.default.quote([B])}`].join(`
`);
  return `exec bash -c ${fj1.default.quote([Q])}`;
}