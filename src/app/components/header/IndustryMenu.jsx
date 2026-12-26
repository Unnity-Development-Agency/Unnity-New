import { publicPath } from "@/lib/routes";
import Image from "next/image";

import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

function IndustryStrip({ industries, t }) {
  const [paused, setPaused] = useState(false);
  const Control = paused ? Play : Pause;
  return (
    <div className="service-menu-heading industry-strip">
      <div className="service-cities">
        <strong className="service-country-label">{industries.length} {t("Industries")}</strong>
        <span className="industry-window" dir="ltr">
          <span className="industry-track" data-paused={paused}>
            {[0, 1].map(copy => (
              <span className="industry-cycle" key={copy} aria-hidden={copy === 1}>
                {industries.map(({ title, brands }) => (
                  <span key={title}><b>{t(title)}</b> · <span translate="no">{brands}</span></span>
                ))}
              </span>
            ))}
          </span>
        </span>
        <button type="button" onClick={() => setPaused(value => !value)}
          aria-label={t(paused ? "Resume brand scroll" : "Pause brand scroll")}>
          <Control size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function IndustryMenu({ industries, open, t, onNavigate }) {
  return (
    <div className="mega" id="industry-navigation" data-open={open} inert={!open || undefined}>
      <div className="mega-inner">
        <div className="mega-panel">
          <div className="service-menu industry-menu" data-lenis-prevent>
            <IndustryStrip industries={industries} t={t} />
            <ul className="service-menu-flat-grid">
              {industries.map(({ title, icon, slug }) => (
                <li key={slug}>
                  <Link className="service-menu-group-heading industry-item" href={publicPath(`/industry/${slug}`)} prefetch={false} onClick={onNavigate}>
                    <Image src={`/images/industries/${icon}.svg`} width={20} height={20} alt="" unoptimized />
                    <span className="menu-group-title">{t(title)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
