export const isSpecialCharacters = (value: string) => {
  return /^[a-zA-Z0-9]*$/.test(value);
};
