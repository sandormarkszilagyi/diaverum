export const getRawLabResult = async () => {
  const response = await fetch("/task.txt");
  if (!response.ok) throw new Error("Failed to fetch task");
  return response.text();
};
