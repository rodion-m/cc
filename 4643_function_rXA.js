A => typeof A === "string" ? {
  ...aXA,
  name: A
} : {
  ...aXA,
  ...A
}