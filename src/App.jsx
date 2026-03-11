import { useState } from 'react';
import { C, NAV, AGENTS } from './data/constants.js';
import { Dot } from './components/Atoms.jsx';
import AgentDrawer from './components/AgentDrawer.jsx';
import Registry from './pages/Registry.jsx';
import SkillsLibrary from './pages/SkillsLibrary.jsx';
import KnowledgeBase from './pages/KnowledgeBase.jsx';
import { AccessControl, Analytics, PlatformSettings } from './pages/OtherPages.jsx';

export default function App() {
  const [nav, setNav] = useState("registry");
  const [agents, setAgents] = useState(AGENTS);
  const [drawerAgent, setDrawerAgent] = useState(null);
  const prodCount = agents.filter(a => a.status==="production").length;
  const warnCount = agents.filter(a => a.health==="warning"||a.health==="error").length;

  return (
    <div style={{minHeight:"100vh", background:C.bg, color:C.ink, display:"flex", flexDirection:"column"}}>
      {/* Top nav */}
      <div style={{
        background:C.canvas, borderBottom:`1px solid ${C.border}`, height:54,
        display:"flex", alignItems:"center", padding:"0 20px", flexShrink:0,
        position:"sticky", top:0, zIndex:100, boxShadow:"0 1px 8px rgba(0,0,0,0.05)"
      }}>
        <div style={{display:"flex", alignItems:"center", gap:10, paddingRight:20, borderRight:`1px solid ${C.border}`, flexShrink:0}}>
          <div style={{width:28, height:28, background:C.blue, borderRadius:7, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14}}>🏥</div>
          <div>
            <div style={{fontSize:13, fontWeight:800, color:C.ink, letterSpacing:"-0.02em", fontFamily:"'Syne',sans-serif", lineHeight:1}}>CAPITAL HEALTH</div>
            <div style={{fontSize:9, color:C.inkLt, fontFamily:"'DM Mono',monospace", letterSpacing:"0.06em", textTransform:"uppercase"}}>AI Agent Platform</div>
          </div>
        </div>
        <nav style={{display:"flex", flex:1, paddingLeft:4, overflowX:"auto"}}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => setNav(n.id)} style={{
              padding:"0 14px", height:54, border:"none", cursor:"pointer", background:"transparent",
              display:"flex", alignItems:"center", gap:5,
              borderBottom:nav===n.id?`2px solid ${C.blue}`:"2px solid transparent",
              color:nav===n.id?C.blue:C.inkMd, fontSize:11, fontFamily:"'DM Mono',monospace",
              fontWeight:700, whiteSpace:"nowrap", transition:"color .12s", marginBottom:-1
            }}>
              <span style={{fontSize:13}}>{n.icon}</span>{n.label}
            </button>
          ))}
        </nav>
        <div style={{display:"flex", alignItems:"center", gap:12, flexShrink:0}}>
          {warnCount>0 && (
            <div style={{display:"flex", alignItems:"center", gap:5, background:C.amberB, border:"1px solid #fcd34d", borderRadius:5, padding:"3px 10px"}}>
              <span style={{fontSize:10}}>⚠️</span>
              <span style={{fontSize:10, color:C.amber, fontFamily:"'DM Mono',monospace", fontWeight:700}}>{warnCount} warning</span>
            </div>
          )}
          <div style={{display:"flex", alignItems:"center", gap:5}}>
            <Dot color={C.green} glow={true}/>
            <span style={{fontSize:10, color:C.inkMd, fontFamily:"'DM Mono',monospace"}}>
              {prodCount} agent{prodCount!==1?"s":""} live · Azure East US
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{flex:1, padding:"24px 28px", maxWidth:1280, width:"100%", margin:"0 auto"}}>
        {nav==="registry"  && <Registry agents={agents} onOpen={setDrawerAgent}/>}
        {nav==="skills"    && <SkillsLibrary/>}
        {nav==="knowledge" && <KnowledgeBase/>}
        {nav==="access"    && <AccessControl/>}
        {nav==="analytics" && <Analytics/>}
        {nav==="platform"  && <PlatformSettings/>}
      </div>

      {/* Agent drawer */}
      {drawerAgent && (
        <AgentDrawer
          agent={drawerAgent}
          onClose={() => setDrawerAgent(null)}
          onSave={updated => {
            setAgents(prev => prev.map(a => a.id===updated.id ? updated : a));
            setDrawerAgent(updated);
          }}
        />
      )}
    </div>
  );
}
