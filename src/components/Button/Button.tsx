import { JSX, forwardRef } from 'react';
import css from './Button.module.scss';
import cn from 'classnames';


export type ButtonProps = Omit<JSX.IntrinsicElements['button'], 'children' | 'ref'> & {
  text?: string,
  fullWidth?: boolean;
  isLoading?: boolean
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  const {
    fullWidth,
    className,
    text,
    type = 'button',
    isLoading = false,
    disabled,
    ...restProps
  } = props;

  const classes = cn(css.button, className);

  return (
    <button
      ref={ ref }
      type={ type }
      role="button"
      className={ classes }
      disabled={ isLoading || disabled }
      { ...restProps }
    >
      { text ? text : null }
    </button>
  );
})