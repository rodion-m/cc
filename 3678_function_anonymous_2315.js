function (A) {
  A[A.None = 0] = "None";
  A[A.UnexpectedEndOfComment = 1] = "UnexpectedEndOfComment";
  A[A.UnexpectedEndOfString = 2] = "UnexpectedEndOfString";
  A[A.UnexpectedEndOfNumber = 3] = "UnexpectedEndOfNumber";
  A[A.InvalidUnicode = 4] = "InvalidUnicode";
  A[A.InvalidEscapeCharacter = 5] = "InvalidEscapeCharacter";
  A[A.InvalidCharacter = 6] = "InvalidCharacter";
}