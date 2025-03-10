export const isNumbersOnly = (value: string) => {
  return /^\d+$/gi.test(value);
};
