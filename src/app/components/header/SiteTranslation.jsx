"use client";

import { useEffect, useState } from "react";
import { languages } from "../services/languages";

let widget;
function loadWidget() {
  if (!widget) {
    window.gtranslateSettings = {
      default_language: "en",
      languages: Object.keys(languages),
      wrapper_selector: "#site-translator",
      detect_browser_language: false,
    };
    widget = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.gtranslate.net/widgets/latest/dropdown.js";
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }
  return widget;
}

// Restore the original text nodes before changing languages or navigating away.
export function restoreEnglish() {
  window.__GT?.translator?.revert();
  document.documentElement.lang = "en";
  document.documentElement.removeAttribute("dir");
}

export default function SiteTranslation({ language }) {
  const [failed, setFailed] = useState(null);
  useEffect(() => {
    if (language === "en") return;
    let disposed = false;
    let timer;
    function failedTranslation() {
      if (disposed) return;
      clearTimeout(timer);
      setFailed(language);
    }
    // The widget replaces text nodes. Give React time to hydrate streamed page content first.
    function translatePage() {
      if (disposed) return;
      timer = setTimeout(failedTranslation, 20000);
      loadWidget().then(() => {
        if (disposed) return;
        window.doGTranslate("en|" + language);
        function watchResult() {
          if (disposed) return;
          const translator = window.__GT?.translator;
          if (!translator) return failedTranslation();
          function finish() {
            if (disposed) return;
            if (translator.error) return failedTranslation();
            clearTimeout(timer);
            setFailed(null);
            document.documentElement.lang = language;
            document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
          }
          if (translator.finished || translator.error) finish();
          else translator.resultCallback = finish;
        }
        if (window.__GT?.translator) watchResult();
        else {
          window.gt_translate_script.addEventListener("load", watchResult, { once: true });
          window.gt_translate_script.addEventListener("error", failedTranslation, { once: true });
        }
      }).catch(failedTranslation);
    }
    let idle;
    function afterLoad() {
      timer = setTimeout(() => {
        if (window.requestIdleCallback) idle = window.requestIdleCallback(translatePage, { timeout: 1800 });
        else translatePage();
      }, 650);
    }
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });
    return () => {
      window.removeEventListener("load", afterLoad);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      disposed = true;
      clearTimeout(timer);
    };
  }, [language]);
  return <>
    <div id="site-translator" hidden translate="no" />
    {failed === language && <div className="translation-warning" role="status" translate="no">
      Translation unavailable. <button type="button" onClick={() => location.reload()}>Retry</button>
      <button type="button" aria-label="Dismiss" onClick={() => setFailed(null)}>×</button>
    </div>}
  </>;
}
