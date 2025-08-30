(A, B) => ({
  name: `SIGRT${B + 1}`,
  number: Jo0 + B,
  action: "terminate",
  description: "Application-specific signal (realtime)",
  standard: "posix"
})