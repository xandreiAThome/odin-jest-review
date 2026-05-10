import { capitalize, reverse, Calculator, caesarCipher, analyzeArray } from "./lib";
import { beforeEach, describe, expect, test } from "@jest/globals";

describe("capitalize function", () => {
  test("Capitalize first char of a str", () => {
    expect(capitalize("hello world")).toBe("Hello world");
  });

  test("already capitalized string returns the same string", () => {
    expect(capitalize("HELLO")).toBe("HELLO");
  });

  test("string with leading space will not be modified", () => {
    expect(capitalize("  hello")).toBe("  hello");
  });

  test("single char will still be capitalized", () => {
    expect(capitalize("h")).toBe("H");
  });

  test("non alpha characters not modified", () => {
    expect(capitalize("3ello")).toBe("3ello");
  });
});

describe("reverse string function", () => {
  test("Reverse given string", () => {
    expect(reverse("hello")).toBe("olleh");
  });

  test("empty string returns empty", () => {
    expect(reverse("")).toBe("");
  });

  test("single character returns itself", () => {
    expect(reverse("a")).toBe("a");
  });

  test("palindrome returns the same string", () => {
    expect(reverse("racecar")).toBe("racecar");
  });

  test("string with spaces is reversed correctly", () => {
    expect(reverse("hello world")).toBe("dlrow olleh");
  });

  test("string with numbers", () => {
    expect(reverse("123abc")).toBe("cba321");
  });

  test("non-string input is coerced", () => {
    expect(reverse(123)).toBe("321");
  });
});

describe("Calculator with correct basic arithmetic", () => {
  let calc;
  beforeEach(() => {
    calc = Calculator();
  });

  describe("add", () => {
    test("adds two positive numbers", () => {
      expect(calc.add(1, 2)).toBe(3);
    });

    test("adds positive and negative numbers", () => {
      expect(calc.add(5, -3)).toBe(2);
    });

    test("adds two negative numbers", () => {
      expect(calc.add(-4, -6)).toBe(-10);
    });

    test("adds floating point numbers", () => {
      expect(calc.add(0.1, 0.2)).toBeCloseTo(0.3);
    });

    test("adds zero", () => {
      expect(calc.add(7, 0)).toBe(7);
    });
  });

  describe("subtract", () => {
    test("subtracts two positive numbers", () => {
      expect(calc.subtract(5, 3)).toBe(2);
    });

    test("subtracts resulting in negative", () => {
      expect(calc.subtract(3, 5)).toBe(-2);
    });

    test("subtracts negative numbers", () => {
      expect(calc.subtract(5, -3)).toBe(8);
    });

    test("subtracts zero", () => {
      expect(calc.subtract(7, 0)).toBe(7);
    });
  });

  describe("multiply", () => {
    test("multiplies two positive numbers", () => {
      expect(calc.multiply(3, 4)).toBe(12);
    });

    test("multiplies by zero", () => {
      expect(calc.multiply(5, 0)).toBe(0);
    });

    test("multiplies by negative", () => {
      expect(calc.multiply(3, -2)).toBe(-6);
    });

    test("multiplies two negatives", () => {
      expect(calc.multiply(-3, -4)).toBe(12);
    });
  });

  describe("divide", () => {
    test("divides two positive numbers", () => {
      expect(calc.divide(10, 2)).toBe(5);
    });

    test("divides resulting in decimal", () => {
      expect(calc.divide(5, 2)).toBe(2.5);
    });

    test("divides by negative", () => {
      expect(calc.divide(10, -2)).toBe(-5);
    });

    test("divides zero by a number", () => {
      expect(calc.divide(0, 5)).toBe(0);
    });

    test("division by zero returns Infinity", () => {
      expect(calc.divide(5, 0)).toBe(Infinity);
    });
  });
});

describe("caesarCipher", () => {
  test("shifts lowercase letters forward", () => {
    expect(caesarCipher("abc", 3)).toBe("def");
  });

  test("wraps from z to a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
  });

  test("preserves case", () => {
    expect(caesarCipher("AbC", 1)).toBe("BcD");
  });

  test("shifts uppercase letters and wraps", () => {
    expect(caesarCipher("XYZ", 3)).toBe("ABC");
  });

  test("leaves non-alphabetic characters unchanged", () => {
    expect(caesarCipher("hello, world!", 5)).toBe("mjqqt, btwqi!");
  });

  test("shift of 0 returns original string", () => {
    expect(caesarCipher("hello", 0)).toBe("hello");
  });

  test("large shift factors wrap around", () => {
    expect(caesarCipher("abc", 26)).toBe("abc");
  });

  test("very large shift factor", () => {
    expect(caesarCipher("abc", 52)).toBe("abc");
  });

  test("negative shift shifts backward", () => {
    expect(caesarCipher("def", -3)).toBe("abc");
  });

  test("negative shift wraps from a to z", () => {
    expect(caesarCipher("abc", -3)).toBe("xyz");
  });

  test("empty string returns empty string", () => {
    expect(caesarCipher("", 5)).toBe("");
  });

  test("single character shift", () => {
    expect(caesarCipher("a", 1)).toBe("b");
  });

  test("single character wrapping", () => {
    expect(caesarCipher("z", 1)).toBe("a");
  });

  test("string with only non-alpha characters", () => {
    expect(caesarCipher("123!@#", 5)).toBe("123!@#");
  });

  test("shifts across multiple wrap-arounds", () => {
    expect(caesarCipher("abc", 26 * 3 + 1)).toBe("bcd");
  });

  test("mixed case with wrapping in both cases", () => {
    expect(caesarCipher("aZzY", 1)).toBe("bAaZ");
  });
});

describe("analyzeArray", () => {
  test("returns average, min, max, and length for a normal array", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  test("single element array", () => {
    expect(analyzeArray([5])).toEqual({
      average: 5,
      min: 5,
      max: 5,
      length: 1,
    });
  });

  test("array with negative numbers", () => {
    expect(analyzeArray([-3, -1, -7])).toEqual({
      average: -3.67,
      min: -7,
      max: -1,
      length: 3,
    });
  });

  test("array with floats results in expected average", () => {
    expect(analyzeArray([1.5, 2.5, 3.5])).toEqual({
      average: 2.5,
      min: 1.5,
      max: 3.5,
      length: 3,
    });
  });

  test("array with same values", () => {
    expect(analyzeArray([3, 3, 3])).toEqual({
      average: 3,
      min: 3,
      max: 3,
      length: 3,
    });
  });

  test("empty array returns null for values and length 0", () => {
    expect(analyzeArray([])).toEqual({
      average: null,
      min: null,
      max: null,
      length: 0,
    });
  });

  test("average is rounded to two decimal places", () => {
    expect(analyzeArray([1, 2])).toEqual({
      average: 1.5,
      min: 1,
      max: 2,
      length: 2,
    });
  });
});
