export const checkHasError = (errors: Record<string, any>, name: string) => {
  const error = name.split('.').reduce((res, key) => res ? res[key] : null, errors)
  return !!error;
}
