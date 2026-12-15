import { useEffect } from "react";

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Luna Signature Stays` : "Luna Signature Stays | Cozy apartment stays in Kuala Lumpur";
  }, [title]);
}
