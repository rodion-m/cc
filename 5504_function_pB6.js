function pB6(A, B) {
  if (bW0(A) && bW0(B)) {
    return A.display === B.display && lB6(A.pastedContents, B.pastedContents);
  }
  return A === B;
}