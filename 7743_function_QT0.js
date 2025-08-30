function QT0(A, B) {
  return `<command-name>/${A.userFacingName()}</command-name>
          <command-message>${A.userFacingName()}</command-message>
          <command-args>${B}</command-args>`;
}