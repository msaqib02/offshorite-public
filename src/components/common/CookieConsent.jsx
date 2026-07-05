import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

export const CONSENT_KEY = "offshorite_cookie_consent";
export const CONSENT_EVENT = "offshorite-cookie-consent-change";

export function CookieConsent() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const storedConsent = window.localStorage.getItem(CONSENT_KEY);
    setVisible(!storedConsent);
  }, []);

  const saveConsent = (value) => {
    window.localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ value, acceptedAt: new Date().toISOString() })
    );
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside className="cookie-consent" aria-label={t.cookie.ariaLabel}>
      <div>
        <strong>{t.cookie.title}</strong>
        <p>{t.cookie.text}</p>
      </div>
      <div className="cookie-consent-actions">
        <button type="button" className="cookie-button secondary" onClick={() => saveConsent("rejected")}>
          {t.cookie.reject}
        </button>
        <button type="button" className="cookie-button primary" onClick={() => saveConsent("accepted")}>
          {t.cookie.accept}
        </button>
      </div>
    </aside>
  );
}
