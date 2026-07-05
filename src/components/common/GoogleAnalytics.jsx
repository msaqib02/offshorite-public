import { useEffect, useState } from "react";
import { siteConfig } from "../../config/siteConfig";
import { CONSENT_EVENT, CONSENT_KEY } from "./CookieConsent";

const GA_SCRIPT_ID = "google-analytics-script";

function hasAnalyticsConsent() {
  try {
    const storedConsent = window.localStorage.getItem(CONSENT_KEY);
    if (!storedConsent) return false;
    return JSON.parse(storedConsent).value === "accepted";
  } catch {
    return false;
  }
}

function loadGoogleAnalytics(measurementId) {
  if (!measurementId || window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  if (!document.getElementById(GA_SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = GA_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  window.gtag("js", new Date());
  window.gtag("config", measurementId, { anonymize_ip: true });
}

export function GoogleAnalytics() {
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);
  const measurementId = siteConfig.analytics.googleMeasurementId;

  useEffect(() => {
    setAnalyticsAllowed(hasAnalyticsConsent());

    const updateConsent = () => setAnalyticsAllowed(hasAnalyticsConsent());
    window.addEventListener(CONSENT_EVENT, updateConsent);
    window.addEventListener("storage", updateConsent);

    return () => {
      window.removeEventListener(CONSENT_EVENT, updateConsent);
      window.removeEventListener("storage", updateConsent);
    };
  }, []);

  useEffect(() => {
    if (analyticsAllowed) loadGoogleAnalytics(measurementId);
  }, [analyticsAllowed, measurementId]);

  return null;
}
