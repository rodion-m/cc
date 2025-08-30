A => ({
  [Eg1.AND]: Object.keys(A).map(B => ({
    [B]: A[B]
  }))
})