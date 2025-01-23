declare module 'yup' {
  interface StringSchema {
    isPhoneNumber(message: string): StringSchema<string>;
  }

  interface StringSchema {
    isValidName(message: string): StringSchema<string>;
  }
}

export const yup: StringSchemaConstructor;
