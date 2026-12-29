import { serviceText } from "./ServiceText";
import "./service-process.css";

const stages = ["Understand", "Shape", "Create", "Review & deliver"];
const artifacts = ["Discovery brief", "Project blueprint", "Working draft", "Delivery checklist"];

function MarginSketch({ stage }) {
  return (
    <svg className="svc-margin-sketch" viewBox="0 0 180 160" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {stage === 0 && <g transform="rotate(-9 90 80)">
        <circle cx="89" cy="80" r="55" /><circle cx="89" cy="80" r="50" />
        <g opacity=".65" strokeWidth="1">
          <circle cx="89" cy="80" r="33" strokeDasharray="3 4" /><circle cx="89" cy="80" r="16" />
          <path d="M24 80h17m96 0h17M89 16v16m0 96v17M53 44l5 5m62 62 5 5m-72 0 5-5m62-62 5-5" />
        </g>
        <path className="svc-radar-sweep" d="M89 80l32-37a49 49 0 0 1 13 20Z" fill="currentColor" fillOpacity=".12" />
        <g fill="currentColor"><circle cx="108" cy="58" r="3" /><circle cx="68" cy="93" r="3" /><circle cx="122" cy="94" r="2" /></g>
      </g>}
      {stage === 1 && <g transform="rotate(7 90 80)">
        <path d="M33 44h35q11 0 11 12v42q0 11 12 11h34M79 74h30q11 0 11-10V51" strokeDasharray="3 4" />
        <path d="m115 57 5-7 5 7m-7 47 8 5-8 5" />
        <path d="m15 37 18-10 18 10-18 11Zm0 0v13l18 10 18-10V37M33 48v12" />
        <g strokeWidth="1"><path d="m20 43 8 5m-8 0 8 5m-4-16 9-5m-3 8 9-5" /></g>
        <circle cx="120" cy="36" r="13" /><circle cx="120" cy="36" r="8" strokeDasharray="3 3" />
        <path d="m129 101 13-8 17 9v17l-15 9-15-9Zm0 0 15 9 15-8m-15 8v18" />
        <circle className="svc-route-signal" cx="0" cy="0" r="3" fill="currentColor" />
      </g>}
      {stage === 2 && <g transform="rotate(-8 90 80)">
        <path d="M24 115C51 114 50 48 95 54s41 42 65 7" strokeDasharray="2 4" />
        <path className="svc-ink-curve" pathLength="1" d="M24 115C51 114 50 48 95 54s41 42 65 7" strokeWidth="2.8" />
        <path d="m61 49 69 10" strokeWidth="1" /><circle cx="61" cy="49" r="3" /><circle cx="130" cy="59" r="3" />
        <path d="M20 111h8v8h-8Zm71-61h8v8h-8Zm65 7h8v8h-8Z" fill="#faf8fc" />
        <g transform="translate(83 81) rotate(33)">
          <path d="m0 0 13 21-1 19h-23l-2-19Zm0 1v21m-11 12h23M-9 40v12h19V40" />
          <circle cy="25" r="2.5" /><path d="m-6 44 3-3m-3 8 7-8m-2 10 7-8" strokeWidth=".9" />
        </g>
      </g>}
      {stage === 3 && <g transform="rotate(6 90 80)">
        <path d="m40 32 87-6 8 103-87 7Zm6 103-6 6-10-103 10-6M30 38l-6 5 10 104 8-6" />
        <path d="m54 46 33-2m-32 7 23-2m-18 61 55-4m-54 10 34-3" strokeWidth="1.2" />
        <path d="m57 69 2 27 50-4M63 90l9-12 10 4 10-16 10 3 8-13m-8 0 9-1-1 9" />
        <g className="svc-approval-seal">
          <circle cx="127" cy="114" r="20" fill="#faf8fc" /><circle cx="127" cy="114" r="16" strokeDasharray="2 3" />
          <path d="m118 114 6 6 12-15" strokeWidth="2.8" />
        </g>
      </g>}
    </svg>
  );
}

function StageDrawing({ index }) {
  return (
    <svg viewBox="0 0 320 190" fill="none" aria-hidden="true">
      <ellipse cx="157" cy="166" rx="104" ry="8" fill="#c0d5ea" opacity=".56" />
      <path d="M51 125C42 79 90 24 150 32s86-22 111 25 7 89-49 99-144 12-161-31Z" fill="#deecfa" />
      <g stroke="#6086b3" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {index === 0 && <>
          <g transform="rotate(-7 150 102)">
            <rect x="87" y="31" width="119" height="130" rx="8" fill="#fff" />
            <rect x="103" y="50" width="46" height="9" rx="4" fill="#829ed6" stroke="none" />
            <path d="M103 73h76m-76 12h56m-56 13h61" />
            <path d="M105 135v-17h12v17m8 0v-26h12v26m9 0v-20h12v20" fill="#adc9ed" />
          </g>
          <path d="m204 123 34 32" stroke="#36557f" strokeWidth="13" />
          <circle cx="187" cy="103" r="34" fill="#dbedff" fillOpacity=".85" stroke="#6988c5" strokeWidth="8" />
          <path d="M168 100q3-14 17-16" stroke="white" strokeWidth="5" />
        </>}
        {index === 1 && <>
          <path d="M111 66v30h102v23M99 96h55v24" strokeDasharray="4 4" />
          {[[75,32],[115,114],[195,107]].map(([x,y],i)=><g key={x} transform={`translate(${x} ${y})`}>
            <rect width="73" height="43" rx="7" fill={i===0?"#91bad2":"white"} />
            <circle cx="15" cy="15" r="4" fill={i===0?"white":"#8ebbd3"} stroke="none" />
            <path d="M27 15h29M12 28h38" />
          </g>)}
          <path d="m220 64 22 10-11 3-2 11Z" fill="#ee848c" />
        </>}
        {index === 2 && <>
          <rect x="61" y="37" width="182" height="119" rx="8" fill="#fff" />
          <path d="M62 57h180" /><circle cx="75" cy="47" r="3" fill="#df919e" /><circle cx="87" cy="47" r="3" fill="#b7cdeb" />
          <rect x="77" y="72" width="78" height="65" rx="4" fill="#d7e6ff" />
          <path d="m78 130 24-26 13 14 19-25 19 34v9H78Z" fill="#819bcc" /><circle cx="94" cy="87" r="6" fill="#fff" />
          <path d="M170 78h54m-54 13h39m-39 13h47" />
          <path d="m188 135 48-60 12 10-48 60-16 7Z" fill="#f3a5a7" /><path d="m188 135 12 10-16 7Z" fill="#415a7d" />
        </>}
        {index === 3 && <>
          <path d="M60 105V76q0-6 6-6h43l13 13h90v66H60Z" fill="#91b6d8" />
          <rect x="109" y="29" width="105" height="111" rx="8" fill="white" transform="rotate(5 160 85)" />
          {[54,74,94].map(y=><g key={y}><path d={`M125 ${y}l4 4 7-8`} stroke="#409885" /><path d={`M146 ${y}l45 4`} /></g>)}
          <path d="m60 102 159 9-12 47H69Z" fill="#bccfee" />
          <circle cx="220" cy="132" r="24" fill="#d4efe8" stroke="#7cafa3" /><path d="m209 132 8 7 14-16" stroke="#408779" strokeWidth="4" />
        </>}
      </g>
    </svg>
  );
}

export default function ServiceProcess({ service }) {
  return (
    <section className="svc-process-story" aria-labelledby="service-process-heading">
      <svg className="svc-process-watermark" viewBox="0 0 240 160" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <g transform="rotate(-15 112 82)">
          <path d="M65 68Q109 67 153 39M65 94Q107 96 153 121" />
          <ellipse cx="155" cy="80" rx="13" ry="42" />
          <ellipse cx="156" cy="80" rx="9" ry="37" strokeWidth="1" />
          <path d="M151 71q14 1 12 11t-12 10M64 67q-9 12 0 28l-18-1q-11-13-1-25Z" />
          <path d="m59 95 5 29q1 6 7 5l10-2q4-1 2-5l-9-26M68 100l6 23" />
          <g strokeWidth=".9">
            <path d="M69 72q36-1 66-17M76 89q34 3 59 17M45 75l9-5m-11 11 12-7m-11 12 11-7m-8 12 9-6" />
            <path d="m91 90 7-5m-1 7 9-6m-3 8 11-7m-4 9 12-8m-6 10 13-8m-6 11 13-9m-6 12 10-7" />
          </g>
          <g className="svc-process-sound" strokeWidth="1.8">
            <path d="M180 66q10 13 1 27" />
            <path d="M191 58q16 20 2 43" />
          </g>
        </g>
      </svg>
      <header><p>{service.copy?.processLabel || "Our approach"}</p><h2 id="service-process-heading">{service.copy?.processTitle || "Our " + service.name + " process"}</h2></header>
      <ol>
        {service.process.map(([, description], index) => (
          <li key={stages[index]}>
            <MarginSketch stage={index} />
            <figure aria-hidden="true"><StageDrawing index={index} /><figcaption>{service.name} · {artifacts[index]}</figcaption></figure>
            <div className="svc-process-copy"><span>0{index + 1}</span><h3>{service.copy?.["step"+index+"Title"] || stages[index]}</h3><p>{serviceText(description, service)}</p></div>
            {index < 3 && <>
              <svg className="svc-process-trail" viewBox="0 0 400 55" aria-hidden="true">
                <path d="M395 2C310 72 130 3 12 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeDasharray="2 6" />
                <path d="m7 50 13-12-2 8 7 3Z" fill="currentColor" />
              </svg>
              <svg className="svc-process-mobile-trail" viewBox="0 0 24 46" aria-hidden="true">
                <path d="M12 2v34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 5" />
                <path d="m12 44-6-10 6 2 6-2Z" fill="currentColor" />
              </svg>
            </>}
          </li>
        ))}
      </ol>
    </section>
  );
}
