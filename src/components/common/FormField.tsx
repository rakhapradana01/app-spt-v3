import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';

interface BaseFieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  helperText?: string;
  error?: string;
}

export interface TextInputFieldProps
  extends BaseFieldProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  leftIcon?: ReactNode;
}

export function TextInputField({
  label,
  htmlFor,
  required,
  helperText,
  error,
  leftIcon,
  className = '',
  ...inputProps
}: TextInputFieldProps) {
  return (
    <div className={`espt-field ${className}`.trim()}>
      <label className="espt-field__label" htmlFor={htmlFor}>
        <span>{label}</span>
        {required && <span className="espt-field__req">*</span>}
      </label>

      <div
        className={`espt-input-wrap ${
          error ? 'espt-input-wrap--error' : ''
        }`.trim()}
      >
        {leftIcon && (
          <span className="espt-input-wrap__icon" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        <input
          id={htmlFor}
          className={`espt-input ${leftIcon ? 'espt-input--with-icon' : ''}`}
          aria-invalid={Boolean(error)}
          {...inputProps}
        />
      </div>

      {error ? (
        <span className="espt-field__error">{error}</span>
      ) : (
        helperText && <span className="espt-field__help">{helperText}</span>
      )}
    </div>
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFieldProps
  extends BaseFieldProps,
    Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  options: SelectOption[];
}

export function SelectField({
  label,
  htmlFor,
  required,
  helperText,
  error,
  options,
  className = '',
  ...selectProps
}: SelectFieldProps) {
  return (
    <div className={`espt-field ${className}`.trim()}>
      <label className="espt-field__label" htmlFor={htmlFor}>
        <span>{label}</span>
        {required && <span className="espt-field__req">*</span>}
      </label>

      <select
        id={htmlFor}
        className={`espt-field-select ${
          error ? 'espt-field-select--error' : ''
        }`.trim()}
        aria-invalid={Boolean(error)}
        {...selectProps}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error ? (
        <span className="espt-field__error">{error}</span>
      ) : (
        helperText && <span className="espt-field__help">{helperText}</span>
      )}
    </div>
  );
}

export interface TextareaFieldProps
  extends BaseFieldProps,
    Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {}

export function TextareaField({
  label,
  htmlFor,
  required,
  helperText,
  error,
  className = '',
  rows = 3,
  ...textareaProps
}: TextareaFieldProps) {
  return (
    <div className={`espt-field ${className}`.trim()}>
      <label className="espt-field__label" htmlFor={htmlFor}>
        <span>{label}</span>
        {required && <span className="espt-field__req">*</span>}
      </label>

      <textarea
        id={htmlFor}
        rows={rows}
        className={`espt-textarea ${error ? 'espt-textarea--error' : ''}`.trim()}
        aria-invalid={Boolean(error)}
        {...textareaProps}
      />

      {error ? (
        <span className="espt-field__error">{error}</span>
      ) : (
        helperText && <span className="espt-field__help">{helperText}</span>
      )}
    </div>
  );
}

interface SwitchFieldProps {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function SwitchField({
  id,
  label,
  description,
  checked,
  onChange,
}: SwitchFieldProps) {
  return (
    <div className="espt-switch-row">
      <div className="espt-switch-row__text">
        <label htmlFor={id} className="espt-switch-row__label">
          {label}
        </label>
        {description && (
          <span className="espt-switch-row__desc">{description}</span>
        )}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`espt-switch ${checked ? 'espt-switch--on' : ''}`}
      >
        <span className="espt-switch__thumb" />
      </button>
    </div>
  );
}
