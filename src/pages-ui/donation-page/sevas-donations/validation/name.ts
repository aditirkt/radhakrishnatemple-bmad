export const isName = (name: string): boolean => {
  return /^[a-z ,.'-]+$/gi.test(name);
};
