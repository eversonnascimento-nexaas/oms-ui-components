import { nanoid } from 'nanoid';
import { create } from 'zustand';

export type Field = {
  [key: string]: FieldError;
};

type FieldError = {
  code: string;
  message: string;
};

type ValidationError = {
  id?: string;
  code: string;
  message: string;
  path?: string[];
  position?: number;
};

type FieldErrorsStore = {
  field: Field;
  addValidationError: (
    validationErrors: ValidationError[]
  ) => void;
  dismissAllValidationErrors?: () => void;
};

export const useFieldErrorsStore = create<FieldErrorsStore>(
  (set) => ({
    field: {},
    addValidationError: (validationErrors) =>
      set((state) => {
        let fieldErrorsByPath = {};
        validationErrors?.forEach(
          ({ position, path, code, message }) => {
            path?.shift();
            if (position !== null) {
              path?.splice(1, 0, position?.toString());
            }

            const fieldPathWithPosition = path
              .join('.')
              .replace('.', '');

            fieldErrorsByPath = {
              ...fieldErrorsByPath,
              [fieldPathWithPosition]: {
                code,
                message,
              },
            };
          }
        );

        return {
          ...state,
          field: {
            ...fieldErrorsByPath,
          },
        };
      }),
    dismissAllValidationErrors: () =>
      set((state) => ({
        field: {},
      })),
  })
);
