import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the top on route change, unless the navigation opts out with
// `state={{ preserveScroll: true }}` (e.g. opening/closing a drawer overlay).
export default function ScrollToTop() {
  const { pathname, state } = useLocation();
  const preserveScroll = Boolean(state?.preserveScroll);

  useEffect(() => {
    if (!preserveScroll) window.scrollTo(0, 0);
  }, [pathname, preserveScroll]);

  return null;
}
