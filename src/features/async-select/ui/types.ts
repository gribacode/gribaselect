import type { AriaAttributes } from "react";

import type { Choice, LoadOptions } from "../model/types.js";

/** Props for a controlled async selection. ARIA attributes follow the active control. */
export type AsyncSelectProps = AriaAttributes & {
  /** Connects the external label to the search input or clear button. */
  id: string;
  /** Name of the hidden input that carries the selected value. */
  name: string;

  /** The selected choice, or null to show the search input. */
  value: Choice | null;
  /** Called on selection and with null when the user clears the choice. */
  onChange: (choice: Choice | null) => void;

  /** Disables interaction and cancels pending searches. */
  disabled?: boolean;
  /** Applies to the search input. Validate the choice separately to require a selection. */
  required?: boolean;

  /** Keep this function stable between renders. A new reference restarts the request. */
  load: LoadOptions;
  /** First-page debounce in milliseconds. Defaults to 250. */
  delay?: number;
};
