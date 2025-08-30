export type LabResult = LabResultItem[];

type LabResultItem = LabResultValue[];

interface LabResultValue {
  name: string;
  value?: string;
}
