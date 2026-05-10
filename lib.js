export function capitalize(str) {
  return String(str).charAt(0).toUpperCase() + String(str).slice(1);
}

export function reverse(str) {
  return String(str).split("").reverse().join("");
}

export const Calculator = () => {
  const add = (num1, num2) => {
    return num1 + num2;
  };

  const subtract = (num1, num2) => {
    return num1 - num2;
  };

  const multiply = (num1, num2) => {
    return num1 * num2;
  };

  const divide = (num1, num2) => {
    return num1 / num2;
  };

  return {
    add,
    subtract,
    multiply,
    divide,
  };
};

function isAlpha(char) {
  return /^[A-Z]$/i.test(char);
}

function isLower(char) {
  if (char === char.toLowerCase()) return true;

  return false;
}

export function caesarCipher(str, offset = 0) {
  let result = "";
  for (let c of str) {
    if (!isAlpha(c)) {
      result += c;
    } else {
      let wrappedOffset = c.charCodeAt() + offset;
      if (
        (wrappedOffset > 65 && wrappedOffset < 90) ||
        (wrappedOffset > 97 && wrappedOffset < 122)
      ) {
        result += String.fromCharCode(wrappedOffset);
      } else {
        let base = isLower(c) ? 97 : 65;
        // normalize modulo because js returns negative
        wrappedOffset = ((((wrappedOffset - base) % 26) + 26) % 26) + base;
        result += String.fromCharCode(wrappedOffset);
      }
    }
  }

  return result;
}

export function analyzeArray(arr) {
  if (!arr || arr.length < 1)
    return { length: 0, average: null, min: null, max: null };
  let min = arr[0];
  let max = arr[0];
  let sum = 0;
  for (let i of arr) {
    if (i < min) min = i;
    if (i > max) max = i;
    sum += i;
  }

  return {
    length: arr.length,
    min,
    max,
    average: +(sum / arr.length).toFixed(2),
  };
}

console.log(analyzeArray([2, 3]).length);
