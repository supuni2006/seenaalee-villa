import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Jumps back to the top of the page every time the route changes. */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
