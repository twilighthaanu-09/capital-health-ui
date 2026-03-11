import { useState } from 'react';
import { C, DEPARTMENTS, HEALTH_CFG, AGENT_TYPE_CFG, SKILLS, KB_SOURCES, SKILL_TEMPLATE_FIELDS } from '../data/constants.js';
import { Dot, StatusPill, TypePill, Lbl, TxtInput, TxtArea, Sel, Btn, InfoBox, MetCard, SecTitle, EnvChip, PBar } from './Atoms.jsx';

export default function AgentDrawer({ agent, onClose, onSave }) {
  const [tab, setTab] = useState("overview");
  const [draft, setDraft] = useState({ ...agent });
  const [dirty, setDirty] = useState(false);
  const dept = DEPARTMENTS.find(d => d.id === agent.dept);
  const hcfg = HEALTH_CFG[agent.health] || HEALTH_CFG.building;

  function set(k, v) { setDraft(d => ({ ...d, [k]: v })); setDirty(true); }

  const TABS = [
    {id:"overview",   label:"Overview",           icon:"⬡"},
    {id:"identity",   label:"Identity & Persona",  icon:"🤖"},
    {id:"skills",     label:"Skills & Tools",       icon:"🛠"},
    {id:"knowledge",  label:"Knowledge Sources",    icon:"📚"},
    {id:"routing",    label:"Routing & Escalation", icon:"🔺"},
    {id:"guardrails", label:"Guardrails",            icon:"🛡"},
    {id:"deployment", label:"Deployment",            icon:"🚀"},
    {id:"access",     label:"Access Control",        icon:"🔑"},
  ];

  const agentSkills = SKILLS.filter(s => draft.skills.includes(s.id));
  const agentKB = KB_SOURCES.filter(k => k.agents.includes(agent.id));

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position:"fixed", inset:0, background:"rgba(15,23,42,0.55)",
        zIndex:200, display:"flex", alignItems:"stretch", justifyContent:"flex-end"
      }}
    >
      <div style={{
        width:860, background:C.canvas, borderLeft:`1px solid ${C.border}`,
        display:"flex", flexDirection:"column", overflow:"hidden",
        animation:"drIn .2s ease", boxShadow:"-8px 0 32px rgba(0,0,0,0.1)"
      }}>
        <style>{`@keyframes drIn{from{transform:translateX(30px);opacity:0}to{transform:translateX(0);opacity:1}}`}</style>

        {/* Header */}
        <div style={{
          padding:"18px 24px", borderBottom:`1px solid ${C.border}`, flexShrink:0,
          background:`linear-gradient(135deg,${dept?.color}08 0%,#fff 60%)`
        }}>
          <div style={{display:"flex", alignItems:"flex-start", gap:14}}>
            <div style={{
              width:52, height:52, borderRadius:12, background:C.bg,
              border:`2px solid ${dept?.color||C.blue}33`, display:"flex",
              alignItems:"center", justifyContent:"center", fontSize:26, flexShrink:0
            }}>{agent.icon}</div>
            <div style={{flex:1}}>
              <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:5, flexWrap:"wrap"}}>
                <span style={{fontSize:11, fontFamily:"'DM Mono',monospace", color:C.inkLt}}>{agent.id}</span>
                <StatusPill status={agent.status}/>
                <TypePill type={agent.agentType}/>
                <span style={{display:"inline-flex", alignItems:"center", gap:4, fontSize:11, color:hcfg.color}}>
                  <Dot color={hcfg.color} glow={agent.health==="healthy"}/>{hcfg.label}
                </span>
              </div>
              <div style={{fontSize:20, fontWeight:800, color:C.ink, letterSpacing:"-0.02em", fontFamily:"'Syne',sans-serif", lineHeight:1, marginBottom:4}}>{agent.name}</div>
              <div style={{fontSize:12, color:C.inkMd}}>
                <span style={{color:dept?.color, fontWeight:700}}>{dept?.label}</span>
                {" · "}{agent.version}
                {agent.owner && <>{" · "}Owner: <strong>{agent.owner}</strong></>}
              </div>
            </div>
            <div style={{display:"flex", gap:8, alignItems:"flex-start"}}>
              {dirty && <Btn variant="primary" onClick={() => { onSave(draft); setDirty(false); }}>Save Changes</Btn>}
              <button onClick={onClose} style={{
                background:"transparent", border:`1px solid ${C.border}`,
                color:C.inkMd, borderRadius:6, width:32, height:32,
                cursor:"pointer", fontSize:16, display:"flex", alignItems:"center", justifyContent:"center"
              }}>✕</button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display:"flex", background:C.bg, borderBottom:`1px solid ${C.border}`,
          flexShrink:0, overflowX:"auto", padding:"0 16px"
        }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding:"10px 14px", border:"none", background:"transparent", cursor:"pointer",
              borderBottom:tab===t.id?`2px solid ${C.blue}`:"2px solid transparent",
              color:tab===t.id?C.blue:C.inkLt, fontSize:11, fontFamily:"'DM Mono',monospace",
              fontWeight:700, display:"flex", alignItems:"center", gap:5, whiteSpace:"nowrap",
              marginBottom:-1, transition:"color .12s"
            }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Tab body */}
        <div style={{flex:1, overflowY:"auto", padding:"22px 24px"}}>

          {tab==="overview" && <div>
            <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:20}}>
              <MetCard label="RESOLUTION RATE" value={agent.metrics.resolved} color={C.green}/>
              <MetCard label="AVG HANDLE TIME" value={agent.metrics.avgHandle} color={C.blue}/>
              <MetCard label="ESCALATION RATE" value={agent.metrics.escalated} color={C.amber}/>
              <MetCard label="CSAT SCORE" value={agent.metrics.csat} color={C.purple}/>
              <MetCard label="MONTHLY VOLUME" value={agent.metrics.volume} color={C.ink}/>
              <MetCard label="AUTO ACTIONS" value={agent.metrics.autoActions} sub="executed autonomously" color={C.teal}/>
            </div>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14}}>
              <div style={{background:C.bg, border:`1px solid ${C.border}`, borderRadius:10, padding:"16px"}}>
                <SecTitle>What this agent does</SecTitle>
                <p style={{fontSize:13, color:C.inkMd, lineHeight:1.75}}>{agent.description}</p>
                <div style={{marginTop:12, padding:"10px 12px", background:C.blueXL, border:`1px solid ${C.blueB}`, borderRadius:7, fontSize:12, color:C.blue}}>
                  <strong>Business goal:</strong> {agent.purpose}
                </div>
              </div>
              <div style={{background:C.bg, border:`1px solid ${C.border}`, borderRadius:10, padding:"16px"}}>
                <SecTitle>Active channels</SecTitle>
                {agent.channels.map(ch => (
                  <div key={ch} style={{display:"flex", alignItems:"center", gap:8, padding:"7px 0", borderBottom:`1px solid ${C.border}`, fontSize:12, color:C.inkMd}}>
                    <Dot color={C.green} glow/>{ch}
                  </div>
                ))}
                <div style={{marginTop:14}}>
                  <Lbl>Runbook completion</Lbl>
                  <PBar value={agent.runbooksApproved} max={agent.runbooks}
                    color={agent.runbooksApproved===agent.runbooks?C.green:agent.runbooksApproved>agent.runbooks/2?C.amber:C.blueL}/>
                </div>
              </div>
            </div>
            <div style={{display:"flex", gap:10}}>
              {Object.entries(agent.env).map(([e, v]) => (
                <div key={e} style={{flex:1, background:C.bg, border:`1px solid ${C.border}`, borderRadius:8, padding:"12px", textAlign:"center"}}>
                  <div style={{fontSize:20, marginBottom:6}}>{v?"✅":"⬜"}</div>
                  <div style={{fontSize:10, fontFamily:"'DM Mono',monospace", fontWeight:700, color:v?C.green:C.inkXlt, textTransform:"uppercase"}}>{e}</div>
                </div>
              ))}
            </div>
          </div>}

          {tab==="identity" && <div style={{display:"flex", flexDirection:"column", gap:16}}>
            <InfoBox icon="💡" color={C.blue}>
              <strong>Non-technical:</strong> These settings control the agent's "brain" — how precise vs. creative it is, and what personality it uses when talking to users.
            </InfoBox>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12}}>
              <div>
                <Lbl>AI Model</Lbl>
                <Sel value={draft.model} onChange={e => set("model", e.target.value)} options={["gpt-4o","gpt-4o-mini","gpt-4-turbo"]}/>
              </div>
              <div>
                <Lbl>Temperature (precision ↔ creativity)</Lbl>
                <div style={{display:"flex", alignItems:"center", gap:10, marginBottom:4}}>
                  <input type="range" min={0} max={1} step={0.05} value={draft.temperature}
                    onChange={e => set("temperature", parseFloat(e.target.value))}
                    style={{flex:1, accentColor:C.blue}}/>
                  <span style={{fontFamily:"'DM Mono',monospace", fontSize:14, fontWeight:700, color:C.blue, width:34, textAlign:"right"}}>{draft.temperature}</span>
                </div>
                <div style={{fontSize:10, color:C.inkLt}}>
                  {draft.temperature<=0.2?"Highly deterministic — ideal for IT/clinical":draft.temperature<=0.4?"Balanced — good for general helpdesk":"Creative — open-ended support"}
                </div>
              </div>
              <div>
                <Lbl>Max Response Tokens</Lbl>
                <TxtInput value={draft.maxTokens} onChange={e => set("maxTokens", e.target.value)}/>
                <div style={{fontSize:10, color:C.inkLt, marginTop:4}}>≈ {Math.round((draft.maxTokens||1200)*0.75)} words max</div>
              </div>
            </div>
            <div>
              <Lbl>Persona Instruction (System Prompt Prefix)</Lbl>
              <TxtArea value={draft.persona} onChange={e => set("persona", e.target.value)} rows={5} placeholder="Describe how the agent communicates..."/>
            </div>
            <div>
              <Lbl>Agent Purpose (shown to users)</Lbl>
              <TxtInput value={draft.purpose} onChange={e => set("purpose", e.target.value)} placeholder="One sentence describing what this agent does..."/>
            </div>
            <div>
              <Lbl>Agent Type</Lbl>
              <div style={{display:"flex", gap:10}}>
                {Object.entries(AGENT_TYPE_CFG).map(([k, t]) => (
                  <div key={k} onClick={() => set("agentType", k)} style={{
                    flex:1, padding:"12px", borderRadius:8, cursor:"pointer",
                    border:`2px solid ${draft.agentType===k?t.color:C.border}`,
                    background:draft.agentType===k?t.bg:C.bg, transition:"all .15s"
                  }}>
                    <div style={{fontWeight:700, fontSize:12, color:draft.agentType===k?t.color:C.inkMd, marginBottom:3}}>{t.label}</div>
                    <div style={{fontSize:11, color:C.inkLt}}>{t.tip}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>}

          {tab==="skills" && <div>
            <InfoBox icon="🛠" color={C.purple}>
              <strong>What are skills?</strong> Skills are reusable capabilities the agent can invoke — like searching a knowledge base, sending a notification, or creating a ServiceNow ticket.
            </InfoBox>
            <div style={{margin:"16px 0"}}>
              <SecTitle action={<Btn small>+ Add Skill</Btn>}>Attached Skills ({agentSkills.length})</SecTitle>
              {agentSkills.map(s => {
                const sc = s.status==="stable";
                return (
                  <div key={s.id} style={{background:C.bg, border:`1px solid ${C.border}`, borderRadius:9, padding:"13px 16px", display:"flex", alignItems:"center", gap:12, marginBottom:8}}>
                    <div style={{fontSize:22, width:40, height:40, background:C.canvas, border:`1px solid ${C.border}`, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0}}>{s.icon}</div>
                    <div style={{flex:1}}>
                      <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:3, flexWrap:"wrap"}}>
                        <span style={{fontSize:13, fontWeight:700, color:C.ink}}>{s.name}</span>
                        <span style={{fontSize:9, fontFamily:"'DM Mono',monospace", color:C.inkLt, background:C.bg, border:`1px solid ${C.border}`, borderRadius:3, padding:"1px 6px"}}>{s.type}</span>
                        <span style={{fontSize:9, fontFamily:"'DM Mono',monospace", fontWeight:700, color:sc?C.green:C.amber, background:sc?C.greenB:C.amberB, border:`1px solid ${sc?"#a7f3d0":"#fcd34d"}`, borderRadius:3, padding:"1px 6px"}}>{s.status}</span>
                      </div>
                      <div style={{fontSize:11, color:C.inkMd}}>{s.desc}</div>
                    </div>
                    <Btn small>Configure</Btn>
                  </div>
                );
              })}
            </div>
            <SecTitle>Available from Library (not attached)</SecTitle>
            {SKILLS.filter(s => !draft.skills.includes(s.id)).map(s => (
              <div key={s.id} style={{background:C.bg, border:`1px solid ${C.border}`, opacity:0.6, borderRadius:9, padding:"10px 16px", display:"flex", alignItems:"center", gap:12, marginBottom:6}}>
                <span style={{fontSize:18}}>{s.icon}</span>
                <div style={{flex:1}}>
                  <span style={{fontSize:12, fontWeight:600, color:C.inkMd}}>{s.name}</span>
                  <span style={{fontSize:11, color:C.inkLt, marginLeft:8}}>{s.type}</span>
                </div>
                <Btn small>+ Attach</Btn>
              </div>
            ))}
          </div>}

          {tab==="knowledge" && <div>
            <InfoBox icon="📚" color={C.teal}>
              <strong>Knowledge sources</strong> are the content the agent reads before answering. Keep these current — stale knowledge produces wrong answers.
            </InfoBox>
            <div style={{margin:"16px 0"}}>
              <SecTitle action={<Btn small>+ Add Source</Btn>}>Linked Sources ({agentKB.length})</SecTitle>
              {agentKB.map(k => {
                const sc = {healthy:C.green, warning:C.amber, syncing:C.blueL, idle:C.inkXlt}[k.status];
                const syncPct = typeof k.indexed==="number" && typeof k.docs==="number" ? Math.round((k.indexed/k.docs)*100) : null;
                return (
                  <div key={k.id} style={{background:C.bg, border:`1px solid ${C.border}`, borderRadius:9, padding:"14px 16px", marginBottom:8}}>
                    <div style={{display:"flex", alignItems:"flex-start", gap:12}}>
                      <div style={{fontSize:22, flexShrink:0}}>{k.icon}</div>
                      <div style={{flex:1}}>
                        <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:5, flexWrap:"wrap"}}>
                          <span style={{fontSize:13, fontWeight:700, color:C.ink}}>{k.name}</span>
                          <span style={{fontSize:9, fontFamily:"'DM Mono',monospace", color:C.inkLt, background:C.canvas, border:`1px solid ${C.border}`, borderRadius:3, padding:"1px 6px"}}>{k.type}</span>
                          {k.hipaa && <span style={{fontSize:9, fontFamily:"'DM Mono',monospace", fontWeight:700, color:C.red, background:C.redL, border:"1px solid #fca5a5", borderRadius:3, padding:"1px 6px"}}>PHI / HIPAA</span>}
                          <span style={{display:"flex", alignItems:"center", gap:4, fontSize:10, color:sc}}><Dot color={sc}/>{k.status}</span>
                        </div>
                        <div style={{display:"flex", gap:16, fontSize:11, color:C.inkMd, marginBottom:6}}>
                          <span>📄 {k.docs} docs</span>
                          <span>⚡ {k.indexed} indexed</span>
                          <span>🕐 {k.lastSync}</span>
                        </div>
                        {syncPct!==null && <PBar value={k.indexed} max={k.docs} color={syncPct===100?C.green:syncPct>50?C.amber:C.blueL}/>}
                      </div>
                      <div style={{display:"flex", gap:6}}>
                        <Btn small>⟳ Sync</Btn>
                        <Btn small>Settings</Btn>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>}

          {tab==="routing" && <div style={{display:"flex", flexDirection:"column", gap:16}}>
            <InfoBox icon="🔺" color={C.amber}>
              <strong>Routing rules</strong> control when the agent handles a request vs. asks for clarification vs. escalates to a human.
            </InfoBox>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
              <div><Lbl>Escalation Queue</Lbl><TxtInput value={draft.escalationQueue} onChange={e => set("escalationQueue", e.target.value)}/></div>
              <div><Lbl>Active Channels</Lbl><TxtInput value={(draft.channels||[]).join(", ")} onChange={e => set("channels", e.target.value.split(", "))}/></div>
              <div><Lbl>SLA — P1 (Critical)</Lbl><TxtInput value={draft.slaP1} onChange={e => set("slaP1", e.target.value)} placeholder="1hr"/></div>
              <div><Lbl>SLA — P2 (High)</Lbl><TxtInput value={draft.slaP2} onChange={e => set("slaP2", e.target.value)} placeholder="4hr"/></div>
            </div>
            <div style={{background:C.bg, border:`1px solid ${C.border}`, borderRadius:10, padding:"16px"}}>
              <SecTitle>Confidence Thresholds</SecTitle>
              {[
                {label:"✅ Route to agent — act", key:"confidenceRoute", color:C.green, desc:"Agent confident enough to proceed"},
                {label:"🔁 Ask clarifying question", key:"confidenceClarify", color:C.amber, desc:"Agent uncertain — asks a follow-up first"},
                {label:"🔺 Escalate to human", color:C.red, desc:"Below clarify threshold — escalate immediately", fixed:true},
              ].map((r, i) => (
                <div key={i} style={{padding:"10px 0", borderBottom:i<2?`1px solid ${C.border}`:"none"}}>
                  <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4}}>
                    <div>
                      <div style={{fontSize:12, fontWeight:700, color:C.ink}}>{r.label}</div>
                      <div style={{fontSize:11, color:C.inkMd}}>{r.desc}</div>
                    </div>
                    {r.fixed
                      ? <span style={{fontFamily:"'DM Mono',monospace", fontSize:13, fontWeight:700, color:r.color}}>{"< "}{draft.confidenceClarify}</span>
                      : <div style={{display:"flex", alignItems:"center", gap:8}}>
                          <input type="range" min={0.4} max={0.99} step={0.01}
                            value={draft[r.key]} onChange={e => set(r.key, parseFloat(e.target.value))}
                            style={{width:120, accentColor:r.color}}/>
                          <span style={{fontFamily:"'DM Mono',monospace", fontSize:13, fontWeight:700, color:r.color, width:36, textAlign:"right"}}>{draft[r.key]}</span>
                        </div>
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>}

          {tab==="guardrails" && <div>
            <InfoBox icon="🛡" color={C.red}>
              <strong>Guardrails</strong> are hard rules the agent can NEVER break, enforced at the content safety layer before any response is delivered.
            </InfoBox>
            <div style={{margin:"16px 0"}}>
              <SecTitle action={<Btn small variant="danger">+ Add Rule</Btn>}>Active Rules ({(draft.guardrails||[]).length})</SecTitle>
              {(draft.guardrails||[]).map((g, i) => (
                <div key={i} style={{display:"flex", gap:10, alignItems:"flex-start", background:C.bg, border:"1px solid #fca5a5", borderLeft:`3px solid ${C.red}`, borderRadius:7, padding:"10px 14px", marginBottom:8, fontSize:12, color:C.inkMd}}>
                  <span style={{color:C.red, fontSize:14, flexShrink:0, marginTop:1}}>⛔</span>
                  <span style={{flex:1}}>{g}</span>
                  <Btn small variant="ghost">Edit</Btn>
                </div>
              ))}
            </div>
            {agent.dept==="patient" && (
              <div style={{background:"#fef2f2", border:"1px solid #fca5a5", borderRadius:10, padding:"14px 16px", fontSize:12, color:C.red}}>
                <strong>⚠ HIPAA-bound agent.</strong> All guardrail changes trigger a mandatory security review before deployment to staging or production.
              </div>
            )}
          </div>}

          {tab==="deployment" && <div>
            <InfoBox icon="🚀" color={C.teal}>
              Promote only after staging validation is signed off. Production promotion requires IT Manager or department director approval.
            </InfoBox>
            <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, margin:"16px 0"}}>
              {Object.entries(draft.env).map(([env, active]) => (
                <div key={env} style={{background:active?C.greenB:C.bg, border:`1px solid ${active?"#a7f3d0":C.border}`, borderRadius:10, padding:"18px", textAlign:"center"}}>
                  <div style={{fontSize:28, marginBottom:8}}>{active?"✅":"⬜"}</div>
                  <div style={{fontFamily:"'DM Mono',monospace", fontSize:11, fontWeight:700, color:active?C.green:C.inkXlt, textTransform:"uppercase", marginBottom:4}}>{env}</div>
                  <div style={{fontSize:10, color:C.inkLt}}>
                    {env==="dev"&&"Development sandbox"}{env==="staging"&&"Pre-production test"}{env==="prod"&&"Live production"}
                  </div>
                  {!active && <button style={{marginTop:12, background:C.blue, color:"#fff", border:"none", borderRadius:5, padding:"5px 14px", fontSize:10, fontWeight:700, cursor:"pointer", fontFamily:"'DM Mono',monospace"}}>Promote →</button>}
                </div>
              ))}
            </div>
            <div style={{background:C.bg, border:`1px solid ${C.border}`, borderRadius:10, padding:"14px 16px"}}>
              <Lbl>Deployment History</Lbl>
              {[{l:"Last Deployed",v:agent.lastDeployed},{l:"Last Modified",v:agent.lastModified},{l:"Version",v:agent.version},{l:"Model",v:agent.model}].map(r => (
                <div key={r.l} style={{display:"flex", justifyContent:"space-between", padding:"7px 0", borderBottom:`1px solid ${C.border}`, fontSize:12}}>
                  <span style={{color:C.inkMd}}>{r.l}</span>
                  <span style={{fontFamily:"'DM Mono',monospace", color:C.ink, fontSize:11}}>{r.v||"—"}</span>
                </div>
              ))}
            </div>
          </div>}

          {tab==="access" && <div>
            <InfoBox icon="🔑" color={C.blue}>
              Role-based access controls who can view, edit, and approve this agent's configuration. Mapped to Azure Active Directory groups.
            </InfoBox>
            <div style={{margin:"16px 0"}}>
              <SecTitle action={<Btn small>+ Add Role</Btn>}>Role Permissions</SecTitle>
              {agent.accessRoles.map((r, i) => (
                <div key={i} style={{background:C.bg, border:`1px solid ${C.border}`, borderRadius:9, padding:"12px 16px", marginBottom:8, display:"flex", alignItems:"center", gap:12}}>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12, fontWeight:700, color:C.ink, marginBottom:6}}>{r.role}</div>
                    <div style={{display:"flex", gap:5, flexWrap:"wrap"}}>
                      {r.permissions.map(p => (
                        <span key={p} style={{
                          fontSize:9, fontFamily:"'DM Mono',monospace", fontWeight:700,
                          padding:"2px 7px", borderRadius:3,
                          color:p.includes("approve")||p.includes("deploy")?C.red:p.includes("edit")?C.blue:C.green,
                          background:p.includes("approve")||p.includes("deploy")?C.redL:p.includes("edit")?C.blueXL:C.greenB,
                          border:`1px solid ${p.includes("approve")||p.includes("deploy")?"#fca5a5":p.includes("edit")?C.blueB:"#a7f3d0"}`
                        }}>{p.replace(/_/g," ")}</span>
                      ))}
                    </div>
                  </div>
                  <Btn small>Edit</Btn>
                </div>
              ))}
            </div>
          </div>}

        </div>
      </div>
    </div>
  );
}
