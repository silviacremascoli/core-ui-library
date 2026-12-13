// Fieldset Component - Shared TypeScript Types
// Used by all framework implementations (React, Vue, Twig)

export interface FieldsetProps {
  /** Group label rendered as a <legend> element: the correct semantic way to
      name a group of controls, announced by screen readers as the group name */
  legend?: string;

  /** Controls grouped inside the fieldset */
  children?: string | React.ReactNode;

  /** Disables every control in the group (native fieldset behavior: the group
      is announced as disabled and its controls are excluded from submission) */
  disabled?: boolean;

  /** Additional CSS class name(s) */
  className?: string;
}

export interface FieldsetArgs {
  legend?: string;
  content?: string;
  disabled?: boolean;
  className?: string;
}
