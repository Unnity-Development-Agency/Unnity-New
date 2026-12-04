"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  FilePenLine,
  Globe2,
  PhoneCall,
  Search,
  X,
} from "lucide-react";
import countries from "./countries.json";
import "./quote-widget.css";

const ROW_HEIGHT = 40;

function CountryPicker({ value, onChange, invalid }) {
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [scrollTop, setScrollTop] = useState(0);
  const root = useRef(null);
  const trigger = useRef(null);
  const search = useRef(null);
  const list = useRef(null);
  const filtered = countries.filter((country) =>
    `${country.name} ${country.code}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const first = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - 3);
  const visible = filtered.slice(first, first + 14);

  useEffect(() => {
    if (!expanded) return;
    search.current?.focus({ preventScroll: true });
    function outside(event) {
      if (!root.current?.contains(event.target)) setExpanded(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [expanded]);

  useEffect(() => {
    if (!expanded || !list.current) return;
    // Only move the list on keyboard navigation, never its dialog or page ancestors.
    const viewport = list.current;
    const top = active * ROW_HEIGHT;
    if (top < viewport.scrollTop) viewport.scrollTop = top;
    else if (top + ROW_HEIGHT > viewport.scrollTop + viewport.clientHeight) {
      viewport.scrollTop = top + ROW_HEIGHT - viewport.clientHeight;
    }
  }, [active, expanded]);

  function openList() {
    setExpanded(true);
    setQuery("");
    setActive(0);
    setScrollTop(0);
  }
  function select(country) {
    onChange(country);
    setExpanded(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <div
      className="quote-country"
      data-filled={Boolean(value)}
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setExpanded(false);
      }}
    >
      <span id="quote-country-label" className="quote-label">
        Country <span>*</span>
      </span>
      <button
        ref={trigger}
        id="quote-country"
        type="button"
        role="combobox"
        aria-required="true"
        className="quote-country-trigger"
        aria-labelledby="quote-country-label quote-country-value"
        aria-haspopup="listbox"
        aria-expanded={expanded}
        aria-controls={expanded ? "quote-countries" : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? "quote-country-error" : undefined}
        onClick={() => (expanded ? setExpanded(false) : openList())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            openList();
          }
        }}
      >
        {value ? (
          <Image
            src={`/flags/${value.code}.svg`}
            width={24}
            height={18}
            alt=""
            unoptimized
          />
        ) : (
          <Globe2 size={18} aria-hidden="true" />
        )}
        <span
          id="quote-country-value"
          className={value ? "" : "quote-placeholder"}
        >
          {value?.name || "Select country"}
        </span>
        <ChevronDown
          size={16}
          className={expanded ? "quote-chevron-open" : ""}
          aria-hidden="true"
        />
      </button>
      <input type="hidden" name="country" value={value?.code || ""} />
      {invalid && (
        <p id="quote-country-error" className="quote-error">
          Please select your country.
        </p>
      )}
      {expanded && (
        <div className="quote-country-popover">
          <div className="quote-country-search">
            <Search size={16} aria-hidden="true" />
            <input
              ref={search}
              type="search"
              placeholder="Search countries..."
              aria-label="Search countries"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded="true"
              aria-controls="quote-countries"
              aria-activedescendant={
                filtered[active] && active >= first && active < first + 14
                  ? `quote-country-${filtered[active].code}`
                  : undefined
              }
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
                setScrollTop(0);
                if (list.current) list.current.scrollTop = 0;
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.preventDefault();
                  event.stopPropagation();
                  setExpanded(false);
                  trigger.current?.focus({ preventScroll: true });
                }
                if (
                  ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)
                ) {
                  event.preventDefault();
                  setActive((index) =>
                    event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? Math.max(0, filtered.length - 1)
                        : Math.max(
                            0,
                            Math.min(
                              filtered.length - 1,
                              index + (event.key === "ArrowDown" ? 1 : -1),
                            ),
                          ),
                  );
                }
                if (event.key === "Enter") {
                  event.preventDefault();
                  if (filtered[active]) select(filtered[active]);
                }
              }}
            />
          </div>
          <div
            ref={list}
            id="quote-countries"
            role="listbox"
            aria-label="Countries"
            className="quote-country-list"
            onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
          >
            <div
              role="presentation"
              style={{
                height: filtered.length * ROW_HEIGHT,
                position: "relative",
              }}
            >
              {visible.map((country, offset) => {
                const index = first + offset;
                return (
                  <button
                    key={country.code}
                    type="button"
                    role="option"
                    id={`quote-country-${country.code}`}
                    aria-selected={value?.code === country.code}
                    aria-posinset={index + 1}
                    aria-setsize={filtered.length}
                    tabIndex={-1}
                    data-active={active === index}
                    style={{
                      position: "absolute",
                      top: index * ROW_HEIGHT,
                      height: ROW_HEIGHT,
                    }}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => select(country)}
                  >
                    <Image
                      src={`/flags/${country.code}.svg`}
                      width={24}
                      height={18}
                      alt=""
                      unoptimized
                      loading="eager"
                    />
                    <span>{country.name}</span>
                    {value?.code === country.code && (
                      <Check size={15} aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          {!filtered.length && (
            <p className="quote-no-results">
              No countries found. Try another name.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default function QuoteWidget() {
  const dialog = useRef(null);
  const closeTimer = useRef(null);
  const launcher = useRef(null);
  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState(null);
  const [countryError, setCountryError] = useState(false);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  function show() {
    clearTimeout(closeTimer.current);
    dialog.current?.removeAttribute("data-closing");
    dialog.current?.showModal();
    setOpen(true);
    requestAnimationFrame(() =>
      dialog.current
        ?.querySelector(".quote-close")
        ?.focus({ preventScroll: true }),
    );
  }
  function close() {
    const panel = dialog.current;
    if (!panel?.open || panel.hasAttribute("data-closing")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      panel.close();
      return;
    }
    panel.setAttribute("data-closing", "true");
    closeTimer.current = setTimeout(() => panel.close(), 220);
  }
  function submit(event) {
    event.preventDefault();
    if (!country) {
      setCountryError(true);
      dialog.current?.querySelector("#quote-country")?.focus();
      return;
    }
    // Future email/API integration goes here; no data is transmitted in preview mode.
    setPreview(true);
  }

  return (
    <>
      <div className="quote-launcher-wrap" data-open={open}>
        <button
          type="button"
          className="quote-nudge"
          onClick={show}
          tabIndex={open ? -1 : 0}
        >
          <span>Have a project in mind?</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </button>
        <button
          ref={launcher}
          type="button"
          className="quote-launcher"
          aria-label="Get a quote"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="quote-dialog"
          onClick={show}
        >
          <PhoneCall
            className="quote-call-icon"
            size={26}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </button>
      </div>
      <dialog
        ref={dialog}
        id="quote-dialog"
        className="quote-dialog"
        aria-labelledby="quote-title"
        aria-describedby="quote-subtitle"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => {
          clearTimeout(closeTimer.current);
          dialog.current?.removeAttribute("data-closing");
          setOpen(false);
          requestAnimationFrame(() =>
            launcher.current?.focus({ preventScroll: true }),
          );
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          )
            close();
        }}
      >
        <div className="quote-panel-header">
          <div className="quote-kicker">
            <FilePenLine size={18} strokeWidth={1.5} aria-hidden="true" />{" "}
            PROJECT ENQUIRY
          </div>
          <button
            type="button"
            className="quote-close"
            aria-label="Close quote form"
            onClick={close}
          >
            <X size={19} />
          </button>
          <h2 id="quote-title">Get a quote</h2>
          <p id="quote-subtitle">
            Tell us what you need. We&apos;ll get back to you shortly.
          </p>
        </div>
        <form
          className="quote-form"
          onSubmit={submit}
          onInput={() => setPreview(false)}
        >
          <div className="quote-field">
            <input
              id="quote-name"
              name="name"
              placeholder=" "
              autoComplete="name"
              required
              maxLength={100}
              pattern=".*\S.*"
            />
            <label htmlFor="quote-name">
              Name <span>*</span>
            </label>
          </div>
          <div className="quote-field">
            <input
              id="quote-email"
              name="email"
              type="email"
              placeholder=" "
              autoComplete="email"
              required
              maxLength={254}
            />
            <label htmlFor="quote-email">
              Email <span>*</span>
            </label>
          </div>
          <div className="quote-field">
            <input
              id="quote-phone"
              name="phone"
              type="tel"
              placeholder=" "
              autoComplete="tel"
              required
              maxLength={24}
              title="Include your country code, for example +91."
              onInput={(event) => {
                const input = event.currentTarget,
                  digits = input.value.replace(/\D/g, "").length;
                input.setCustomValidity(
                  input.value &&
                    (!/^\+?[\d\s().-]+$/.test(input.value) ||
                      digits < 7 ||
                      digits > 15)
                    ? "Enter a valid phone number with 7 to 15 digits."
                    : "",
                );
              }}
            />
            <label htmlFor="quote-phone">
              Phone number <span>*</span>
            </label>
          </div>
          <CountryPicker
            key={open ? "open" : "closed"}
            value={country}
            invalid={countryError}
            onChange={(value) => {
              setCountry(value);
              setCountryError(false);
              setPreview(false);
            }}
          />
          <div className="quote-field quote-message-field">
            <textarea
              id="quote-message"
              name="message"
              rows={3}
              placeholder=" "
              required
              maxLength={3000}
              onInput={(event) =>
                event.currentTarget.setCustomValidity(
                  event.currentTarget.value && !event.currentTarget.value.trim()
                    ? "Please tell us a little about your project."
                    : "",
                )
              }
            />
            <label htmlFor="quote-message">
              Message <span>*</span>
            </label>
          </div>
          {preview && (
            <p className="quote-preview-status" role="status">
              Your details are ready, but haven&apos;t been sent. Online
              submission will be available soon.
            </p>
          )}
          <button type="submit" className="quote-submit">
            Submit enquiry <ArrowUpRight size={19} aria-hidden="true" />
          </button>
          <p className="quote-form-footnote">All fields are required.</p>
        </form>
      </dialog>
    </>
  );
}
