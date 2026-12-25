import{c as a,u as l,j as e,N as n,L as r,O as h}from"./index-B9wJUmCR.js";import{u as x}from"./AuthContext-B3piRoB6.js";const p=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]],g=a("layout-dashboard",p);const u=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],y=a("log-out",u);const f=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],b=a("settings",f);const v=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],j=a("user",v),w=()=>{const{user:t,loading:s,mfaEnabled:d,needsMfa:o,signOut:c,mfaSkipped:m}=x(),i=l();return s?e.jsxs("div",{className:"admin-loading",style:{height:"100vh",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",background:"#0a0a0a",color:"white",gap:"1.5rem"},children:[e.jsx("div",{className:"loader"}),e.jsx("p",{children:"Verifying session..."}),e.jsx("div",{style:{marginTop:"1rem"},children:e.jsx("button",{onClick:()=>window.location.reload(),style:{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.2)",color:"var(--text-secondary)",padding:"0.6rem 1.2rem",borderRadius:"8px",cursor:"pointer",fontSize:"0.8rem"},children:"Retry Connection"})})]}):t?d&&o&&!m?e.jsx(n,{to:"/mfa",replace:!0}):e.jsxs("div",{className:"admin-layout",children:[e.jsxs("aside",{className:"admin-sidebar glass-panel",children:[e.jsxs("div",{className:"sidebar-header",children:[e.jsx("div",{className:"admin-avatar",children:e.jsx(j,{size:20})}),e.jsxs("div",{className:"admin-info",children:[e.jsx("span",{className:"admin-name",children:"Admin"}),e.jsx("span",{className:"admin-status",children:"Authorized"})]})]}),e.jsxs("nav",{className:"admin-nav",children:[e.jsxs(r,{to:"/admin",className:`admin-nav-item ${i.pathname==="/admin"?"active":""}`,children:[e.jsx(g,{size:18}),e.jsx("span",{children:"Dashboard"})]}),e.jsxs(r,{to:"/admin/settings",className:`admin-nav-item ${i.pathname==="/admin/settings"?"active":""}`,children:[e.jsx(b,{size:18}),e.jsx("span",{children:"Settings"})]})]}),e.jsxs("button",{className:"admin-logout",onClick:c,children:[e.jsx(y,{size:18}),e.jsx("span",{children:"Sign Out"})]})]}),e.jsxs("main",{className:"admin-main",children:[e.jsxs("header",{className:"admin-header glass-panel",children:[e.jsx("h1",{children:"Management Portal"}),e.jsx("div",{className:"breadcrumb",children:"Admin / Dashboard"})]}),e.jsx("div",{className:"admin-content",children:e.jsx(h,{})})]}),e.jsx("style",{children:`
        .admin-layout {
          display: flex;
          min-height: 100vh;
          background: var(--bg-primary);
          color: white;
        }

        .admin-sidebar {
          width: 260px;
          height: 100vh;
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          border-right: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 0;
          position: sticky;
          top: 0;
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 3rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .admin-avatar {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .admin-info {
          display: flex;
          flex-direction: column;
        }

        .admin-name {
          font-weight: 600;
          font-size: 0.95rem;
        }

        .admin-status {
          font-size: 0.75rem;
          color: var(--accent-primary);
        }

        .admin-nav {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex: 1;
        }

        .admin-nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.8rem 1rem;
          border-radius: 10px;
          color: var(--text-secondary);
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .admin-nav-item:hover, .admin-nav-item.active {
          background: rgba(255, 255, 255, 0.05);
          color: white;
        }

        .admin-nav-item.active {
          color: var(--accent-primary);
        }

        .admin-logout {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.8rem 1rem;
          border-radius: 10px;
          color: #ef4444;
          background: transparent;
          border: none;
          cursor: pointer;
          transition: background 0.3s ease;
          margin-top: 2rem;
        }

        .admin-logout:hover {
          background: rgba(239, 68, 68, 0.1);
        }

        .admin-main {
          flex: 1;
          padding: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .admin-header {
          padding: 1.5rem 2rem;
          margin-bottom: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .admin-header h1 {
          font-family: var(--font-display);
          font-size: 1.5rem;
        }

        .breadcrumb {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .admin-loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100vh;
          gap: 1rem;
        }

        .loader {
          width: 48px;
          height: 48px;
          border: 3px solid rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          border-top-color: var(--accent-primary);
          animation: spin 1s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }
      `})]}):e.jsx(n,{to:"/login",state:{from:i},replace:!0})};export{w as default};
