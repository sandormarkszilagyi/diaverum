export const getErrorMessage = (error: unknown): string => {
  console.error(error);
  return "An unknown error occurred";
};
