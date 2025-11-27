import { FC } from 'react';
import { Button, ButtonProps } from '@/components/Button';
import { useFormState } from 'react-hook-form';

export const ButtonField: FC<ButtonProps> =
  ({
     type = 'submit',
     ...props
   }) => {

    const {
      isSubmitting,
      isLoading,
      isValid
    } = useFormState();

    const disabled = isSubmitting || isLoading || !isValid || props.disabled;

    return (
      <Button
        { ...props }
        type={ type }
        disabled={ disabled }
      />
    );
  }