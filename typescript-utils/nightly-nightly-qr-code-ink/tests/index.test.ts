import { generateAsciiQr } from "../src/index";\n\ndescribe("generateAsciiQr", () => {\n  test("produces a predictable 5×5 pattern for input 'A'", () => {\n    const expected = `█ █ █\n █ █ \n█ █ █\n █ █ \n█ █ █`;
    const result = generateAsciiQr("A", 5);
    expect(result).toBe(expected);
  });\n\n  test("different inputs yield different patterns", () => {\n    const a = generateAsciiQr("foo", 7);
    const b = generateAsciiQr("bar", 7);
    expect(a).not.toBe(b);
  });\n});\n
