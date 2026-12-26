"use client";

import { useRef } from "react";
import { countries } from "../services/locations";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

export default function CountryCities({ places, selected, hrefFor, country, onNavigate, onCountryChange }) {
  const flag = { "United States": "us", Australia: "au", Singapore: "sg", "UAE (Dubai)": "ae", "United Kingdom": "gb" }[country] || (!country || country === "India" ? "in" : null);
  const row = useRef(null);
  return <nav className="service-cities" aria-label={`${country || "India"} service cities`}>
    <label className="service-country-label">
      {flag && <Image src={`/flags/${flag}.svg`} width={22} height={16} alt="" aria-hidden="true" unoptimized />}<span>{country || "India"}</span>
      <ChevronDown size={14} aria-hidden="true" />
      <select aria-label="Choose country" value={countries.find(item => item.name === country)?.slug || "india"}
        onChange={event => {
          onCountryChange(event.target.value);
          row.current.scrollLeft = 0;
        }}>
        <option value="india">India</option>
        {countries.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
      </select>
    </label>
    <div className="service-city-track" ref={row}>
      {places.map(place => <Link key={place} href={hrefFor(place)} prefetch={false}
        aria-current={place === selected ? "location" : undefined} onClick={onNavigate}>{place}</Link>)}
    </div>
  </nav>;
}
