import { useState } from 'react';
import { C, AGENTS, KB_SOURCES, RUNBOOKS, RUNBOOK_TEMPLATE_SECTIONS, STATUS_RB } from '../data/constants.js';
import { Dot, Lbl, TxtInput, TxtArea, Sel, Btn, SecTitle, PBar, RbPill } from '../components/Atoms.jsx';

function KbSources() {
  return (
    <div style={{display:"flex", flexDirection:"column", gap:10}}>
      {KB_SOURCES.map(k => {
        const sc = {healthy:C.green,warning:C.amber,syncing:C.blueL,idle:C.inkXlt}[k.status];
        const usedBy = AGENTS.filter(a=>k.agents.includes(a.id));
        const syncPct = typeof k.indexed==="number"&&typeof k.docs==="number" ? Math.round((k.indexed/k.docs)*100) : null;
        return (
          <div key={k.id} style={{background:C.canvas,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px 20px",display:"grid",gridTemplateColumns:"40px 1fr 200px 200px 150px",gap:14,alignItems:"center"}}>
            <div style={{fontSize:24}}>{k.icon}</div>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4,flexWrap:"wrap"}}>
                <span style={{fontSize:14,fontWeight:700,color:C.ink,fontFamily:"'Syne',sans-serif"}}>{k.name}</span>
                <span style={{fontSize:9,fontFamily:"'DM Mono',monospace",background:C.bg,border:`1px solid ${C.border}`,color:C.inkLt,borderRadius:3,padding:"1px 6px"}}>{k.type}</span>
                {k.hipaa&&<span style={{fontSize:9,fontFamily:"'DM Mono',monospace",fontWeight:700,color:C.red,background:C.redL,border:"1px solid #fca5a5",borderRadius:3,padding:"1px 6px"}}>PHI / HIPAA</span>}
              </div>
              <div style={{display:"flex",gap:14,fontSize:11,color:C.inkMd}}>
                <span>📄 {k.docs} docs</span><span>⚡ {k.indexed} indexed</span><span>🕐 {k.lastSync}</span>
              </div>
            </div>
            <div>{syncPct!==null&&<PBar value={k.indexed} max={k.docs} color={syncPct===100?C.green:syncPct>50?C.amber:C.blueL}/>}</div>
            <div><Lbl>Used by</Lbl>
              <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                {usedBy.map(a=><span key={a.id} style={{fontSize:9,fontFamily:"'DM Mono',monospace",background:C.bg,border:`1px solid ${C.border}`,color:C.inkMd,borderRadius:4,padding:"2px 7px"}}>{a.icon} {a.name.split(" ")[0]}</span>)}
              </div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <span style={{display:"flex",alignItems:"center",gap:4,fontSize:11,color:sc,fontFamily:"'DM Mono',monospace"}}><Dot color={sc}/>{k.status}</span>
              <Btn small>Sync</Btn>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RunbookDetail({ rb, onClose, onEdit }) {
  const [sec, setSec] = useState("identity");
  const sections = RUNBOOK_TEMPLATE_SECTIONS;
  const catColors = {Network:C.blue,"Identity & Access":C.purple,Device:C.amber,"Clinical Apps":C.teal,Software:C.green,Hardware:C.red};
  const cc = catColors[rb.category]||C.inkMd;
  const reqFields = ["id","title","category","priority","intentPhrases","confidenceMin","triageQ","guidedSteps","approvalNeeded","successCriteria","fallback","escalTriggers","escalQueue","handoffTemplate","slaTimer","owner","reviewCadence","prohibitedAdvice"];
  const filled = reqFields.filter(k=>rb[k]&&rb[k].toString().trim()).length;
  const pct = Math.round((filled/reqFields.length)*100);

  return (
    <div onClick={e=>e.target===e.currentTarget&&onClose()} style={{position:"fixed",inset:0,background:"rgba(15,23,42,0.55)",zIndex:200,display:"flex",alignItems:"stretch",justifyContent:"flex-end"}}>
      <div style={{width:920,background:C.canvas,borderLeft:`1px solid ${C.border}`,display:"flex",flexDirection:"column",overflow:"hidden",animation:"drIn .2s ease",boxShadow:"-8px 0 32px rgba(0,0,0,0.1)"}}>
        <div style={{padding:"18px 24px",borderBottom:`1px solid ${C.border}`,flexShrink:0,background:`linear-gradient(135deg,${cc}08 0%,#fff 60%)`}}>
          <div style={{display:"flex",alignItems:"flex-start",gap:14}}>
            <div style={{flex:1}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5,flexWrap:"wrap"}}>
                <span style={{fontSize:11,fontFamily:"'DM Mono',monospace",color:C.inkLt}}>{rb.id}</span>
                <RbPill status={rb.status}/>
                <span style={{fontSize:9,fontFamily:"'DM Mono',monospace",fontWeight:700,color:cc,background:`${cc}10`,border:`1px solid ${cc}33`,borderRadius:3,padding:"1px 6px"}}>{rb.category}</span>
                <span style={{fontSize:9,fontFamily:"'DM Mono',monospace",fontWeight:700,color:rb.priority.startsWith("P1")?C.red:rb.priority.startsWith("P2")?C.amber:C.inkMd}}>{rb.priority}</span>
              </div>
              <div style={{fontSize:19,fontWeight:800,color:C.ink,fontFamily:"'Syne',sans-serif",letterSpacing:"-0.02em",marginBottom:4}}>{rb.title}</div>
              <div style={{fontSize:12,color:C.inkMd}}>
                {rb.owner?<>Owner: <strong>{rb.owner}</strong> · </>:<span style={{color:C.red}}>No owner · </span>}
                {rb.version} · {rb.ticketVolume||"—"} · {rb.resolveRate||"—"} resolution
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
              <div style={{marginBottom:18}}>
                <div style={{fontSize:16,fontWeight:800,color:C.ink,fontFamily:"'Syne',sans-serif",marginBottom:3}}>{section.label}</div>
                <div style={{fontSize:11,color:C.inkMd}}>Owner: <span style={{fontWeight:700,color:C.blue}}>{section.owner}</span></div>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:16}}>
                {section.fields.map(f=>{
                  const val = rb[f.key]||"";
                  const isEmpty = !val||!val.toString().trim();
                  return (
                    <div key={f.key}>
                      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}>
                        <Lbl>{f.label}</Lbl>
                        {f.required&&isEmpty&&<span style={{fontSize:9,color:C.red,fontFamily:"'DM Mono',monospace",fontWeight:700}}>REQUIRED — Empty</span>}
                        {!isEmpty&&<span style={{fontSize:9,color:C.green,fontFamily:"'DM Mono',monospace"}}>✓</span>}
                      </div>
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

function RunbookEditor({ rb, onClose, onSave }) {
  const blank = {id:"",title:"",category:"Network",subcategory:"",priority:"P2 – High",tags:"",status:"draft",owner:"",reviewCadence:"Monthly",version:"v0.1",lastReviewed:"",agentMode:"guided",ticketVolume:"",resolveRate:"",intentPhrases:"",negTriggers:"",confidenceMin:"0.75",systemTriggers:"",triageQ:"",diagTools:"",dataCollect:"",autoActions:"",guidedSteps:"",approvalNeeded:"No — agent can proceed",successCriteria:"",fallback:"",escalTriggers:"",escalQueue:"",handoffTemplate:"",slaTimer:"",ragDocs:"",prohibitedAdvice:"",fewShotGood:"",fewShotBad:"",testCases:""};
  const [draft, setDraft] = useState(rb&&rb.id?{...rb}:{...blank});
  const [sec, setSec] = useState("identity");
  const sections = RUNBOOK_TEMPLATE_SECTIONS;
  function set(k,v){setDraft(d=>({...d,[k]:v}));}
  return (
    <div onClick={e=>e.target===e.currentTarget&&onClose()} style={{position:"fixed",inset:0,background:"rgba(15,23,42,0.55)",zIndex:300,display:"flex",alignItems:"stretch",justifyContent:"flex-end"}}>
      <div style={{width:920,background:C.canvas,borderLeft:`1px solid ${C.border}`,display:"flex",flexDirection:"column",overflow:"hidden",boxShadow:"-8px 0 32px rgba(0,0,0,0.15)"}}>
        <div style={{padding:"16px 24px",borderBottom:`1px solid ${C.border}`,flexShrink:0,background:C.bg,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div style={{fontSize:16,fontWeight:800,color:C.ink,fontFamily:"'Syne',sans-serif"}}>{rb&&rb.id?"Edit Runbook":"New Runbook"} {draft.title&&`— ${draft.title}`}</div>
            <div style={{fontSize:11,color:C.inkMd,marginTop:2}}>Fill all 6 sections. Required fields marked in red.</div>
          </div>
          <div style={{display:"flex",gap:8}}>
            <Btn variant="primary" onClick={()=>onSave(draft)}>Save Runbook</Btn>
            <button onClick={onClose} style={{background:"transparent",border:`1px solid ${C.border}`,color:C.inkMd,borderRadius:6,width:32,height:32,cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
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
              <div style={{marginBottom:18}}>
                <div style={{fontSize:16,fontWeight:800,color:C.ink,fontFamily:"'Syne',sans-serif"}}>{section.label}</div>
                <div style={{fontSize:11,color:C.inkMd,marginTop:2}}>Owner: <span style={{fontWeight:700,color:C.blue}}>{section.owner}</span></div>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:14}}>
                {section.fields.map(f=>(
                  <div key={f.key}>
                    <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:5}}><Lbl>{f.label}</Lbl>{f.required&&<span style={{fontSize:9,color:C.red,fontFamily:"'DM Mono',monospace",fontWeight:700}}>REQUIRED</span>}</div>
                    {f.hint&&<div style={{fontSize:11,color:C.inkLt,marginBottom:5,fontStyle:"italic"}}>{f.hint}</div>}
                    {f.type==="textarea"?<TxtArea value={draft[f.key]} onChange={e=>set(f.key,e.target.value)} placeholder={f.placeholder} rows={5}/>:f.type==="select"?<Sel value={draft[f.key]} onChange={e=>set(f.key,e.target.value)} options={f.options}/>:<TxtInput value={draft[f.key]} onChange={e=>set(f.key,e.target.value)} placeholder={f.placeholder}/>}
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

function RunbooksPage() {
  const [runbooks, setRunbooks] = useState(RUNBOOKS);
  const [catF, setCatF] = useState("all");
  const [statusF, setStatusF] = useState("all");
  const [viewing, setViewing] = useState(null);
  const [editing, setEditing] = useState(null);
  const cats = ["all","Network","Identity & Access","Device","Clinical Apps","Software","Hardware"];
  const statuses = ["all","approved","in-review","draft"];
  const catColors = {Network:C.blue,"Identity & Access":C.purple,Device:C.amber,"Clinical Apps":C.teal,Software:C.green,Hardware:C.red};
  const catIcons = {Network:"🌐","Identity & Access":"🔐",Device:"💻","Clinical Apps":"🏥",Software:"📦",Hardware:"🖥️"};
  const filtered = runbooks.filter(r=>(catF==="all"||r.category===catF)&&(statusF==="all"||r.status===statusF));
  const counts = {approved:0,"in-review":0,draft:0};
  runbooks.forEach(r=>{counts[r.status]=(counts[r.status]||0)+1;});
  function saveRunbook(rb){setRunbooks(prev=>{const idx=prev.findIndex(r=>r.id===rb.id);return idx>=0?prev.map(r=>r.id===rb.id?rb:r):[...prev,rb];});setEditing(null);}
  const reqFields = ["id","title","category","priority","intentPhrases","confidenceMin","triageQ","guidedSteps","approvalNeeded","successCriteria","fallback","escalTriggers","escalQueue","handoffTemplate","slaTimer","owner","reviewCadence","prohibitedAdvice"];

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:22}}>
        <div>
          <div style={{fontSize:24,fontWeight:800,color:C.ink,letterSpacing:"-0.03em",fontFamily:"'Syne',sans-serif"}}>IT Service Desk Runbooks</div>
          <div style={{fontSize:13,color:C.inkMd,marginTop:5}}>Structured runbooks that configure how the AI agent handles each issue type.</div>
        </div>
        <Btn variant="primary" onClick={()=>setEditing({})}>+ New Runbook</Btn>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:18}}>
        {[{l:"Total Runbooks",v:runbooks.length,c:C.ink},{l:"Approved",v:counts.approved,c:C.green,sub:"Live in agent"},{l:"In Review",v:counts["in-review"],c:C.amber,sub:"Awaiting sign-off"},{l:"Draft",v:counts.draft,c:C.blueL,sub:"In progress"}].map(s=>(
          <div key={s.l} style={{background:C.canvas,border:`1px solid ${C.border}`,borderRadius:10,padding:"14px 18px"}}>
            <div style={{fontSize:28,fontWeight:800,color:s.c,fontFamily:"'DM Mono',monospace",lineHeight:1}}>{s.v}</div>
            <div style={{fontSize:12,fontWeight:600,color:C.ink,marginTop:5}}>{s.l}</div>
            {s.sub&&<div style={{fontSize:11,color:C.inkLt,marginTop:2}}>{s.sub}</div>}
          </div>
        ))}
      </div>
      <div style={{background:C.blueXL,border:`1px solid ${C.blueB}`,borderRadius:10,padding:"14px 18px",marginBottom:18,display:"flex",alignItems:"flex-start",gap:12}}>
        <span style={{fontSize:20,flexShrink:0}}>📐</span>
        <div>
          <div style={{fontSize:13,fontWeight:700,color:C.blue,marginBottom:4}}>Standard 6-Section Runbook Template</div>
          <div style={{fontSize:12,color:C.inkMd,lineHeight:1.7}}>Every runbook follows the same structure: <strong>Identity & Classification</strong> → <strong>Trigger Conditions</strong> → <strong>Diagnostic Steps</strong> → <strong>Resolution Paths</strong> → <strong>Escalation Logic</strong> → <strong>Governance & AI Config</strong>.</div>
        </div>
      </div>
      <div style={{display:"flex",gap:6,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
        <span style={{fontSize:10,fontFamily:"'DM Mono',monospace",color:C.inkLt}}>CATEGORY:</span>
        {cats.map(c=>{const cc=catColors[c];return <button key={c} onClick={()=>setCatF(c)} style={{padding:"4px 11px",borderRadius:5,fontSize:10,fontFamily:"'DM Mono',monospace",cursor:"pointer",fontWeight:700,border:"1px solid",background:catF===c?(cc||C.ink):C.canvas,color:catF===c?"#fff":C.inkMd,borderColor:catF===c?(cc||C.ink):C.border}}>{c==="all"?"All":c}</button>;})}
        <span style={{width:1,height:16,background:C.border,margin:"0 4px"}}/>
        <span style={{fontSize:10,fontFamily:"'DM Mono',monospace",color:C.inkLt}}>STATUS:</span>
        {statuses.map(s=><button key={s} onClick={()=>setStatusF(s)} style={{padding:"4px 11px",borderRadius:5,fontSize:10,fontFamily:"'DM Mono',monospace",cursor:"pointer",fontWeight:700,border:"1px solid",background:statusF===s?C.ink:C.canvas,color:statusF===s?"#fff":C.inkMd,borderColor:statusF===s?C.ink:C.border}}>{s==="all"?"All":STATUS_RB[s]?.label||s}</button>)}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {filtered.map(rb=>{
          const cc = catColors[rb.category]||C.ink;
          const filled = reqFields.filter(k=>rb[k]&&rb[k].toString().trim()).length;
          const pct = Math.round((filled/reqFields.length)*100);
          const icon = catIcons[rb.category]||"📋";
          return (
            <div key={rb.id} onClick={()=>setViewing(rb)}
              style={{background:C.canvas,border:`1px solid ${C.border}`,borderRadius:10,padding:"14px 20px",display:"grid",gridTemplateColumns:"52px 1fr 180px 120px 100px 100px",gap:14,alignItems:"center",cursor:"pointer",transition:"all .15s",borderLeft:`4px solid ${cc}`}}
              onMouseEnter={e=>{e.currentTarget.style.boxShadow="0 4px 16px rgba(0,0,0,0.07)";e.currentTarget.style.transform="translateY(-1px)";}}
              onMouseLeave={e=>{e.currentTarget.style.boxShadow="none";e.currentTarget.style.transform="";}}>
              <div style={{width:48,height:48,borderRadius:10,background:`${cc}12`,border:`1px solid ${cc}33`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>{icon}</div>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4,flexWrap:"wrap"}}>
                  <span style={{fontSize:10,fontFamily:"'DM Mono',monospace",color:C.inkLt}}>{rb.id}</span>
                  <RbPill status={rb.status}/>
                  <span style={{fontSize:9,fontFamily:"'DM Mono',monospace",fontWeight:700,color:cc,background:`${cc}10`,border:`1px solid ${cc}33`,borderRadius:3,padding:"1px 6px"}}>{rb.category}</span>
                </div>
                <div style={{fontSize:14,fontWeight:800,color:C.ink,fontFamily:"'Syne',sans-serif",letterSpacing:"-0.02em",marginBottom:3}}>{rb.title}</div>
                <div style={{fontSize:11,color:C.inkMd}}>{rb.owner?<>Owner: <strong>{rb.owner}</strong> · </>:<span style={{color:C.red}}>No owner · </span>}{rb.reviewCadence||"No review cadence"}</div>
              </div>
              <div><Lbl>Completeness</Lbl><PBar value={filled} max={reqFields.length} color={pct===100?C.green:pct>70?C.amber:C.blueL}/></div>
              <div style={{textAlign:"center"}}><Lbl>Priority</Lbl><span style={{fontSize:11,fontFamily:"'DM Mono',monospace",fontWeight:700,color:rb.priority.startsWith("P1")?C.red:rb.priority.startsWith("P2")?C.amber:C.inkMd}}>{rb.priority.split(" ")[0]}</span></div>
              <div style={{textAlign:"center"}}><Lbl>Volume/mo</Lbl><div style={{fontSize:12,fontWeight:700,color:C.ink,fontFamily:"'DM Mono',monospace"}}>{rb.ticketVolume||"—"}</div></div>
              <div style={{textAlign:"center"}}><Lbl>Resolve %</Lbl><div style={{fontSize:12,fontWeight:700,fontFamily:"'DM Mono',monospace",color:rb.resolveRate&&parseInt(rb.resolveRate)>=75?C.green:rb.resolveRate&&parseInt(rb.resolveRate)>=50?C.amber:C.inkXlt}}>{rb.resolveRate||"—"}</div></div>
            </div>
          );
        })}
      </div>
      {viewing&&!editing&&<RunbookDetail rb={viewing} onClose={()=>setViewing(null)} onEdit={()=>{setEditing(viewing);setViewing(null);}}/>}
      {editing&&<RunbookEditor rb={editing.id?editing:null} onClose={()=>setEditing(null)} onSave={rb=>{saveRunbook(rb);setViewing(rb);}}/>}
    </div>
  );
}

export default function KnowledgeBase() {
  const [kbTab, setKbTab] = useState("sources");
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:18}}>
        <div>
          <div style={{fontSize:24,fontWeight:800,color:C.ink,letterSpacing:"-0.03em",fontFamily:"'Syne',sans-serif"}}>Knowledge Base</div>
          <div style={{fontSize:13,color:C.inkMd,marginTop:5}}>Content sources and runbooks that agents read before answering.</div>
        </div>
        {kbTab==="sources"?<Btn variant="primary">+ Add Source</Btn>:<Btn variant="primary">+ New Runbook</Btn>}
      </div>
      <div style={{display:"flex",borderBottom:`1px solid ${C.border}`,marginBottom:22}}>
        {[{id:"sources",label:"Content Sources",icon:"📂"},{id:"runbooks",label:"IT Runbooks",icon:"📋"}].map(t=>(
          <button key={t.id} onClick={()=>setKbTab(t.id)} style={{padding:"10px 18px",border:"none",background:"transparent",cursor:"pointer",borderBottom:kbTab===t.id?`2px solid ${C.blue}`:"2px solid transparent",marginBottom:-1,color:kbTab===t.id?C.blue:C.inkMd,fontSize:12,fontFamily:"'DM Mono',monospace",fontWeight:700,display:"flex",alignItems:"center",gap:6}}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>
      {kbTab==="sources" && <KbSources/>}
      {kbTab==="runbooks" && <RunbooksPage/>}
    </div>
  );
}
