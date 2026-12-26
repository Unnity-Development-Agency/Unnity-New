import { useEffect, useRef, useState } from "react";
import { CheckCircle2, CircleAlert, X } from "lucide-react";

export function Toast({ notice, dismiss }) {
  const [last, setLast] = useState(notice);
  if (notice && notice !== last) setLast(notice);
  useEffect(() => {
    if (!notice || notice.error) return;
    const timeout = setTimeout(() => dismiss(null), 4000);
    return () => clearTimeout(timeout);
  }, [notice, dismiss]);
  return <div className="studio-toast" data-open={Boolean(notice)} role="status" aria-live="polite">
    {last && <>
      {last.error ? <CircleAlert className="shrink-0 text-rose-300" size={20}/> : <CheckCircle2 className="shrink-0 text-emerald-300" size={20}/>}
      <span>{last.text}</span>
      <button aria-label="Dismiss notification" onClick={() => dismiss(null)}><X size={16}/></button>
    </>}
  </div>;
}

export function Confirmation({ prompt, close }) {
  const ref = useRef(null);
  useEffect(() => {
    if (prompt) ref.current.showModal();
    else ref.current.close();
  }, [prompt]);
  return <dialog ref={ref} aria-labelledby="confirm-title" onCancel={() => close(null)}
    className="studio-dialog m-auto w-96 max-w-[90vw] rounded-lg bg-white p-6 shadow-xl">
    <h2 id="confirm-title" className="text-lg font-semibold">{prompt?.title}</h2>
    <p className="mt-2 text-sm text-zinc-600">{prompt?.text}</p>
    <div className="mt-6 flex justify-end gap-2">
      <button className="rounded-md border border-zinc-200 px-4 py-2" onClick={() => close(null)}>Cancel</button>
      <button className="rounded-md bg-zinc-900 px-4 py-2 text-white" onClick={() => { close(null); prompt.run(); }}>{prompt?.action}</button>
    </div>
  </dialog>;
}
