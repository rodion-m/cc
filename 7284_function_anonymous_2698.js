async () => {
  let A = await eF5();
  return {
    ...(A ? {
      gitStatus: A
    } : {})
  };
}