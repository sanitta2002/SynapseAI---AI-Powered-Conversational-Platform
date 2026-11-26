import type { InputHTMLAttributes } from 'react'

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string
  label: string
  hint?: string
}

export function FormField({ id, label, hint, ...inputProps }: FormFieldProps) {
  return (
    <div className="form-field">
      <div className="field-label-row">
        <label htmlFor={id}>{label}</label>
        {hint && <span className="field-hint">{hint}</span>}
      </div>
      <input id={id} {...inputProps} />
    </div>
  )
}
