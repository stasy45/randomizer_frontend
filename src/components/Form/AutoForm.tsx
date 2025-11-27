import { ReactNode, useEffect } from 'react';
import { DefaultValues, FormProvider, Mode, useForm } from 'react-hook-form';

export interface AutoFormProps<T extends Record<string | number | symbol, any>> {
  children: ReactNode,
  defaultValues: DefaultValues<T>,
  onSubmit: (values: T) => Promise<T | void> | T | void,
  className?: string,
  validateMode?: Mode,
  reValidateMode?: Exclude<Mode, 'onTouched' | 'all'>,
}

const isReturnVoid = (value: unknown): value is void => typeof value === 'undefined';

/**
 * @see https://github.com/react-hook-form/react-hook-form/issues/3213#issuecomment-749809245
 *
 * Если количество полей, переданное в defaultValues
 * и зарегистрированное количество полей внутри AutoForm не совпадает,
 * флаг isDirty возращает некорректное значение
 * */

export const AutoForm = <T extends Record<string | number | symbol, any>>(props: AutoFormProps<T>) => {
  const {
    children,
    onSubmit,
    className,
    defaultValues,
    validateMode = 'onChange',
    reValidateMode = 'onChange'
  } = props;

  const methods = useForm({
    defaultValues,
    mode: validateMode,
    reValidateMode: reValidateMode
  });

  useEffect(() => methods.reset(defaultValues), [defaultValues]);

  async function handleFormSubmit(values: T) {
    const result = await onSubmit(values);
    if (!isReturnVoid(result)) {
      methods.reset(result);
    }
  }

  return (
    <FormProvider { ...methods }>
      <form onSubmit={ methods.handleSubmit(handleFormSubmit) } className={ className }>
        { children }
      </form>
    </FormProvider>
  )
}
