import { Children, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, Search } from "lucide-react";

export default function Dropdown({children, name, className, value, defaultValue, onChange, "aria-label": label}) {
  const id = useId();
  const trigger = useRef(null);
  const hidden = useRef(null);
  const panel = useRef(null);
  const [local, setLocal] = useState(defaultValue ?? "");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const options = Children.toArray(children).map(({props}) => {
    const text = Children.toArray(props.children).join("");
    return {text, value: props.value ?? text, disabled: props.disabled};
  });
  const selected = value ?? local;
  const current = options.find(o => o.value === selected);
  const list = options.filter(o => !o.disabled && o.text.toLowerCase().includes(query.trim().toLowerCase()));
  const searchable = options.length > 8;

  function show() {
    setQuery("");
    setActive(Math.max(0,options.filter(o=>!o.disabled).findIndex(o=>o.value===selected)));
    setOpen(true);
  }
  function choose(option) {
    if (!option) return;
    setOpen(false);
    trigger.current.focus({ preventScroll:true });
    if (value === undefined) setLocal(option.value);
    if (hidden.current) {
      hidden.current.value = option.value;
      hidden.current.dispatchEvent(new Event("input",{ bubbles:true }));
    }
    onChange?.({target:{value:option.value}});
  }
  useLayoutEffect(() => {
    if (!open) return;
    const menu = panel.current;
    function position() {
      const r = trigger.current.getBoundingClientRect();
      const below = window.innerHeight - r.bottom - 14;
      const above = r.top - 14;
      const up = below < Math.min(330,menu.scrollHeight) && above > below;
      const width = Math.min(window.innerWidth-24, Math.max(230,r.width));
      Object.assign(menu.style,{
        width:width+"px",left:Math.max(12,Math.min(r.left,window.innerWidth-width-12))+"px",
        top:up?"auto":r.bottom+5+"px",bottom:up?window.innerHeight-r.top+5+"px":"auto",
        maxHeight:Math.max(105,Math.min(330,up?above:below))+"px",
        transformOrigin:up?"bottom":"top",
      });
    }
    position();
    (menu.querySelector("input") || menu).focus({preventScroll:true});
    window.addEventListener("resize",position);
    window.addEventListener("scroll",position,true);
    return () => {
      window.removeEventListener("resize",position);
      window.removeEventListener("scroll",position,true);
    };
  },[open]);
  useEffect(()=>{
    if (!open) return;
    function outside(event) {
      if (!panel.current?.contains(event.target) && !trigger.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown",outside);
    document.addEventListener("focusin",outside);
    return ()=>{
      document.removeEventListener("pointerdown",outside);
      document.removeEventListener("focusin",outside);
    };
  },[open]);
  useLayoutEffect(()=>{
    if (open) panel.current.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"});
  },[open,active,query]);
  function keys(e) {
    if (e.key==="Tab" || e.key==="Escape") {
      setOpen(false);
      trigger.current.focus({preventScroll:true});
      if (e.key==="Escape") e.preventDefault();
      return;
    }
    if (!["ArrowDown","ArrowUp","Home","End","Enter"," "].includes(e.key) || (searchable && e.key===" ")) return;
    e.preventDefault();
    if (e.key==="Enter" || e.key===" ") choose(list[active]);
    else if (e.key==="Home") setActive(0);
    else if (e.key==="End") setActive(Math.max(0,list.length-1));
    else setActive(i=>Math.max(0,Math.min(list.length-1,i+(e.key==="ArrowDown"?1:-1))));
  }
  return <>
    {name && <input type="hidden" name={name} ref={hidden} value={selected}/>}
    <button ref={trigger} type="button" className={"studio-select "+(className || "")}
      aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={open?id:undefined}
      onKeyDown={e=>{if(e.key==="ArrowDown" || e.key==="ArrowUp"){e.preventDefault();show();}}}
      onClick={()=>open?setOpen(false):show()}>
      <span>{current?.text}</span><ChevronDown size={15}/>
    </button>
    {open && createPortal(<div className="studio-options" ref={panel} tabIndex={-1} onKeyDown={keys}
      onClick={e=>e.stopPropagation()}>
      {searchable && <div className="studio-option-search"><Search size={15}/><input value={query} placeholder="Search options…" aria-label="Search options" role="combobox" aria-expanded="true" aria-controls={id} aria-activedescendant={list.length?id+active:undefined} onChange={e=>{setQuery(e.target.value);setActive(0);}}/></div>}
      <div id={id} role="listbox" aria-label={label || "Options"} aria-activedescendant={list.length?id+active:undefined}>
        {list.map((item,i)=><div key={item.value} id={id+i} role="option" aria-selected={selected===item.value}
          data-active={active===i} onMouseDown={e=>e.preventDefault()} onClick={()=>choose(item)}>
          <span>{item.text}</span>{selected===item.value && <Check size={16}/>}
        </div>)}
        {!list.length && <p>No matches</p>}
      </div>
    </div>,document.body)}
  </>;
}
