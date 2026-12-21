import{c as b,r as i,a as j,R as v,j as e}from"./index-OrMP_ub6.js";import{u as p}from"./AuthContext-DxbiYB9_.js";import{m as N,C as w}from"./proxy-rycFJv80.js";const z=[["path",{d:"m10 17 5-5-5-5",key:"1bsop3"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}]],L=b("log-in",z),A=()=>{const[t,u]=i.useState(""),[s,h]=i.useState(""),[o,l]=i.useState(""),[d,c]=i.useState(!1),{signIn:x,needsMfa:n}=p(),a=j(),f=async r=>{r.preventDefault(),c(!0),l("");try{await x(t,s),setTimeout(()=>{a(n?"/mfa":"/admin")},600)}catch(y){l(y.message)}finally{c(!1)}},{user:m,loading:g}=p();return v.useEffect(()=>{!g&&m&&!n&&a("/admin")},[m,g,n,a]),e.jsxs("div",{className:"login-container",children:[e.jsxs(N.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},className:"login-card glass-panel",children:[e.jsxs("div",{className:"login-header",children:[e.jsx(L,{className:"login-icon",size:32}),e.jsx("h2",{children:"Admin Login"}),e.jsx("p",{children:"Secure authentication required"})]}),e.jsxs("form",{onSubmit:f,className:"login-form",children:[e.jsxs("div",{className:"input-group",children:[e.jsx("label",{children:"Email Address"}),e.jsx("input",{type:"email",placeholder:"admin@example.com",value:t,onChange:r=>u(r.target.value),required:!0})]}),e.jsxs("div",{className:"input-group",children:[e.jsx("label",{children:"Password"}),e.jsx("input",{type:"password",placeholder:"••••••••",value:s,onChange:r=>h(r.target.value),required:!0})]}),o&&e.jsxs("div",{className:"error-message",children:[e.jsx(w,{size:16}),e.jsx("span",{children:o})]}),e.jsx("button",{type:"submit",className:"btn btn-primary glow-on-hover",disabled:d,children:d?"Authenticating...":"Sign In"})]})]}),e.jsx("style",{jsx:!0,children:`
        .login-container {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 80vh;
          padding: 2rem;
        }

        .login-card {
          width: 100%;
          max-width: 400px;
          padding: 2.5rem;
          text-align: center;
        }

        .login-header {
          margin-bottom: 2rem;
        }

        .login-icon {
          color: var(--accent-primary);
          margin-bottom: 1rem;
        }

        .login-header h2 {
          font-family: var(--font-display);
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }

        .login-header p {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          text-align: left;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .input-group label {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .input-group input {
          padding: 0.8rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          color: white;
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }

        .input-group input:focus {
          outline: none;
          border-color: var(--accent-primary);
        }

        .error-message {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #ef4444;
          background: rgba(239, 68, 68, 0.1);
          padding: 0.75rem;
          border-radius: 8px;
          font-size: 0.85rem;
        }

        .btn-primary {
          padding: 1rem;
          margin-top: 0.5rem;
        }
      `})]})};export{A as default};
