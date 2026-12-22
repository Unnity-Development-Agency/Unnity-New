"use client";

import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from "react";
import { Check, ChevronDown, MapPin, Search, X } from "lucide-react";
import Image from "next/image";
import { markets, parsePreference, preferenceCookie, preferenceValue, preferredPath, serviceRoute } from "../services/preferences";
import { languages } from "../services/languages";
import { pickerText } from "./pickerText";
import { restoreEnglish } from "./SiteTranslation";
import "./location-picker.css";

const flags = { india: "in", "united-states": "us", australia: "au", singapore: "sg", "united-arab-emirates": "ae", "united-kingdom": "gb" };
function subscribe(update) {
  window.addEventListener("market-change", update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener("market-change", update);
    window.removeEventListener("pageshow", update);
  };
}
const snapshot = () => document.cookie.split("; ").find(value => value.startsWith(preferenceCookie + "="))?.split("=")[1] || "";

export function useMarket(pathname) {
  const saved = parsePreference(useSyncExternalStore(subscribe, snapshot, () => ""));
  const route = serviceRoute(pathname);
  const active = route || saved || { market: markets[0], city: "Delhi" };
  return { saved: Boolean(saved), market: active.market, city: active.city, language: saved?.language || "en" };
}

function Flag({ market }) {
  return <Image src={"/flags/" + flags[market.slug] + ".svg"} alt="" width={24} height={18} unoptimized />;
}

export default function LocationPicker({ current, onOpen }) {
  const dialog = useRef(null);
  const [draft, setDraft] = useState(null);
  const [field, setField] = useState(null);
  const [welcome, setWelcome] = useState(false);
  const [query, setQuery] = useState("");
  const [error, setError] = useState(false);
  const { market, city, language } = draft || current;
  const text = pickerText(language);
  const savedText = pickerText(current.language);
  const choices = market.cities.filter(name => name.toLowerCase().includes(query.toLowerCase().trim()));
  function open(firstVisit = false) {
    setWelcome(firstVisit);
    setField(null);
    onOpen();
    setDraft(current);
    setQuery("");
    setError(false);
    dialog.current.showModal();
    dialog.current.querySelector("#market-title").focus({ preventScroll: true });
    dialog.current.querySelector(".location-body").scrollTop = 0;
  }
  const showWelcome = useEffectEvent(() => {
    if (parsePreference(snapshot()) || document.querySelector("dialog[open], #primary-navigation.block") ||
        dialog.current.closest("[inert]")) return;
    try { if (sessionStorage.getItem("market-dismissed")) return; } catch {}
    open(true);
  });
  useEffect(() => {
    const timer = setTimeout(showWelcome, 900);
    return () => clearTimeout(timer);
  }, []);
  function toggleField(next) {
    setField(field === next ? null : next);
    setQuery("");
  }
  function confirm() {
    const value = preferenceValue(draft);
    document.cookie = preferenceCookie + "=" + value + "; Path=/; Max-Age=31536000; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : "");
    if (snapshot() !== value) {
      setError(true);
      return;
    }
    const url = new URL(location.href);
    const route = serviceRoute(url.pathname);
    if (route) {
      url.pathname = preferredPath(draft, route.slug);
      url.searchParams.delete("city");
      url.searchParams.delete("country");
    }
    dialog.current.close();
    if (current.language !== "en" && current.language !== language) {
      restoreEnglish();
      if (url.href === location.href) location.reload();
      else location.assign(url.href);
      return;
    }
    window.dispatchEvent(new Event("market-change"));
    if (url.href !== location.href) location.assign(url.href);
  }
  return <>
    <button type="button" className="market-trigger" translate="no" title={current.city + ", " + current.market.name} aria-haspopup="dialog"
      aria-label={savedText.title + ", " + current.city}
      onClick={() => open()}>
      {current.saved ? <i className="market-live" aria-hidden="true" /> : <MapPin size={14} aria-hidden="true" />}
      <span>{current.saved ? current.city + ", " + (current.market.name.length > 9 ? flags[current.market.slug].toUpperCase().replace("GB", "UK") : current.market.name) : savedText.location}</span>

    </button>
    <dialog className="market-sheet" translate="no" dir={language === "ar" ? "rtl" : "ltr"} ref={dialog} aria-labelledby="market-title" data-lenis-prevent
      lang={language} onCancel={event => {
        if (field) { event.preventDefault(); setField(null); }
      }}
      onClose={() => {
        if (welcome) { try { sessionStorage.setItem("market-dismissed", "1"); } catch {} }
        setDraft(null);
      }}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div className="location-shell" onPointerDown={event => { if (!event.target.closest(".market-field")) setField(null); }}>
        <div className="location-top">
          <Image className="market-logo" src="/images/unnity-logo.png" width={65} height={36} alt="Unnity" />
          <button type="button" aria-label={text.close} onClick={() => dialog.current.close()}><X size={20} /></button>
        </div>
        <div className="location-intro">
          <h2 id="market-title" tabIndex={-1}>{text.title}</h2>
          <p>{text.intro}</p>
        </div>
        <div className="location-body">
          <div className="market-field">
            <span id="country-label">{text.country}</span>
            <button type="button" className="market-select" aria-labelledby="country-label country-value"
              aria-expanded={field === "country"} aria-controls="market-countries" onClick={() => toggleField("country")}>
              <Flag market={market} /><span id="country-value">{market.name}</span><ChevronDown size={17} />
            </button>
            <div className="market-list" id="market-countries" hidden={field !== "country"}>
              {markets.map(item => <button type="button" key={item.slug} aria-pressed={item.slug === market.slug}
                onClick={() => {
                  if (item !== market) setDraft({ ...draft, market: item, city: "" });
                  toggleField("city");
                  dialog.current.querySelector("#city-trigger").focus();
                }}>
                <Flag market={item} />{item.name}{item === market && <Check size={16} />}
              </button>)}
            </div>
          </div>
          <div className="market-field">
            <span id="city-label">{text.city}</span>
            <button type="button" className="market-select" id="city-trigger" aria-labelledby="city-label city-value"
              aria-expanded={field === "city"} aria-controls="market-cities" onClick={() => toggleField("city")}>
              <span id="city-value">{city || (text.choose)}</span><ChevronDown size={17} />
            </button>
            <div className="market-list" id="market-cities" hidden={field !== "city"}>
              {market.cities.length > 8 && <label className="market-search">
                <Search size={17} />
                <input type="search" placeholder={text.search} aria-label={text.search}
                  value={query} onChange={event => setQuery(event.target.value)} />
              </label>}
              {choices.map(name => <button type="button" key={name} aria-pressed={city === name}
                onClick={() => {
                  setDraft({ ...draft, city: name });
                  toggleField(null);
                  dialog.current.querySelector("#city-trigger").focus();
                }}>
                {name}{city === name && <Check size={15} />}
              </button>)}
              {!choices.length && <p role="status">{text.empty}</p>}
            </div>
          </div>
        </div>
        <div className="location-actions">
          <label className="market-field market-language">
            <span>{text.languageLabel}</span>
            <select className="market-select" aria-label={text.languageLabel} value={language}
              onChange={event => setDraft({ ...draft, language: event.target.value })}>
              {Object.entries(languages).map(([code, name]) => <option lang={code} key={code} value={code}>{name}</option>)}
            </select>
            <ChevronDown size={17} aria-hidden="true" />
          </label>
          {language !== "en" && <p className="translation-note">{text.automatic}</p>}
          {error && <p role="alert">{text.cookies}</p>}
          <div className="market-buttons">
            <button type="button" className="market-skip" onClick={() => dialog.current.close()}>
              {welcome ? text.later : text.cancel}
            </button>
            <button type="button" disabled={!city} className="market-confirm" onClick={confirm}>
              {text.confirm}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  </>;
}
