import { C, STATUS_CFG, HEALTH_CFG, AGENT_TYPE_CFG } from '../data/constants.js';

export function Dot({color, glow}) {
  return (
    <span style={{
      display:"inline-block", width:7, height:7, borderRadius:"50%",
      background:color, flexShrink:0,
      boxShadow: glow ? `0 0 6px ${color}` : "none"
    }}/>
  );
}

export function StatusPill({status}) {
  const s = STATUS_CFG[status] || STATUS_CFG.development;
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", gap:5,
      background:s.bg, color:s.text,
      border:`1px solid ${s.border}`, borderRadius:5,
      padding:"2px 9px", fontSize:10, fontWeight:700,
      fontFamily:"'DM Mono',monospace", whiteSpace:"nowrap"
    }}>
      <Dot color={s.dot} glow={status==="production"}/>{s.label}
    </span>
  );
}

export function TypePill({type}) {
  const t = AGENT_TYPE_CFG[type] || AGENT_TYPE_CFG.guided;
  return (
    <span style={{
      background:t.bg, color:t.color,
      border:`1px solid ${t.color}33`,
      borderRadius:5, padding:"2px 8px",
      fontSize:10, fontWeight:700, fontFamily:"'DM Mono',monospace"
    }}>{t.label}</span>
  );
}

export function Lbl({children}) {
  return (
    <div style={{
      fontSize:11, fontWeight:700, color:C.inkMd, marginBottom:6,
      letterSpacing:"0.04em", fontFamily:"'DM Mono',monospace", textTransform:"uppercase"
    }}>{children}</div>
  );
}

export function TxtInput({value, onChange, placeholder, disabled}) {
  return (
    <input
      value={value||""} onChange={onChange}
      placeholder={placeholder||""} disabled={!!disabled}
      style={{
        width:"100%", padding:"8px 11px",
        border:`1px solid ${C.border}`, borderRadius:7, fontSize:12,
        color:disabled?C.inkLt:C.ink, background:disabled?C.bg:C.canvas,
        fontFamily:"'DM Sans',sans-serif", outline:"none",
        boxSizing:"border-box", cursor:disabled?"not-allowed":"text"
      }}
    />
  );
}

export function TxtArea({value, onChange, placeholder, rows, disabled}) {
  return (
    <textarea
      value={value||""} onChange={onChange}
      placeholder={placeholder||""} rows={rows||4} disabled={!!disabled}
      style={{
        width:"100%", padding:"9px 11px",
        border:`1px solid ${C.border}`, borderRadius:7, fontSize:12,
        color:disabled?C.inkLt:C.ink, background:disabled?C.bg:C.canvas,
        fontFamily:"'DM Sans',sans-serif", outline:"none",
        boxSizing:"border-box", resize:"vertical", lineHeight:1.65
      }}
    />
  );
}

export function Sel({value, onChange, options, disabled}) {
  return (
    <select
      value={value||""} onChange={onChange} disabled={!!disabled}
      style={{
        width:"100%", padding:"8px 11px",
        border:`1px solid ${C.border}`, borderRadius:7, fontSize:12,
        color:disabled?C.inkLt:C.ink, background:disabled?C.bg:C.canvas,
        fontFamily:"'DM Sans',sans-serif", outline:"none", boxSizing:"border-box"
      }}
    >
      {options.map(o => <option key={o.value||o} value={o.value||o}>{o.label||o}</option>)}
    </select>
  );
}

export function Btn({onClick, children, variant, small, disabled}) {
  const styles = {
    primary:   {bg:C.blue,   color:"#fff",  border:C.blue},
    secondary: {bg:C.canvas, color:C.inkMd, border:C.border},
    danger:    {bg:C.redL,   color:C.red,   border:"#fca5a5"},
    ghost:     {bg:"transparent", color:C.inkMd, border:"transparent"},
  };
  const s = styles[variant||"secondary"];
  return (
    <button onClick={onClick} disabled={!!disabled} style={{
      background:s.bg, color:s.color, border:`1px solid ${s.border}`,
      borderRadius:6, padding:small?"4px 10px":"7px 14px",
      fontSize:small?10:12, fontWeight:700,
      cursor:disabled?"not-allowed":"pointer",
      fontFamily:"'DM Mono',monospace", opacity:disabled?0.4:1, whiteSpace:"nowrap"
    }}>{children}</button>
  );
}

export function InfoBox({color, icon, children}) {
  const c = color||C.blue;
  return (
    <div style={{
      background:`${c}08`, border:`1px solid ${c}22`, borderRadius:8,
      padding:"11px 14px", fontSize:12, color:C.inkMd, lineHeight:1.7,
      display:"flex", gap:10
    }}>
      {icon && <span style={{fontSize:16, flexShrink:0}}>{icon}</span>}
      <span>{children}</span>
    </div>
  );
}

export function MetCard({label, value, color, sub}) {
  return (
    <div style={{background:C.canvas, border:`1px solid ${C.border}`, borderRadius:8, padding:"14px 16px"}}>
      <div style={{fontSize:22, fontWeight:800, color:color||C.ink, fontFamily:"'DM Mono',monospace", lineHeight:1}}>{value}</div>
      <div style={{fontSize:11, color:C.inkLt, marginTop:5, fontFamily:"'DM Mono',monospace"}}>{label}</div>
      {sub && <div style={{fontSize:10, color:C.inkXlt, marginTop:2}}>{sub}</div>}
    </div>
  );
}

export function SecTitle({children, action}) {
  return (
    <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14}}>
      <div style={{fontSize:13, fontWeight:700, color:C.ink}}>{children}</div>
      {action}
    </div>
  );
}

export function EnvChip({active, label}) {
  return (
    <span style={{
      fontSize:10, fontFamily:"'DM Mono',monospace", fontWeight:700,
      color:active?C.green:C.inkXlt, background:active?C.greenB:"#f8fafc",
      border:`1px solid ${active?"#a7f3d0":C.border}`, borderRadius:4, padding:"2px 8px"
    }}>
      {active?"✓":"-"} {label}
    </span>
  );
}

export function PBar({value, max, color}) {
  const pct = max>0 ? Math.round((value/max)*100) : 0;
  return (
    <div>
      <div style={{height:5, background:C.bgDeep, borderRadius:3, overflow:"hidden", marginBottom:3}}>
        <div style={{height:"100%", width:`${pct}%`, background:color||C.blue, borderRadius:3, transition:"width .5s"}}/>
      </div>
      <div style={{fontSize:10, color:C.inkLt, fontFamily:"'DM Mono',monospace"}}>{value}/{max} ({pct}%)</div>
    </div>
  );
}

export function RbPill({status}) {
  const cfg = {
    approved:  {label:"Approved",  color:"#059669", bg:"#ecfdf5", border:"#a7f3d0"},
    "in-review":{label:"In Review",color:"#d97706", bg:"#fffbeb", border:"#fcd34d"},
    draft:     {label:"Draft",     color:"#3b82f6", bg:"#eff6ff", border:"#bfdbfe"},
  }[status] || {label:status, color:C.inkMd, bg:C.bg, border:C.border};
  return (
    <span style={{
      fontSize:9, fontFamily:"'DM Mono',monospace", fontWeight:700,
      color:cfg.color, background:cfg.bg, border:`1px solid ${cfg.border}`,
      borderRadius:3, padding:"1px 6px"
    }}>{cfg.label}</span>
  );
}
