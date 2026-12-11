export interface InputProps<T> {
  item: T
  disabled: boolean
  onSubmit: (correct: boolean, given: string) => void
}
