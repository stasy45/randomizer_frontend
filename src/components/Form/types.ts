export interface IField {
  required?: boolean,
  className?: string,
  name: string,
  disabled?: boolean,
  maxLength?: number,
  maxValue?: number,
}

export type FormMode = 'edit' | 'create';