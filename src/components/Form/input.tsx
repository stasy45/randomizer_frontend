import { FC } from 'react';
import { IField } from './types';
import { useController } from 'react-hook-form';
import { Input, InputProps } from '@/components/Input';
import { checkHasError } from './utils';

export const InputField: FC<IField & InputProps> = (
  {
    name,
    required,
    type = 'number',
    ...rest
  }
) => {

  const {
    field,
    formState: {errors}
  } = useController({
    name,
  });

  const hasError = checkHasError(errors, name);

  return (
    <div>
      <Input
        hasError={ hasError }
        required={ required }
        type={ type }
        { ...field }
        { ...rest }
      />
    </div>
  )
}
