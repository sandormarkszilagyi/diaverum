import type { LabResult } from "./domain";
import { parseLabResult } from "./parseLabResult";

const defaultInput = `
# line skip
header1|header2|header3
value1-1|value1-2|value1-3
value2-1|value2-2|value2-3
`;

const emptyLines = `

`;

const extraLines = `
# 1
# 2
# 2
`;

const defaultExpectedOutput: LabResult = [
  [
    { name: "header1", value: "value1-1" },
    { name: "header2", value: "value1-2" },
    { name: "header3", value: "value1-3" },
  ],
  [
    { name: "header1", value: "value2-1" },
    { name: "header2", value: "value2-2" },
    { name: "header3", value: "value2-3" },
  ],
];

describe("parse lab result function", () => {
  it("returns correct result for basic input", () => {
    const result = parseLabResult(defaultInput);
    expect(result).toEqual(defaultExpectedOutput);
  });
  it("returns correct result for empty value", () => {
    const input = defaultInput.replace("value1-2", "");
    const expectedOutput = defaultExpectedOutput.map((line) =>
      line.map((item) => {
        if (item.value === "value1-2") {
          return { ...item, value: "" };
        }

        return item;
      })
    );

    const result = parseLabResult(input);
    expect(result).toEqual(expectedOutput);
  });
  it("skips line with missing value", () => {
    const input = defaultInput.replace("|value1-2", "");
    const expectedOutput = defaultExpectedOutput.filter((_, i) => i !== 0);

    const result = parseLabResult(input);
    expect(result).toEqual(expectedOutput);
  });
  it("skips empty lines", () => {
    const input = defaultInput.replace("# line skip", emptyLines);

    const result = parseLabResult(input);
    expect(result).toEqual(defaultExpectedOutput);
  });
  it("skips extra lines", () => {
    const input = defaultInput.replace("# line skip", extraLines);

    const result = parseLabResult(input);
    expect(result).toEqual(defaultExpectedOutput);
  });
  it("trims values and headers", () => {
    const input = defaultInput
      .replace("header1", " header1 ")
      .replace("value1-1", " value1-1 ");

    const result = parseLabResult(input);
    expect(result).toEqual(defaultExpectedOutput);
  });
});
