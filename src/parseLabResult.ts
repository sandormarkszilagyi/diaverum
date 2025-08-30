import type { LabResult } from "./domain";

const delimiter = "|";

export const parseLabResult = (raw: string): LabResult | undefined => {
  if (!raw) {
    return undefined;
  }

  const lines = raw.split("\n");

  let headers: string[] | undefined;
  const labResult = lines.reduce<LabResult>((labResult, line) => {
    // removing empty lines
    if (!line) {
      return labResult;
    }

    // removing extra lines
    if (line.startsWith("#")) {
      return labResult;
    }

    // finding the header
    if (!headers) {
      headers = line.split(delimiter);
      return labResult;
    }

    const values = line.split(delimiter);

    // skipping lines that has missing data, since we do not know which
    // one might be missing
    if (values.length !== headers.length) {
      return labResult;
    }

    const labResultItem = values.map((value, index) => ({
      name: headers?.[index]?.trim() || "",
      value: value?.trim(),
    }));

    labResult.push(labResultItem);

    return labResult;
  }, []);

  return labResult;
};
