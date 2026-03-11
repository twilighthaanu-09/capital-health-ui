import { C, AGENTS, USERS, DEPARTMENTS } from '../data/constants.js';
import { Btn } from '../components/Atoms.jsx';

export function AccessControl() {
  const deptColors = {it:C.blue,patient:C.teal,hr:C.purple,vendor:"#334155"};
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:22}}>
        <div>
          <div style={{fontSize:24,fontWeight:800,color:C.ink,letterSpacing:"-0.03em",fontFamily:"'Syne',sans-serif"}}>Access & Permissions</div>
          <div style={{fontSize:13,color:C.inkMd,marginTop:5}}>Who can view, edit, approve, and deploy each agent. Synced with Azure Active Directory.</div>
        </div>
        <Btn variant="primary">+ Add User</Btn>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {USERS.map(u=>{
          const agentAccess = AGENTS.filter(a=>u.access.includes(a.id));
          const dc = deptColors[u.dept]||C.ink;
          return (
            <div key={u.id} style={{background:C.canvas,border:`1px solid ${C.border}`,borderRadius:10,padding:"14px 18px",display:"grid",gridTemplateColumns:"1fr 160px 1fr 120px",gap:14,alignItems:"center"}}>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:C.ink,marginBottom:2}}>{u.name}</div>
                <div style={{fontSize:11,color:C.inkMd}}>{u.role}</div>
              </div>
              <div>
                <span style={{fontSize:10,fontFamily:"'DM Mono',monospace",fontWeight:700,color:dc,background:`${dc}10`,border:`1px solid ${dc}33`,borderRadius:4,padding:"2px 8px"}}>
                  {u.dept==="vendor"?"Vendor":DEPARTMENTS.find(d=>d.id===u.dept)?.label||u.dept}
                </span>
              </div>
              <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                {agentAccess.map(a=><span key={a.id} style={{fontSize:9,fontFamily:"'DM Mono',monospace",background:C.bg,border:`1px solid ${C.border}`,color:C.inkMd,borderRadius:4,padding:"2px 7px"}}>{a.icon} {a.name.split(" ")[0]}</span>)}
              </div>
              <div style={{display:"flex",alignItems:"center",gap:8,justifyContent:"flex-end"}}>
                <span style={{fontSize:9,fontFamily:"'DM Mono',monospace",fontWeight:700,color:u.status==="active"?C.green:C.red,background:u.status==="active"?C.greenB:C.redL,border:`1px solid ${u.status==="active"?"#a7f3d0":"#fca5a5"}`,borderRadius:4,padding:"2px 8px"}}>{u.status}</span>
                <Btn small>Edit</Btn>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Analytics() {
  const topIssues = [
    {name:"Password Reset",   count:1840,pct:87,auto:true},
    {name:"VPN Failure",      count:620, pct:74,auto:true},
    {name:"AD Account Unlock",count:480, pct:91,auto:true},
    {name:"Epic Login Issues",count:310, pct:55,auto:false},
    {name:"Laptop Boot",      count:290, pct:41,auto:false},
  ];
  const roadmap = [
    {name:"Appointment Scheduling",dept:"Patient Services",status:"Staging — Q2 2026",color:C.teal,  icon:"📅"},
    {name:"HR Helpdesk",           dept:"Human Resources", status:"Dev — Q3 2026",    color:C.purple,icon:"👥"},
    {name:"Finance Q&A",           dept:"Finance",          status:"Planned — Q4 2026",color:C.green, icon:"💳"},
    {name:"Facilities Requests",   dept:"Facilities",       status:"Planned — Q1 2027",color:C.amber, icon:"🏢"},
  ];
  return (
    <div>
      <div style={{marginBottom:22}}>
        <div style={{fontSize:24,fontWeight:800,color:C.ink,letterSpacing:"-0.03em",fontFamily:"'Syne',sans-serif"}}>Analytics & Performance</div>
        <div style={{fontSize:13,color:C.inkMd,marginTop:5}}>Platform-wide metrics. Last 30 days.</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:20}}>
        {[{l:"TICKETS HANDLED",v:"8,240",sub:"Last 30 days",c:C.blue},{l:"RESOLVED AUTONOMOUSLY",v:"74%",sub:"IT Service Desk",c:C.green},{l:"AVG HANDLE TIME",v:"3.2 min",sub:"All agents",c:C.teal},{l:"ESCALATION RATE",v:"18%",sub:"Below 20% target",c:C.amber},{l:"CSAT SCORE",v:"4.1/5",sub:"Staff satisfaction",c:C.purple},{l:"AGENT UPTIME",v:"99.8%",sub:"Last 30 days",c:C.green}].map(s=>(
          <div key={s.l} style={{background:C.canvas,border:`1px solid ${C.border}`,borderRadius:8,padding:"14px 16px"}}>
            <div style={{fontSize:22,fontWeight:800,color:s.c,fontFamily:"'DM Mono',monospace",lineHeight:1}}>{s.v}</div>
            <div style={{fontSize:11,color:C.inkLt,marginTop:5,fontFamily:"'DM Mono',monospace"}}>{s.l}</div>
            <div style={{fontSize:10,color:C.inkXlt,marginTop:2}}>{s.sub}</div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        <div style={{background:C.canvas,border:`1px solid ${C.border}`,borderRadius:10,padding:"18px"}}>
          <div style={{fontSize:13,fontWeight:700,color:C.ink,marginBottom:14}}>Top Issue Types — IT Service Desk</div>
          {topIssues.map((t,i)=>(
            <div key={i} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                <span style={{fontSize:12,color:C.ink,fontWeight:600}}>{t.name}</span>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:9,fontFamily:"'DM Mono',monospace",fontWeight:700,color:t.auto?C.green:C.amber,background:t.auto?C.greenB:C.amberB,border:`1px solid ${t.auto?"#a7f3d0":"#fcd34d"}`,borderRadius:3,padding:"1px 6px"}}>{t.auto?"AUTO":"GUIDED"}</span>
                  <span style={{fontSize:11,fontFamily:"'DM Mono',monospace",color:C.inkMd}}>{t.count}</span>
                  <span style={{fontSize:11,fontFamily:"'DM Mono',monospace",fontWeight:700,color:t.pct>80?C.green:t.pct>60?C.amber:C.red}}>{t.pct}%</span>
                </div>
              </div>
              <div style={{height:5,background:C.bgDeep,borderRadius:3,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${t.pct}%`,background:t.pct>80?C.green:t.pct>60?C.amber:C.red,borderRadius:3}}/>
              </div>
            </div>
          ))}
        </div>
        <div style={{background:C.canvas,border:`1px solid ${C.border}`,borderRadius:10,padding:"18px"}}>
          <div style={{fontSize:13,fontWeight:700,color:C.ink,marginBottom:14}}>Expansion Roadmap</div>
          {roadmap.map((r,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:i<roadmap.length-1?`1px solid ${C.border}`:"none"}}>
              <div style={{fontSize:22,width:38,height:38,background:C.bg,border:`1px solid ${C.border}`,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{r.icon}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:12,fontWeight:700,color:C.ink}}>{r.name}</div>
                <div style={{fontSize:11,color:C.inkMd}}>{r.dept}</div>
              </div>
              <span style={{fontSize:10,fontFamily:"'DM Mono',monospace",color:r.color,background:`${r.color}10`,border:`1px solid ${r.color}33`,borderRadius:4,padding:"2px 8px",fontWeight:700}}>{r.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PlatformSettings() {
  const sections = [
    {title:"Azure OpenAI",     icon:"🧠",items:[{l:"Endpoint",v:"eastus.api.cognitive.microsoft.com"},{l:"Deployment",v:"gpt-4o-cap-health"},{l:"API Version",v:"2025-01-01-preview"},{l:"Private Endpoint",v:"✅ Active"}]},
    {title:"Azure AI Search",  icon:"🔍",items:[{l:"Service",v:"caphealth-aisearch"},{l:"Index",v:"ch-runbooks-v2"},{l:"Semantic Config",v:"healthcare-default"},{l:"Vector Dims",v:"1536"}]},
    {title:"HIPAA & Compliance",icon:"🛡",items:[{l:"PHI Detection",v:"✅ Azure AI Language"},{l:"Audit Logging",v:"✅ Azure Monitor"},{l:"Data Residency",v:"US East (HIPAA BAA)"},{l:"Encryption",v:"✅ At-rest + In-transit"}]},
    {title:"Identity & Auth",  icon:"🔑",items:[{l:"Staff Auth",v:"Azure Active Directory"},{l:"Patient Auth",v:"Azure AD B2C"},{l:"Secret Storage",v:"Azure Key Vault"},{l:"MFA",v:"✅ Required all roles"}]},
    {title:"Integration Bus",  icon:"🔄",items:[{l:"Messaging",v:"Azure Service Bus"},{l:"Events",v:"Azure Event Grid"},{l:"EHR Abstraction",v:"Azure Health Data Services (FHIR)"},{l:"ITSM",v:"ServiceNow REST API"}]},
    {title:"Observability",    icon:"📊",items:[{l:"Tracing",v:"OpenTelemetry → App Insights"},{l:"Logs",v:"Azure Log Analytics"},{l:"Alerts",v:"Azure Monitor"},{l:"Token Governance",v:"Azure OpenAI Quotas"}]},
  ];
  return (
    <div>
      <div style={{marginBottom:22}}>
        <div style={{fontSize:24,fontWeight:800,color:C.ink,letterSpacing:"-0.03em",fontFamily:"'Syne',sans-serif"}}>Platform Settings</div>
        <div style={{fontSize:13,color:C.inkMd,marginTop:5}}>Azure infrastructure, integrations, compliance, and observability configuration.</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        {sections.map(s=>(
          <div key={s.title} style={{background:C.canvas,border:`1px solid ${C.border}`,borderRadius:10,padding:"16px"}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
              <span style={{fontSize:20}}>{s.icon}</span>
              <span style={{fontSize:14,fontWeight:700,color:C.ink,fontFamily:"'Syne',sans-serif"}}>{s.title}</span>
            </div>
            {s.items.map(item=>(
              <div key={item.l} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.border}`,fontSize:11}}>
                <span style={{color:C.inkMd}}>{item.l}</span>
                <span style={{fontFamily:"'DM Mono',monospace",color:C.ink,fontSize:10,textAlign:"right",maxWidth:160}}>{item.v}</span>
              </div>
            ))}
            <button style={{marginTop:12,background:"transparent",border:`1px solid ${C.border}`,color:C.inkMd,borderRadius:5,padding:"5px 12px",fontSize:10,fontFamily:"'DM Mono',monospace",cursor:"pointer",fontWeight:700}}>Configure →</button>
          </div>
        ))}
      </div>
    </div>
  );
}
