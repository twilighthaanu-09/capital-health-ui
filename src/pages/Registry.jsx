import { useState } from 'react';
import { C, DEPARTMENTS, HEALTH_CFG } from '../data/constants.js';
import { Dot, StatusPill, TypePill, Lbl, Btn, EnvChip, PBar } from '../components/Atoms.jsx';

export default function Registry({ agents, onOpen }) {
  const [deptF, setDeptF] = useState("all");
  const [statusF, setStatusF] = useState("all");
  const filtered = agents.filter(a => (deptF==="all"||a.dept===deptF) && (statusF==="all"||a.status===statusF));
  const sc = {production:0, staging:0, development:0};
  agents.forEach(a => { sc[a.status] = (sc[a.status]||0)+1; });

  return (
    <div>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:22}}>
        <div>
          <div style={{fontSize:24, fontWeight:800, color:C.ink, letterSpacing:"-0.03em", fontFamily:"'Syne',sans-serif"}}>Agent Registry</div>
          <div style={{fontSize:13, color:C.inkMd, marginTop:5}}>All AI agents deployed and in development across Capital Health</div>
        </div>
        <Btn variant="primary">+ New Agent</Btn>
      </div>
      <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:20}}>
        {[{l:"Total Agents",v:agents.length,c:C.ink},{l:"Production",v:sc.production,c:C.green},{l:"Staging",v:sc.staging,c:C.amber},{l:"Development",v:sc.development,c:C.blueL}].map(s => (
          <div key={s.l} style={{background:C.canvas, border:`1px solid ${C.border}`, borderRadius:10, padding:"14px 18px"}}>
            <div style={{fontSize:28, fontWeight:800, color:s.c, fontFamily:"'DM Mono',monospace", lineHeight:1}}>{s.v}</div>
            <div style={{fontSize:12, fontWeight:600, color:C.ink, marginTop:5}}>{s.l}</div>
          </div>
        ))}
      </div>
      <div style={{display:"flex", gap:6, marginBottom:16, flexWrap:"wrap", alignItems:"center"}}>
        <span style={{fontSize:10, fontFamily:"'DM Mono',monospace", color:C.inkLt, marginRight:2}}>DEPT:</span>
        {["all",...DEPARTMENTS.map(d=>d.id)].map(d => {
          const dep = DEPARTMENTS.find(x=>x.id===d);
          return (
            <button key={d} onClick={() => setDeptF(d)} style={{
              padding:"4px 11px", borderRadius:5, fontSize:10, fontFamily:"'DM Mono',monospace",
              cursor:"pointer", fontWeight:700, border:"1px solid",
              background:deptF===d?(dep?.color||C.ink):C.canvas,
              color:deptF===d?"#fff":C.inkMd,
              borderColor:deptF===d?(dep?.color||C.ink):C.border
            }}>
              {d==="all"?"All":dep?.label||d}
            </button>
          );
        })}
        <span style={{width:1, height:16, background:C.border, margin:"0 4px"}}/>
        <span style={{fontSize:10, fontFamily:"'DM Mono',monospace", color:C.inkLt, marginRight:2}}>STATUS:</span>
        {["all","production","staging","development"].map(s => (
          <button key={s} onClick={() => setStatusF(s)} style={{
            padding:"4px 11px", borderRadius:5, fontSize:10, fontFamily:"'DM Mono',monospace",
            cursor:"pointer", fontWeight:700, border:"1px solid",
            background:statusF===s?C.ink:C.canvas, color:statusF===s?"#fff":C.inkMd, borderColor:statusF===s?C.ink:C.border
          }}>
            {s==="all"?"All":s.charAt(0).toUpperCase()+s.slice(1)}
          </button>
        ))}
      </div>
      <div style={{display:"flex", flexDirection:"column", gap:10}}>
        {filtered.map(agent => {
          const dept = DEPARTMENTS.find(d=>d.id===agent.dept);
          const rbPct = agent.runbooks>0 ? Math.round((agent.runbooksApproved/agent.runbooks)*100) : 0;
          const hc = HEALTH_CFG[agent.health]||HEALTH_CFG.building;
          return (
            <div key={agent.id} onClick={() => onOpen(agent)}
              style={{
                background:C.canvas, border:`1px solid ${C.border}`, borderRadius:10,
                padding:"16px 20px", cursor:"pointer",
                display:"grid", gridTemplateColumns:"52px 1fr 180px 160px 100px 60px",
                gap:16, alignItems:"center", transition:"all .15s",
                borderLeft:`4px solid ${dept?.color||C.blue}`
              }}
              onMouseEnter={e=>{e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.07)";e.currentTarget.style.transform="translateY(-1px)";}}
              onMouseLeave={e=>{e.currentTarget.style.boxShadow="none";e.currentTarget.style.transform="";}}>
              <div style={{width:52, height:52, borderRadius:12, background:C.bgDeep, border:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26}}>{agent.icon}</div>
              <div>
                <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:4, flexWrap:"wrap"}}>
                  <span style={{fontSize:10, fontFamily:"'DM Mono',monospace", color:C.inkLt}}>{agent.id}</span>
                  <StatusPill status={agent.status}/>
                  <TypePill type={agent.agentType}/>
                </div>
                <div style={{fontSize:15, fontWeight:800, color:C.ink, fontFamily:"'Syne',sans-serif", letterSpacing:"-0.02em", marginBottom:3}}>{agent.name}</div>
                <div style={{fontSize:11, color:C.inkMd}}>
                  <span style={{color:dept?.color, fontWeight:700}}>{dept?.label}</span>
                  {" · "}{agent.channels.slice(0,2).join(", ")}
                  {agent.channels.length>2&&` +${agent.channels.length-2}`}
                </div>
              </div>
              <div><Lbl>Runbooks</Lbl><PBar value={agent.runbooksApproved} max={agent.runbooks} color={rbPct===100?C.green:rbPct>50?C.amber:C.blueL}/></div>
              <div><Lbl>Environments</Lbl>
                <div style={{display:"flex", gap:4, flexWrap:"wrap"}}>
                  {Object.entries(agent.env).map(([e,v]) => <EnvChip key={e} active={v} label={e}/>)}
                </div>
              </div>
              <div><Lbl>Health</Lbl>
                <span style={{display:"inline-flex", alignItems:"center", gap:5, fontSize:11, color:hc.color}}>
                  <Dot color={hc.color} glow={agent.health==="healthy"}/>{hc.label}
                </span>
              </div>
              <div style={{textAlign:"center"}}><Lbl>Skills</Lbl>
                <div style={{fontSize:22, fontWeight:800, color:C.purple, fontFamily:"'DM Mono',monospace"}}>{agent.skills.length}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
