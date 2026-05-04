// /app/analytics.tsx
"use client";

import { useEffect } from "react";
import ReactGA from "react-ga4";

export default function Analytics() {
  useEffect(() => {
    ReactGA.initialize("G-XG3E36PM2H");

    ReactGA.send({
      hitType: "pageview",
      page: window.location.pathname,
    });
  }, []);

  return null;
}