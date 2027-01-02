import type { ReactNode } from "react";

/** Shared by every input and textarea, so they all focus alike. */
export const FIELD_CONTROL =
  "w-full px-4 py-2 border border-gray-300 bg-white rounded-lg focus:ring-2 focus:ring-brand focus:border-transparent outline-hidden transition-all dark:border-line-dark dark:bg-card-dark dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:ring-brand-dark-accent";

interface FormFieldProps {
  /** Doubles as the control's `name`, so the payload keys match the labels. */
  id: string;
  label: ReactNode;
  type?: string;
  required?: boolean;
  /** Shows a red asterisk, for a form where most fields may be left empty. */
  requiredMark?: boolean;
  placeholder?: string;
  /** Set on the fields that may be left empty, e.g. "(optional)". */
  optionalNote?: ReactNode;
  /** Makes it a textarea this many lines tall. Without it, a single-line input. */
  rows?: number;
}

/** A labelled input or, given `rows`, a labelled textarea. */
const FormField = ({
  id,
  label,
  type = "text",
  required = false,
  requiredMark = false,
  placeholder,
  optionalNote,
  rows,
}: FormFieldProps) => {
  const control = { id, name: id, required, placeholder };

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-700 mb-2 dark:text-gray-300"
      >
        {label}
        {requiredMark ? (
          <span className="text-red-600 dark:text-red-400" aria-hidden="true">
            {" *"}
          </span>
        ) : null}
        {optionalNote ? (
          <>
            {" "}
            <span className="text-gray-600 font-normal dark:text-gray-400">({optionalNote})</span>
          </>
        ) : null}
      </label>
      {rows ? (
        <textarea {...control} rows={rows} className={`${FIELD_CONTROL} block resize-y`} />
      ) : (
        <input {...control} type={type} className={FIELD_CONTROL} />
      )}
    </div>
  );
};

export default FormField;
