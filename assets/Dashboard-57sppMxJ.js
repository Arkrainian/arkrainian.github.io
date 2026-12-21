import{c as f,r as o,j as e}from"./index-CMoMR0ky.js";import{u as w,s as g}from"./AuthContext-cu3-41qs.js";import{S as M}from"./shield-check-B8ClbW39.js";const C=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]],T=f("clipboard-check",C);const z=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],I=f("database",z);const R=[["path",{d:"M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34",key:"o6klzx"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z",key:"zhnas1"}]],P=f("file-pen",R);const V=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],_=f("shield",V),q=({onComplete:n})=>{const{verifyOTP:d}=w(),[i,b]=o.useState(""),[j,S]=o.useState(""),[x,E]=o.useState(""),[m,l]=o.useState(""),[h,p]=o.useState(!1),[N,v]=o.useState(""),[y,r]=o.useState(""),A=async()=>{p(!0),l(""),r("Connecting to Supabase..."),console.log("MFAEnrollment: Requesting QR code...");try{const a=`Admin-${Date.now()}`,{data:t,error:s}=await g.auth.mfa.enroll({factorType:"totp",friendlyName:a});if(s)if(s.message.includes("already exists")||s.status===422){r("Resolving previous setup..."),console.log("MFAEnrollment: Conflict detected, cleaning up factors...");const{data:u}=await g.auth.mfa.listFactors();if(u?.all){for(const F of u.all)await g.auth.mfa.unenroll({factorId:F.id});r("Retrying setup...");const c=await g.auth.mfa.enroll({factorType:"totp",friendlyName:a});if(c.error)throw c.error;v(c.data.id),b(c.data.totp.qr_code),S(c.data.totp.secret)}else throw s}else throw s.status===403||s.message.includes("403")?new Error("403 Forbidden: Ensure 'Email Confirmation' is DISABLED in Supabase Auth settings."):s;else t&&(v(t.id),b(t.totp.qr_code),S(t.totp.secret));r(""),console.log("MFAEnrollment: Setup ready.")}catch(a){console.error("MFAEnrollment Error:",a.message),l(a.message),r("")}finally{p(!1)}},k=async a=>{if(a.preventDefault(),x.length<6){l("Please enter all 6 digits");return}p(!0),l(""),r("Starting verification...");try{console.log("MFAEnrollment: --- VERIFICATION ATTEMPT START ---"),console.log("MFAEnrollment: Factor to verify:",N);const t=new Promise((s,u)=>setTimeout(()=>u(new Error("Supabase is not responding. This usually means a network blockage or slow connection. Please try clicking 'Confirm' again.")),25e3));r("Step 1/2: Sending code..."),await Promise.race([d(N,x),t]),console.log("MFAEnrollment: Verification logical success."),r("Step 2/2: Finishing up..."),n&&(console.log("MFAEnrollment: Closing enrollment UI."),setTimeout(n,300))}catch(t){console.error("MFAEnrollment Error Handle:",t.message),l(t.message||"Verification failed. Please try again."),r("")}finally{p(!1),console.log("MFAEnrollment: --- VERIFICATION ATTEMPT END ---")}};return i?e.jsxs("div",{className:"mfa-enroll",children:[e.jsx("h3",{children:"Setup Authenticator"}),e.jsx("p",{children:"Scan this QR code with your authenticator app (Google Authenticator, Authy, etc.)"}),e.jsx("div",{className:"qr-container",children:e.jsx("img",{src:i,alt:"MFA QR Code"})}),e.jsxs("div",{className:"secret-box",children:[e.jsx("code",{children:j}),e.jsx("button",{onClick:()=>navigator.clipboard.writeText(j),title:"Copy secret",children:e.jsx(T,{size:16})})]}),e.jsxs("form",{onSubmit:k,className:"verify-form",children:[e.jsx("input",{type:"text",placeholder:"Enter 6-digit code",maxLength:6,value:x,onChange:a=>E(a.target.value.replace(/[^0-9]/g,"")),required:!0}),m&&e.jsx("p",{className:"error",children:m}),e.jsx("button",{type:"submit",className:"btn btn-primary",disabled:h,children:h?"Verifying...":"Confirm Setup"})]}),e.jsx("style",{children:`
        .mfa-enroll { text-align: center; }
        .qr-container { background: white; padding: 1rem; border-radius: 12px; display: inline-block; margin: 1.5rem 0; }
        .qr-container img { width: 200px; height: 200px; display: block; }
        .secret-box { display: flex; align-items: center; justify-content: center; gap: 1rem; background: rgba(255,255,255,0.05); padding: 0.5rem 1rem; border-radius: 8px; margin-bottom: 2rem; }
        .secret-box code { font-size: 0.8rem; letter-spacing: 0.1rem; }
        .verify-form { display: flex; flex-direction: column; gap: 1rem; max-width: 300px; margin: 0 auto; }
        .verify-form input { padding: 0.8rem; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; color: white; text-align: center; font-size: 1.2rem; }
        .error { color: #ef4444; font-size: 0.85rem; }
      `})]}):e.jsxs("div",{className:"mfa-setup",children:[e.jsx("h3",{children:"Secure your account"}),e.jsx("p",{children:"Enable Multi-Factor Authentication to keep your dashboard safe."}),e.jsx("button",{className:"btn btn-primary",onClick:A,disabled:h,children:h?y||"Working...":"Setup Authenticator"}),y&&e.jsx("p",{style:{fontSize:"0.8rem",color:"gray",marginTop:"0.5rem"},children:y}),m&&e.jsx("p",{className:"error",style:{marginTop:"1rem",color:"#ef4444",fontSize:"0.85rem"},children:m})]})},O=()=>{const{mfaEnabled:n}=w(),[d,i]=o.useState(!1);return e.jsxs("div",{className:"dashboard-container",children:[e.jsxs("div",{className:"dashboard-grid",children:[e.jsxs("div",{className:"dash-card glass-panel",children:[e.jsxs("div",{className:"dash-card-header",children:[n?e.jsx(M,{className:"status-icon secured",size:24}):e.jsx(_,{className:"status-icon warning",size:24}),e.jsx("h3",{children:"Account Security"})]}),e.jsxs("div",{className:"dash-card-content",children:[e.jsxs("p",{children:["Two-Factor Authentication is ",e.jsx("strong",{children:n?"Enabled":"Disabled"}),"."]}),!n&&!d&&e.jsx("button",{className:"btn btn-outline",style:{marginTop:"1rem"},onClick:()=>i(!0),children:"Setup 2FA Now"}),d&&e.jsx("div",{className:"mfa-embedded",children:e.jsx(q,{onComplete:()=>i(!1)})}),e.jsxs("div",{className:"troubleshooting",style:{marginTop:"2rem",borderTop:"1px solid rgba(255,255,255,0.05)",paddingTop:"1rem"},children:[e.jsx("p",{style:{fontSize:"0.75rem",color:"rgba(255,255,255,0.4)",marginBottom:"0.5rem"},children:"Login issues?"}),e.jsx("button",{onClick:()=>{localStorage.clear(),sessionStorage.clear(),window.location.href="/"},style:{fontSize:"0.7rem",background:"rgba(239, 68, 68, 0.1)",color:"#ef4444",border:"1px solid rgba(239, 68, 68, 0.2)",padding:"0.4rem 0.8rem",borderRadius:"6px",cursor:"pointer"},children:"Hard Reset Session (Emergency Log Out)"})]})]})]}),e.jsxs("div",{className:"dash-card glass-panel",children:[e.jsxs("div",{className:"dash-card-header",children:[e.jsx(I,{size:24}),e.jsx("h3",{children:"Data Sync Status"})]}),e.jsxs("div",{className:"dash-card-content",children:[e.jsxs("p",{children:["System is currently running on ",e.jsx("strong",{children:"Static JSON"}),"."]}),e.jsxs("div",{className:"sync-info",children:[e.jsx("span",{className:"info-badge",children:"In Progress"}),e.jsx("p",{className:"subtext",children:"Migrating local data to Supabase..."})]})]})]}),e.jsxs("div",{className:"dash-card glass-panel full-width",children:[e.jsxs("div",{className:"dash-card-header",children:[e.jsx(P,{size:24}),e.jsx("h3",{children:"Recent Items"})]}),e.jsx("div",{className:"dash-card-content",children:e.jsx("p",{className:"empty-state",children:"No dynamic items yet. Complete the database migration to start editing live."})})]})]}),e.jsx("style",{children:`
        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 2rem;
        }

        .full-width {
          grid-column: 1 / -1;
        }

        .dash-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .dash-card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: var(--accent-primary);
        }

        .dash-card-header h3 {
          color: white;
          font-size: 1.1rem;
        }

        .status-icon.secured { color: #10b981; }
        .status-icon.warning { color: #f59e0b; }

        .dash-card-content {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .sync-info {
          margin-top: 1.5rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 12px;
          border-left: 3px solid var(--accent-primary);
        }

        .info-badge {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          background: rgba(56, 189, 248, 0.1);
          color: var(--accent-primary);
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
          margin-bottom: 0.5rem;
        }

        .subtext {
          font-size: 0.85rem;
          opacity: 0.7;
        }

        .empty-state {
          padding: 3rem;
          text-align: center;
          opacity: 0.5;
          font-style: italic;
        }

        .mfa-embedded {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
      `})]})};export{O as default};
