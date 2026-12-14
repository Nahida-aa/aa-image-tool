/* Bridges the header's import/export icon buttons to the editor route.
   The header lives in the root route while the file input and export dialog
   live in the index route; these signals carry the button presses across. */
import { createSignal } from "solid-js";

export const [importRequested, setImportRequested] = createSignal(0);
export const [exportRequested, setExportRequested] = createSignal(0);
export const [hasImage, setHasImage] = createSignal(false);
