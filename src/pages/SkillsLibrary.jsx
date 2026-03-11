import { useState } from 'react';
import { C, AGENTS, SKILL_SAMPLES, SKILL_TEMPLATE_FIELDS } from '../data/constants.js';
import { Lbl, TxtInput, TxtArea, Sel, Btn } from '../components/Atoms.jsx';

const typeColors = {Knowledge:C.blue,Communication:C.teal,Security:C.red,Clinical:C.green,"IT Operations":C.purple,"Data & Reporting":C.amber};

function SkillDetail({ skill, onClose, onEdit }) {
  const [sec, setSec] = useState("identity");
  const tc = typeColors[skill.type]||C.inkMd;
  const sections = SKILL_TEMPLATE_FIELDS;
  const reqFields = ["id","name","type","status","owner","version","desc","longDesc","whenToUse","whenNotToUse","azureService","inputSchema","outputSchema","sideEffects","requiresApproval","authMethod","dataHandled","hipaa","minPermissions","auditLogged","errorHandling","reviewCadence"];
  const filled = reqFields.filter(k=>skill[k]&&skill[k].toString().trim()).length;
  const pct = Math.round((filled/reqFields.length)*100);
  const usedBy = AGENTS.filter(a=>a.skills.includes(skill.id));

  return (
    <div onClick={e=>e.target===e.currentTarget&&onClose()} style={{position:"fixed",inset:0,background:"rgba(15,23,42,0.55)",zIndex:200,display:"flex",alignItems:"stretch",justifyContent:"flex-end"}}>
      <div style={{width:900,background:C.canvas,borderLeft:`1px solid ${C.border}`,display:"flex",flexDirection:"column",overflow:"hidden",animation:"drIn .2s ease",boxShadow:"-8px 0 32px rgba(0,0,0,0.1)"}}>
        <div style={{padding:"18px 24px",borderBottom:`1px solid ${C.border}`,flexShrink:0,background:`linear-gradient(135deg,${tc}08 0%,#fff 60%)`}}>
          <div style={{display:"flex",alignItems:"flex-start",gap:14}}>
            <div style={{width:52,height:52,borderRadius:12,background:C.bg,border:`2px solid ${tc}33`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0}}>{skill.icon||"🛠"}</div>
            <div style={{flex:1}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5,flexWrap:"wrap"}}>
                <span style={{fontSize:11,fontFamily:"'DM Mono',monospace",color:C.inkLt}}>{skill.id}</span>
                <span style={{fontSize:9,fontFamily:"'DM Mono',monospace",fontWeight:700,color:tc,background:`${tc}10`,border:`1px solid ${tc}33`,borderRadius:3,padding:"1px 7px"}}>{skill.type}</span>
                <span style={{fontSize:9,fontFamily:"'DM Mono',monospace",fontWeight:700,color:skill.status==="stable"?C.green:skill.status==="beta"?C.amber:C.red,background:skill.status==="stable"?C.greenB:skill.status==="beta"?C.amberB:C.redL,border:`1px solid ${skill.status==="stable"?"#a7f3d0":skill.status==="beta"?"#fcd34d":"#fca5a5"}`,borderRadius:3,padding:"1px 7px"}}>{skill.status}</span>
                {skill.hipaa&&skill.hipaa.startsWith("Yes")&&<span style={{fontSize:9,fontFamily:"'DM Mono',monospace",fontWeight:700,color:C.red,background:C.redL,border:"1px solid #fca5a5",borderRadius:3,padding:"1px 7px"}}>PHI / HIPAA</span>}
              </div>
              <div style={{fontSize:19,fontWeight:800,color:C.ink,fontFamily:"'Syne',sans-serif",letterSpacing:"-0.02em",marginBottom:4}}>{skill.name}</div>
              <div style={{fontSize:12,color:C.inkMd,display:"flex",gap:14,flexWrap:"wrap"}}>
                {skill.owner&&<span>Owner: <strong>{skill.owner}</strong></span>}
                <span>{skill.version}</span>
                {skill.avgLatency&&<span>Latency: {skill.avgLatency}</span>}
                <span>Used by: {usedBy.length>0?usedBy.map(a=>a.name.split(" ")[0]).join(", "):"Not attached"}</span>
              </div>
            </div>
            <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:8}}>
              <div style={{display:"flex",gap:8}}>
                <Btn small variant="primary" onClick={onEdit}>Edit</Btn>
                <button onClick={onClose} style={{background:"transparent",border:`1px solid ${C.border}`,color:C.inkMd,borderRadius:6,width:32,height:32,cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontSize:10,color:C.inkLt,fontFamily:"'DM Mono',monospace",marginBottom:3}}>COMPLETENESS</div>
                <div style={{width:120,height:5,background:C.bgDeep,borderRadius:3,overflow:"hidden"}}><div style={{height:"100%",width:`${pct}%`,background:pct===100?C.green:pct>70?C.amber:C.blueL,borderRadius:3}}/></div>
                <div style={{fontSize:10,color:C.inkLt,fontFamily:"'DM Mono',monospace",marginTop:2}}>{pct}% complete</div>
              </div>
            </div>
          </div>
        </div>
        <div style={{display:"flex",background:C.bg,borderBottom:`1px solid ${C.border}`,flexShrink:0,overflowX:"auto",padding:"0 16px"}}>
          {sections.map(s=>(
            <button key={s.id} onClick={()=>setSec(s.id)} style={{padding:"10px 14px",border:"none",background:"transparent",cursor:"pointer",borderBottom:sec===s.id?`2px solid ${C.blue}`:"2px solid transparent",color:sec===s.id?C.blue:C.inkLt,fontSize:11,fontFamily:"'DM Mono',monospace",fontWeight:700,display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap",marginBottom:-1}}>
              {s.icon} {s.label.replace(/^\d+\. /,"")}
            </button>
          ))}
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"22px 24px"}}>
          {sections.filter(s=>s.id===sec).map(section=>(
            <div key={section.id}>
              <div style={{marginBottom:18}}><div style={{fontSize:16,fontWeight:800,color:C.ink,fontFamily:"'Syne',sans-serif",marginBottom:3}}>{section.label}</div></div>
              <div style={{display:"flex",flexDirection:"column",gap:16}}>
                {section.fields.map(f=>{
                  const val=skill[f.key]||"";
                  const isEmpty=!val||!val.toString().trim();
                  return (
                    <div key={f.key}>
                      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}>
                        <Lbl>{f.label}</Lbl>
                        {f.required&&isEmpty&&<span style={{fontSize:9,color:C.red,fontFamily:"'DM Mono',monospace",fontWeight:700}}>REQUIRED — Empty</span>}
                        {!isEmpty&&<span style={{fontSize:9,color:C.green,fontFamily:"'DM Mono',monospace"}}>✓</span>}
                      </div>
                      {f.hint&&<div style={{fontSize:11,color:C.inkLt,marginBottom:6,fontStyle:"italic"}}>{f.hint}</div>}
                      <div style={{background:isEmpty?C.bg:C.canvas,border:`1px solid ${isEmpty&&f.required?"#fca5a5":C.border}`,borderRadius:7,padding:"10px 12px",fontSize:12,color:isEmpty?C.inkXlt:C.ink,lineHeight:1.7,whiteSpace:"pre-wrap",minHeight:36}}>
                        {isEmpty?<em>{f.placeholder||"Not yet filled in"}</em>:val}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SkillEditor({ skill, onClose, onSave }) {
  const blank = {id:"",name:"",icon:"",type:"IT Operations",status:"beta",owner:"",version:"v0.1.0",desc:"",longDesc:"",whenToUse:"",whenNotToUse:"",agentTypes:"",azureService:"",inputSchema:"",outputSchema:"",avgLatency:"",sideEffects:"",requiresApproval:"No — fires silently",authMethod:"",dataHandled:"",hipaa:"No — no patient data",minPermissions:"",auditLogged:"Yes — Azure Monitor",testCases:"",errorHandling:"",rateLimit:"",reviewCadence:"Quarterly",changelog:""};
  const [draft, setDraft] = useState(skill&&skill.id?{...skill}:{...blank});
  const [sec, setSec] = useState("identity");
  function set(k,v){setDraft(d=>({...d,[k]:v}));}
  return (
    <div onClick={e=>e.target===e.currentTarget&&onClose()} style={{position:"fixed",inset:0,background:"rgba(15,23,42,0.55)",zIndex:300,display:"flex",alignItems:"stretch",justifyContent:"flex-end"}}>
      <div style={{width:900,background:C.canvas,borderLeft:`1px solid ${C.border}`,display:"flex",flexDirection:"column",overflow:"hidden",boxShadow:"-8px 0 32px rgba(0,0,0,0.15)"}}>
        <div style={{padding:"16px 24px",borderBottom:`1px solid ${C.border}`,flexShrink:0,background:C.bg,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:16,fontWeight:800,color:C.ink,fontFamily:"'Syne',sans-serif"}}>{skill&&skill.id?"Edit Skill":"New Skill"} {draft.name&&`— ${draft.name}`}</div>
            <div style={{fontSize:11,color:C.inkMd,marginTop:2}}>Fill all 5 sections. Required fields marked in red.</div>
          </div>
          <div style={{display:"flex",gap:8}}>
            <Btn variant="primary" onClick={()=>onSave(draft)}>Save Skill</Btn>
            <button onClick={onClose} style={{background:"transparent",border:`1px solid ${C.border}`,color:C.inkMd,borderRadius:6,width:32,height:32,cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
          </div>
        </div>
        <div style={{display:"flex",background:C.bg,borderBottom:`1px solid ${C.border}`,flexShrink:0,overflowX:"auto",padding:"0 16px"}}>
          {SKILL_TEMPLATE_FIELDS.map(s=>(
            <button key={s.id} onClick={()=>setSec(s.id)} style={{padding:"10px 14px",border:"none",background:"transparent",cursor:"pointer",borderBottom:sec===s.id?`2px solid ${C.blue}`:"2px solid transparent",color:sec===s.id?C.blue:C.inkLt,fontSize:11,fontFamily:"'DM Mono',monospace",fontWeight:700,display:"flex",alignItems:"center",gap:5,whiteSpace:"nowrap",marginBottom:-1}}>
              {s.icon} {s.label.replace(/^\d+\. /,"")}
            </button>
          ))}
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"22px 24px"}}>
          {SKILL_TEMPLATE_FIELDS.filter(s=>s.id===sec).map(section=>(
            <div key={section.id}>
              <div style={{marginBottom:18}}><div style={{fontSize:16,fontWeight:800,color:C.ink,fontFamily:"'Syne',sans-serif"}}>{section.label}</div></div>
              <div style={{display:"flex",flexDirection:"column",gap:14}}>
                {section.fields.map(f=>(
                  <div key={f.key}>
                    <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:5}}><Lbl>{f.label}</Lbl>{f.required&&<span style={{fontSize:9,color:C.red,fontFamily:"'DM Mono',monospace",fontWeight:700}}>REQUIRED</span>}</div>
                    {f.hint&&<div style={{fontSize:11,color:C.inkLt,marginBottom:5,fontStyle:"italic"}}>{f.hint}</div>}
                    {f.type==="textarea"?<TxtArea value={draft[f.key]} onChange={e=>set(f.key,e.target.value)} placeholder={f.placeholder} rows={f.rows||4}/>:f.type==="select"?<Sel value={draft[f.key]} onChange={e=>set(f.key,e.target.value)} options={f.options}/>:<TxtInput value={draft[f.key]} onChange={e=>set(f.key,e.target.value)} placeholder={f.placeholder}/>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SkillsLibrary() {
  const [skills, setSkills] = useState(SKILL_SAMPLES);
  const [typeF, setTypeF] = useState("all");
  const [statusF, setStatusF] = useState("all");
  const [viewing, setViewing] = useState(null);
  const [editing, setEditing] = useState(null);
  const types = ["all","Knowledge","Communication","Security","Clinical","IT Operations"];
  const statuses = ["all","stable","beta"];
  const filtered = skills.filter(s=>(typeF==="all"||s.type===typeF)&&(statusF==="all"||s.status===statusF));
  function saveSkill(sk){setSkills(prev=>{const i=prev.findIndex(s=>s.id===sk.id);return i>=0?prev.map(s=>s.id===sk.id?sk:s):[...prev,sk];});setEditing(null);}

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:22}}>
        <div>
          <div style={{fontSize:24,fontWeight:800,color:C.ink,letterSpacing:"-0.03em",fontFamily:"'Syne',sans-serif"}}>Skills Library</div>
          <div style={{fontSize:13,color:C.inkMd,marginTop:5}}>Reusable capabilities shared across agents. Build once, attach to any agent.</div>
        </div>
        <Btn variant="primary" onClick={()=>setEditing({})}>+ New Skill</Btn>
      </div>
      <div style={{background:C.blueXL,border:`1px solid ${C.blueB}`,borderRadius:10,padding:"14px 18px",marginBottom:18,display:"flex",gap:12,alignItems:"flex-start"}}>
        <span style={{fontSize:20,flexShrink:0}}>🛠</span>
        <div>
          <div style={{fontSize:13,fontWeight:700,color:C.blue,marginBottom:4}}>Standard 5-Section Skill Template</div>
          <div style={{fontSize:12,color:C.inkMd,lineHeight:1.7}}>Every skill is documented with: <strong>Identity & Metadata</strong> → <strong>Purpose & Behaviour</strong> → <strong>Technical Spec</strong> → <strong>Security & Compliance</strong> → <strong>Testing & Governance</strong>.</div>
        </div>
      </div>
      <div style={{display:"flex",gap:6,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
        <span style={{fontSize:10,fontFamily:"'DM Mono',monospace",color:C.inkLt}}>TYPE:</span>
        {types.map(t=>{const tc=typeColors[t];return <button key={t} onClick={()=>setTypeF(t)} style={{padding:"4px 11px",borderRadius:5,fontSize:10,fontFamily:"'DM Mono',monospace",cursor:"pointer",fontWeight:700,border:"1px solid",background:typeF===t?(tc||C.ink):C.canvas,color:typeF===t?"#fff":C.inkMd,borderColor:typeF===t?(tc||C.ink):C.border}}>{t==="all"?"All":t}</button>;})}
        <span style={{width:1,height:16,background:C.border,margin:"0 4px"}}/>
        <span style={{fontSize:10,fontFamily:"'DM Mono',monospace",color:C.inkLt}}>STATUS:</span>
        {statuses.map(s=><button key={s} onClick={()=>setStatusF(s)} style={{padding:"4px 11px",borderRadius:5,fontSize:10,fontFamily:"'DM Mono',monospace",cursor:"pointer",fontWeight:700,border:"1px solid",background:statusF===s?C.ink:C.canvas,color:statusF===s?"#fff":C.inkMd,borderColor:statusF===s?C.ink:C.border}}>{s==="all"?"All":s.charAt(0).toUpperCase()+s.slice(1)}</button>)}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12}}>
        {filtered.map(s=>{
          const tc=typeColors[s.type]||C.inkMd;
          const usedBy=AGENTS.filter(a=>a.skills.includes(s.id));
          const reqFields=["id","name","type","status","owner","version","desc","longDesc","whenToUse","whenNotToUse","azureService","inputSchema","outputSchema","sideEffects","requiresApproval","authMethod","dataHandled","hipaa","minPermissions","auditLogged","errorHandling","reviewCadence"];
          const filled=reqFields.filter(k=>s[k]&&s[k].toString().trim()).length;
          const pct=Math.round((filled/reqFields.length)*100);
          return (
            <div key={s.id} onClick={()=>setViewing(s)}
              style={{background:C.canvas,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px",cursor:"pointer",transition:"all .15s",borderTop:`3px solid ${tc}`}}
              onMouseEnter={e=>{e.currentTarget.style.boxShadow="0 4px 16px rgba(0,0,0,0.07)";e.currentTarget.style.transform="translateY(-1px)";}}
              onMouseLeave={e=>{e.currentTarget.style.boxShadow="none";e.currentTarget.style.transform="";}}>
              <div style={{display:"flex",alignItems:"flex-start",gap:12,marginBottom:10}}>
                <div style={{fontSize:24,width:44,height:44,background:C.bg,border:`1px solid ${C.border}`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{s.icon||"🛠"}</div>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:3,flexWrap:"wrap"}}>
                    <span style={{fontSize:10,fontFamily:"'DM Mono',monospace",color:C.inkLt}}>{s.id}</span>
                    <span style={{fontSize:9,fontFamily:"'DM Mono',monospace",fontWeight:700,color:tc,background:`${tc}10`,border:`1px solid ${tc}33`,borderRadius:3,padding:"1px 7px"}}>{s.type}</span>
                    <span style={{fontSize:9,fontFamily:"'DM Mono',monospace",fontWeight:700,color:s.status==="stable"?C.green:C.amber,background:s.status==="stable"?C.greenB:C.amberB,border:`1px solid ${s.status==="stable"?"#a7f3d0":"#fcd34d"}`,borderRadius:3,padding:"1px 7px"}}>{s.status}</span>
                    {s.hipaa&&s.hipaa.startsWith("Yes")&&<span style={{fontSize:9,fontFamily:"'DM Mono',monospace",fontWeight:700,color:C.red,background:C.redL,border:"1px solid #fca5a5",borderRadius:3,padding:"1px 7px"}}>HIPAA</span>}
                  </div>
                  <div style={{fontSize:14,fontWeight:700,color:C.ink,fontFamily:"'Syne',sans-serif"}}>{s.name}</div>
                </div>
              </div>
              <p style={{fontSize:12,color:C.inkMd,lineHeight:1.65,marginBottom:10}}>{s.desc}</p>
              {s.avgLatency&&<div style={{fontSize:11,color:C.inkLt,marginBottom:10}}>⚡ {s.avgLatency} · {s.azureService?.split("→")[0]?.trim()}</div>}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:`1px solid ${C.border}`,paddingTop:10}}>
                <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                  {usedBy.length>0?usedBy.map(a=><span key={a.id} style={{fontSize:9,fontFamily:"'DM Mono',monospace",background:C.bg,border:`1px solid ${C.border}`,color:C.inkMd,borderRadius:4,padding:"2px 7px"}}>{a.icon} {a.name.split(" ")[0]}</span>):<span style={{fontSize:10,color:C.inkXlt}}>Not attached</span>}
                </div>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <div style={{width:60,height:4,background:C.bgDeep,borderRadius:2,overflow:"hidden"}}><div style={{height:"100%",width:`${pct}%`,background:pct===100?C.green:pct>70?C.amber:C.blueL,borderRadius:2}}/></div>
                  <span style={{fontSize:9,fontFamily:"'DM Mono',monospace",color:C.inkLt}}>{pct}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {viewing&&!editing&&<SkillDetail skill={viewing} onClose={()=>setViewing(null)} onEdit={()=>{setEditing(viewing);setViewing(null);}}/>}
      {editing&&<SkillEditor skill={editing.id?editing:null} onClose={()=>setEditing(null)} onSave={sk=>{saveSkill(sk);setViewing(sk);}}/>}
    </div>
  );
}
