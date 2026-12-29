import Image from "next/image";
import "./trusted-brands.css";

// The third field accounts for different amounts of whitespace in the PNGs.
const rows = [
  [
    ["daurban", "Da Urban"],
    ["AQUA_ESASY", "Aqua Easy", "compact"],
    ["COMFORTO", "Comforto"],
    ["clove", "Clove Oral Care"],
    ["evara", "Evara Matrimony"],
    ["mowglis", "Mowgli’s", "compact"],
    ["AURAVE", "Aurave"],
    ["KEEP_HEALTHY", "Keep Healthy"],
    ["BLINKLE_", "Blinkle"],
    ["uk_derm", "UK Derm", "compact"],
    ["mireads", "Mireads"],
    ["BSEDU_WORLD", "BS Eduworld"],
    ["ADPL", "ADPL"],
  ],
  [
    ["the_binge_town", "The Binge Town", "compact"],
    ["LAWOCTPOUS", "Lawctopus"],
    ["sein", "Sein"],
    ["mystara_hotels", "Mystara Hotels", "compact"],
    ["DRONACHARYA", "Dronacharya Tech-Hub"],
    ["wowheads", "Wowheads", "compact"],
    ["IYURVEDA", "Iyurved"],
    ["KURJA_LAW", "Kurja Law", "compact"],
    ["maclap_itcare", "MacLap IT Care", "dark"],
    ["orchid_bloom", "Orchid Bloom"],
    ["JAGTE_REHO", "Jagte Reho", "compact"],
    ["sky_packers", "Sky Packers & Movers"],
  ],
];

export default function TrustedBrands() {
  return (
    <section className="trusted-brands" aria-labelledby="trusted-title">
      <div className="trusted-heading">
        <h2 id="trusted-title">Trusted by brands</h2>
      </div>
      <div className="trusted-window">
        {rows.map((brands, index) => (
          <div className="trusted-track" key={index}>
            {[false, true].map(duplicate => (
              <ul key={String(duplicate)} aria-hidden={duplicate || undefined}>
                {brands.map(([file, name, variant]) => (
                  <li key={file} data-size={variant}>
                    <Image src={`/trustedbrands/${file}.png`} alt={duplicate ? "" : name}
                      width={112} height={112} unoptimized={file !== "clove"} loading="lazy" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
