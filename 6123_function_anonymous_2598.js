async A => {
  return ZH0.find(Q => Q.name === A) || (await sN6(A)) || null;
}