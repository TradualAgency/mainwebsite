import { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

// Formuliervelden in v3-stijl (Figma "Form field", 104:1026; varianten Input, Select en Textarea).
// Kleuren komen uit de --hc-*-tokens van de omringende .hc-dark/.hc-light, dus één component werkt
// in de donkere formulierkaart van Contact (105:1023) en in de lichte boekingswidget (110:1531).
//
// Elk veld is label + control + optionele hulptekst + optionele fouttekst. De ref en alle native
// props gaan naar het <input>/<select>/<textarea>, dus het werkt met react-hook-form `register`
// (uncontrolled) én `Controller` (controlled):
//   <FieldInput label="Name" error={errors.name?.message} {...register("name")} />
//
// Toestanden die niet in Figma staan (eigen ontwerp, in lijn met ConceptButton):
// - hover: rand naar --hc-fg-subtle (zoals de secundaire knop);
// - focus: gouden rand plus 1px gouden outline, samen een 2px rand zonder dat het veld verspringt;
// - fout: rand in --hc-ember, focus blijft dan ook ember; fouttekst in ember gemengd met --hc-fg,
//   zodat hij op donker en licht boven 4,5:1 contrast blijft (puur ember haalt op donker ~3,7:1);
// - disabled: halve dekking en not-allowed-cursor.

const controlClass = cn(
  "hc-body-s w-full rounded-lg border border-[var(--hc-border-strong)] bg-[var(--hc-bg)] px-3.5 py-3",
  "text-[var(--hc-fg)] placeholder:text-[var(--hc-fg-subtle)] transition-colors",
  "hover:border-[var(--hc-fg-subtle)]",
  // Outline-kleur staat ook buiten focus al goed, anders laat transition-colors bij focus heel
  // even een ring in de tekstkleur zien.
  "outline-[var(--hc-gold)] focus-visible:border-[var(--hc-gold)] focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-solid",
  "aria-invalid:border-[var(--hc-ember)] aria-invalid:outline-[var(--hc-ember)] aria-invalid:hover:border-[var(--hc-ember)]",
  "aria-invalid:focus-visible:border-[var(--hc-ember)]",
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-[var(--hc-border-strong)]"
);

/** Props die elk veld bovenop de native props krijgt. */
export type FieldProps = {
  /** Zichtbaar label, gekoppeld via htmlFor/id. */
  label: React.ReactNode;
  /** Hulptekst onder het veld (Figma "help"); gekoppeld via aria-describedby. */
  help?: React.ReactNode;
  /** Fouttekst onder het veld. Zet aria-invalid en wordt via aria-describedby voorgelezen. */
  error?: React.ReactNode;
  /**
   * Zet role="alert" op de fouttekst, zodat hij direct wordt voorgelezen zodra hij verschijnt.
   * Standaard uit: gebruik het alleen als er niet al elders een melding voor dezelfde fout is.
   */
  announceError?: boolean;
  /** Klassen op de wrapper (label + control + teksten). */
  className?: string;
  /** Klassen op het <input>/<select>/<textarea> zelf. */
  controlClassName?: string;
};

type FieldA11yProps = {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
};

/** Id, aria-describedby en aria-invalid voor het control, plus de ids van hulp- en fouttekst. */
function useFieldIds(props: FieldA11yProps, help: React.ReactNode, error: React.ReactNode) {
  const generatedId = useId();
  const id = props.id ?? generatedId;
  const hasHelp = help !== undefined && help !== null && help !== false && help !== "";
  const hasError = error !== undefined && error !== null && error !== false && error !== "";
  const helpId = hasHelp ? `${id}-help` : undefined;
  const errorId = hasError ? `${id}-error` : undefined;
  const describedBy = [props["aria-describedby"], helpId, errorId].filter(Boolean).join(" ") || undefined;
  return {
    id,
    helpId,
    errorId,
    controlProps: {
      id,
      "aria-describedby": describedBy,
      "aria-invalid": props["aria-invalid"] ?? (hasError ? true : undefined),
    },
  };
}

/**
 * Gedeelde opmaak rond een control: label, hulptekst en fouttekst. Exporteer je eigen control
 * hierin alleen als FieldInput/FieldSelect/FieldTextarea niet volstaan; geef dan zelf `id`,
 * `aria-describedby` (helpId/errorId) en `aria-invalid` op het control mee.
 */
export function Field({
  id,
  label,
  help,
  helpId,
  error,
  errorId,
  announceError = false,
  className,
  children,
}: {
  id: string;
  label: React.ReactNode;
  help?: React.ReactNode;
  helpId?: string;
  error?: React.ReactNode;
  errorId?: string;
  announceError?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label htmlFor={id} className="hc-button text-[var(--hc-fg)]">
        {label}
      </label>
      {children}
      {helpId && (
        <p id={helpId} className="text-xs leading-[1.5] text-[var(--hc-fg-subtle)]">
          {help}
        </p>
      )}
      {errorId && (
        <p
          id={errorId}
          role={announceError ? "alert" : undefined}
          className="text-xs leading-[1.5] text-[color:color-mix(in_oklab,var(--hc-ember)_65%,var(--hc-fg))]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export type FieldInputProps = FieldProps & Omit<React.ComponentPropsWithoutRef<"input">, "className">;

/** Figma "Form field / Type=Input". */
export const FieldInput = forwardRef<HTMLInputElement, FieldInputProps>(function FieldInput(
  { label, help, error, announceError, className, controlClassName, ...props },
  ref
) {
  const { id, helpId, errorId, controlProps } = useFieldIds(props, help, error);
  return (
    <Field {...{ id, label, help, helpId, error, errorId, announceError, className }}>
      <input ref={ref} {...props} {...controlProps} className={cn(controlClass, controlClassName)} />
    </Field>
  );
});

export type FieldSelectProps = FieldProps &
  Omit<React.ComponentPropsWithoutRef<"select">, "className"> & {
    /**
     * Tekst van een lege eerste optie (value=""), getoond in --hc-fg-subtle zolang die gekozen is.
     * Laat je hem weg, dan staat er geen lege optie.
     */
    placeholder?: string;
  };

/**
 * Figma "Form field / Type=Select": native <select> met eigen chevron. Geef de opties als children.
 * Met `placeholder` komt er een lege eerste optie bij; geef dan "" als default-/startwaarde.
 */
export const FieldSelect = forwardRef<HTMLSelectElement, FieldSelectProps>(function FieldSelect(
  { label, help, error, announceError, className, controlClassName, placeholder, children, ...props },
  ref
) {
  const { id, helpId, errorId, controlProps } = useFieldIds(props, help, error);
  return (
    <Field {...{ id, label, help, helpId, error, errorId, announceError, className }}>
      <div className="relative">
        <select
          ref={ref}
          {...props}
          {...controlProps}
          className={cn(
            controlClass,
            "cursor-pointer appearance-none pr-[2.375rem]",
            "has-[option[value='']:checked]:text-[var(--hc-fg-subtle)]",
            "[&>option]:bg-[var(--hc-bg-100)] [&>option]:text-[var(--hc-fg)]",
            controlClassName
          )}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {children}
        </select>
        <ChevronIcon className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-[var(--hc-fg-muted)]" />
      </div>
    </Field>
  );
});

export type FieldTextareaProps = FieldProps & Omit<React.ComponentPropsWithoutRef<"textarea">, "className">;

/** Figma "Form field / Type=Textarea": 128px hoog, verticaal te vergroten. */
export const FieldTextarea = forwardRef<HTMLTextAreaElement, FieldTextareaProps>(function FieldTextarea(
  { label, help, error, announceError, className, controlClassName, ...props },
  ref
) {
  const { id, helpId, errorId, controlProps } = useFieldIds(props, help, error);
  return (
    <Field {...{ id, label, help, helpId, error, errorId, announceError, className }}>
      <textarea
        ref={ref}
        {...props}
        {...controlProps}
        className={cn(controlClass, "block min-h-32 resize-y", controlClassName)}
      />
    </Field>
  );
});

/** Chevron omlaag, 16×16 (Figma "Chevron" in 104:1026). Decoratief; kleur via currentColor. */
function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={16}
      height={16}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      className={className}
    >
      <path d="M4 6L8 10L12 6" />
    </svg>
  );
}
