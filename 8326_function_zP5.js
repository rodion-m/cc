(A, B) => {
  switch (B.type) {
    case "focus-next-option":
      {
        if (!A.focusedValue) {
          return A;
        }
        let Q = A.optionMap.get(A.focusedValue);
        if (!Q) {
          return A;
        }
        let Z = Q.next;
        if (!Z) {
          return A;
        }
        if (!(Z.index >= A.visibleToIndex)) {
          return {
            ...A,
            focusedValue: Z.value
          };
        }
        let Y = Math.min(A.optionMap.size, A.visibleToIndex + 1);
        let I = Y - A.visibleOptionCount;
        return {
          ...A,
          focusedValue: Z.value,
          visibleFromIndex: I,
          visibleToIndex: Y
        };
      }
    case "focus-previous-option":
      {
        if (!A.focusedValue) {
          return A;
        }
        let Q = A.optionMap.get(A.focusedValue);
        if (!Q) {
          return A;
        }
        let Z = Q.previous;
        if (!Z) {
          return A;
        }
        if (!(Z.index <= A.visibleFromIndex)) {
          return {
            ...A,
            focusedValue: Z.value
          };
        }
        let Y = Math.max(0, A.visibleFromIndex - 1);
        let I = Y + A.visibleOptionCount;
        return {
          ...A,
          focusedValue: Z.value,
          visibleFromIndex: Y,
          visibleToIndex: I
        };
      }
    case "toggle-focused-option":
      {
        if (!A.focusedValue) {
          return A;
        }
        if (A.value.includes(A.focusedValue)) {
          let Q = new Set(A.value);
          Q.delete(A.focusedValue);
          return {
            ...A,
            previousValue: A.value,
            value: [...Q]
          };
        }
        return {
          ...A,
          previousValue: A.value,
          value: [...A.value, A.focusedValue]
        };
      }
    case "reset":
      return B.state;
  }
}