import { cssEscape } from "./cssEscape";

export function viewTransitionStyle(name: string | undefined) {
  if (name) {
    return { style: { viewTransitionName: cssEscape(name) } };
  }

  return null;
}
