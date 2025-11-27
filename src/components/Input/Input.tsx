import { KeyboardEventHandler, forwardRef, JSX } from 'react';
import css from './Input.module.scss';
import cn from 'classnames';


export type InputProps = Omit<JSX.IntrinsicElements['input'], 'ref' | 'value'> & {
  autocomplete?: number,
  value?: number,
  fullWidth?: boolean,
  required?: boolean,
  hasError?: boolean,
  isNumber?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    value,
    disabled,
    className,
    required = false,
    type,
    maxLength = 300,
    autoComplete = 'off',
    hasError,
    isNumber,
    readOnly,
    name,
    ...rest
  } = props;

  const onKeyDown: KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (isNumber && !/[0-9]/.test(e.key) && e.key !== 'Backspace') e.preventDefault();
  }

  return (
    <label
      htmlFor={ name }
      aria-disabled={ disabled }
      aria-readonly={ readOnly }
      className={ cn(css.input__label, {[css.input__error]: hasError}, className) }
    >
      <input
        id={ name }
        ref={ ref }
        type={ type }
        name={ name }
        maxLength={ maxLength }
        autoComplete={ autoComplete }
        disabled={ disabled }
        className={ css.input }
        value={ value }
        onKeyDown={ onKeyDown }
        readOnly={ readOnly }
        { ...rest }
      />
    </label>
  )
})

Input.displayName = 'Input';