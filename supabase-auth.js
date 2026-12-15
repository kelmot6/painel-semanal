/* Supabase Auth + sync for the existing single-file panel.
   Client-side publishable key only. Never use a service_role/secret key here. */
(() => {
  const cfg = window.SUPABASE_CONFIG || {};
  const configReady = cfg.url && cfg.publishableKey &&
    /^https:\/\//.test(cfg.url) &&
    !cfg.url.includes("COLE_AQUI") && !cfg.publishableKey.includes("COLE_AQUI");
  const style = document.createElement("style");
  style.textContent = `
    body.auth-locked .wrap { display:none !important; }
    #authGate{--auth-bg:#0a100e;--auth-card:#121b17;--auth-card2:#17231d;--auth-line:#2b3b32;--auth-text:#edf5ef;--auth-muted:#a2b3a8;--auth-accent:#b8f36b;min-height:100vh;display:grid;place-items:center;padding:28px 18px;color:var(--auth-text);background:radial-gradient(ellipse at 18% 12%,#1d3a2a 0,transparent 34%),radial-gradient(ellipse at 90% 85%,#1b3026 0,transparent 30%),var(--auth-bg);font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif;color-scheme:dark}
    #authGate .auth-card{position:relative;isolation:isolate;overflow:hidden;width:min(100%,470px);padding:clamp(23px,5vw,36px);border:1px solid #35483b;border-radius:25px;background:linear-gradient(145deg,rgba(22,34,28,.97),rgba(14,22,18,.98));box-shadow:0 28px 80px #0008, inset 0 1px #ffffff0b}
    #authGate .auth-card:before{content:"";position:absolute;z-index:-1;width:210px;height:210px;right:-95px;top:-105px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#c9ff8a55,#8bd64a08 65%,transparent 70%);filter:blur(1px)}
    #authGate .auth-brand{display:flex;align-items:center;gap:10px;margin-bottom:24px}
    #authGate .auth-mark{width:37px;height:37px;display:grid;place-items:center;border:1px solid #a8e96b66;border-radius:12px;background:linear-gradient(145deg,#c8ff85,#72b83c);color:#15200f;font-weight:950;box-shadow:0 7px 20px #9ee65b30;transform:rotate(-5deg)}
    #authGate .auth-brand-copy{display:grid;gap:1px}#authGate .auth-brand-copy strong{font-size:11px;letter-spacing:2px;color:var(--auth-accent)}#authGate .auth-brand-copy span{font-size:10px;color:var(--auth-muted);letter-spacing:.7px}
    #authGate h1{margin:0 0 8px;font-size:clamp(25px,5vw,30px);letter-spacing:-.8px;line-height:1.15}#authGate .auth-intro{margin:0 0 20px;color:var(--auth-muted);font-size:13px;line-height:1.65;max-width:38ch}
    #authGate label{display:block;font-size:11px;font-weight:700;letter-spacing:.2px;color:#c0cec4;margin:13px 0 6px}
    #authGate input,#authGate select{width:100%;min-height:45px;padding:11px 13px;border-radius:11px;background:#0b130f;color:var(--auth-text);border:1px solid var(--auth-line);outline:none;color-scheme:dark}
    #authGate input:focus,#authGate select:focus{border-color:var(--auth-accent);box-shadow:0 0 0 3px #b8f36b1c}
    #authGate input::placeholder{color:#718078}
    #authGate input:-webkit-autofill,#authGate input:-webkit-autofill:hover,#authGate input:-webkit-autofill:focus{-webkit-text-fill-color:var(--auth-text);-webkit-box-shadow:0 0 0 1000px #0b130f inset;transition:background-color 9999s ease-in-out 0s}
    #authGate button{margin:8px 6px 0 0;padding:11px 14px;min-height:42px;border-radius:11px;border:1px solid var(--auth-line);background:#19251e;color:var(--auth-text);cursor:pointer;font-weight:650;font-size:12px;transition:transform .16s ease,border-color .16s ease,background .16s ease}
    #authGate button:hover{border-color:#718d76;transform:translateY(-1px)}#authGate button:focus-visible{outline:2px solid var(--auth-accent);outline-offset:3px}
    #authGate button.primary{background:linear-gradient(135deg,#c5fb83,#a8e65c);color:#14200f;border-color:#b8f36b;box-shadow:0 8px 20px #a5e75b20}
    #authGate button:disabled{opacity:.55;cursor:wait;transform:none}
    #authGate .status{white-space:pre-wrap;margin-top:16px;padding:0;color:var(--auth-accent);font-size:12px;line-height:1.55}
    #authGate .choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
    #authGate .mode-switch{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:20px 0 15px;padding:5px;border:1px solid var(--auth-line);border-radius:14px;background:#0b130f}
    #authGate .mode-switch button{flex:1;margin:0;min-height:42px;background:transparent;border-color:transparent;color:var(--auth-muted)}
    #authGate .mode-switch button[aria-pressed="true"]{background:linear-gradient(135deg,#c5fb83,#a8e65c);border-color:#b8f36b;color:#14200f;box-shadow:0 4px 13px #a5e75b20}
    #authGate .auth-submit-row{display:grid;grid-template-columns:1fr;gap:8px;margin-top:15px}
    #authGate .auth-submit-row button{width:100%;margin:0;min-height:47px;font-size:13px}
    #authGate .auth-secondary{display:flex;justify-content:center;width:100%;margin:9px 0 0!important;background:transparent!important;border-color:transparent!important;color:var(--auth-muted)!important;box-shadow:none!important;font-weight:500!important}
    #authGate .auth-fields-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}#authGate .auth-fields-grid .wide{grid-column:1/-1}
    #authGate .auth-hint{margin:9px 0 0;color:var(--auth-muted);font-size:10px;line-height:1.5}
    #authGate [hidden]{display:none!important}
    @media(max-width:480px){#authGate{padding:14px}#authGate .auth-card{padding:23px 20px;border-radius:21px}#authGate .auth-fields-grid{grid-template-columns:1fr}#authGate .auth-fields-grid .wide{grid-column:auto}}
    @media(prefers-reduced-motion:reduce){#authGate button{transition:none}}
  `;
  document.head.appendChild(style);
  document.body.classList.add("auth-locked");
  const gate = document.createElement("section");
  gate.id = "authGate";
  gate.innerHTML = `<div class="auth-card">
    <div class="auth-brand"><div class="auth-mark">H+</div><div class="auth-brand-copy"><strong>PAINEL HÍBRIDO</strong><span>TREINO · ROTINA · EVOLUÇÃO</span></div></div>
    <h1 id="authTitle">Bem-vindo de volta.</h1>
    <p class="auth-intro" id="authIntro">Entre para continuar acompanhando sua evolução.</p>
    <div id="authConfigWarning" hidden style="border:1px solid #6b572b;padding:12px;border-radius:10px;color:#e8d8a8">Falta configurar <code>supabase-config.js</code> com a API URL e a Publishable key do projeto. Nunca use a Secret key.<br><button id="continueLocal" class="primary">Continuar no modo local por enquanto</button></div>
    <div id="authFields">
      <div class="mode-switch" role="group" aria-label="Tipo de acesso"><button id="modeLogin" type="button" class="primary" aria-pressed="true">Entrar</button><button id="modeSignup" type="button" aria-pressed="false">Criar conta</button></div>
      <p id="authModeHelp" class="auth-hint">Use seu e-mail e sua senha cadastrados.</p>
      <div class="auth-fields-grid">
        <div class="wide" id="signupNameWrap" hidden><label for="authDisplayName">Como podemos chamar você? (opcional)</label><input id="authDisplayName" type="text" maxlength="60" autocomplete="name" placeholder="Seu nome"></div>
        <div class="wide"><label for="authEmail">E-mail</label><input id="authEmail" type="email" autocomplete="email" placeholder="voce@exemplo.com" required></div>
        <div class="wide"><label for="authPassword">Senha <span id="passwordHint">(mínimo 8 caracteres)</span></label><input id="authPassword" type="password" autocomplete="current-password" minlength="8" placeholder="Digite sua senha" required></div>
        <div class="wide" id="signupGenderWrap" hidden><label for="authGender">Gênero (opcional)</label><select id="authGender"><option value="">Prefiro não informar</option><option value="female">Feminino</option><option value="male">Masculino</option><option value="non_binary">Não binário</option><option value="other">Outro</option></select></div>
        <div class="wide" id="signupBirthWrap" hidden><label for="authBirthDate">Data de nascimento (opcional)</label><input id="authBirthDate" type="date" autocomplete="bday"><p class="auth-hint">Essas informações são opcionais. Informe apenas o que se sentir confortável em compartilhar.</p></div>
      </div>
      <div class="auth-submit-row"><button class="primary" id="authSubmit" type="button">Entrar na minha conta</button></div>
      <button class="auth-secondary" id="authReset" type="button">Esqueci minha senha</button>
    </div>
    <div id="recoveryPanel" hidden>
      <h2>Redefinir senha</h2>
      <p>O link do e-mail foi validado. Escolha uma nova senha para sua conta.</p>
      <label for="newPassword">Nova senha (mínimo 8 caracteres)</label>
      <input id="newPassword" type="password" autocomplete="new-password" minlength="8">
      <label for="confirmPassword">Confirme a nova senha</label>
      <input id="confirmPassword" type="password" autocomplete="new-password" minlength="8">
      <div><button class="primary" id="saveNewPassword" type="button">Salvar nova senha</button></div>
      <button id="cancelRecovery" type="button">Voltar ao login</button>
    </div>
    <div class="status" id="authStatus" role="status" aria-live="polite"></div>
  </div>`;
  document.body.insertBefore(gate, document.body.firstChild);
  const $ = id => document.getElementById(id);
  const status = msg => $("authStatus").textContent = msg;
  if (!configReady || !window.supabase) {
    $("authConfigWarning").hidden = false;
    $("authFields").hidden = true;
    status("Configuração pendente. Preencha supabase-config.js para ativar login e nuvem, ou continue usando o armazenamento local.");
    const localButton = $("continueLocal");
    if (localButton) localButton.onclick = () => { document.body.classList.remove("auth-locked"); gate.style.display = "none"; logoutButton.hidden=false; };
    return;
  }

  const client = window.supabase.createClient(cfg.url, cfg.publishableKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  const DATA_KEYS = ["hibrido_dashboard_v1", "hibrido_routine_study_v1", "hibrido_profile_v1"];
  let authMode="login";
  const setMode=mode=>{authMode=mode;$("modeLogin").classList.toggle("primary",mode==="login");$("modeSignup").classList.toggle("primary",mode==="signup");$("modeLogin").setAttribute("aria-pressed",String(mode==="login"));$("modeSignup").setAttribute("aria-pressed",String(mode==="signup"));$("authSubmit").textContent=mode==="login"?"Entrar na minha conta":"Criar minha conta";$("authPassword").autocomplete=mode==="login"?"current-password":"new-password";$("authModeHelp").textContent=mode==="login"?"Use seu e-mail e sua senha cadastrados.":"Preencha os dados básicos abaixo. Os campos pessoais são opcionais."; $("authTitle").textContent=mode==="login"?"Bem-vindo de volta.":"Crie sua conta."; $("authIntro").textContent=mode==="login"?"Entre para continuar acompanhando sua evolução.":"Crie seu acesso para manter seus registros organizados e disponíveis."; $("signupNameWrap").hidden=mode!=="signup";$("signupGenderWrap").hidden=mode!=="signup";$("signupBirthWrap").hidden=mode!=="signup";$("authReset").hidden=mode!=="login";$("authPassword").placeholder=mode==="login"?"Digite sua senha":"Crie uma senha segura";status("");};
  let recoveryMode = false;
  function showRecoveryForm() {
    recoveryMode = true;
    $("authFields").hidden = true;
    $("recoveryPanel").hidden = false;
    status("Defina uma nova senha para concluir a recuperação.");
  }
  $("cancelRecovery").onclick = () => {
    recoveryMode = false;
    $("recoveryPanel").hidden = true;
    $("authFields").hidden = false;
    $("newPassword").value = "";
    $("confirmPassword").value = "";
    status("Você pode entrar com sua conta ou solicitar outro link de recuperação.");
  };
  $("saveNewPassword").onclick = async () => {
    const password = $("newPassword").value;
    const confirmation = $("confirmPassword").value;
    if (password.length < 8) return status("A nova senha precisa ter pelo menos 8 caracteres.");
    if (password !== confirmation) return status("As senhas não coincidem. Confira os dois campos.");
    const button = $("saveNewPassword");
    button.disabled = true;
    try {
      status("Salvando sua nova senha…");
      const { data, error } = await client.auth.updateUser({ password });
      if (error) return status("Não foi possível alterar a senha: " + error.message);
      recoveryMode = false;
      $("recoveryPanel").hidden = true;
      $("newPassword").value = "";
      $("confirmPassword").value = "";
      status("Senha alterada com sucesso. Preparando sua conta…");
      await finishLogin(data.user);
    } catch (error) {
      status("Ocorreu um erro ao salvar a senha: " + (error.message || "tente novamente."));
    } finally { button.disabled = false; }
  };
  $("modeLogin").onclick=()=>setMode("login");$("modeSignup").onclick=()=>setMode("signup");
  let activeUser = null, syncing = false, pendingTimer = null;

  function readLocal() {
    const out = {};
    for (const k of DATA_KEYS) {
      const raw = localStorage.getItem(k);
      if (raw !== null) { try { out[k] = JSON.parse(raw); } catch { out[k] = raw; } }
    }
    return out;
  }
  function hasData(obj) { return obj && Object.keys(obj).length > 0; }
  function writeLocal(obj) {
    syncing = true;
    try {
      for (const k of DATA_KEYS) {
        if (Object.prototype.hasOwnProperty.call(obj || {}, k)) {
          localStorage.setItem(k, typeof obj[k] === "string" ? obj[k] : JSON.stringify(obj[k]));
        }
      }
    } finally { syncing = false; }
    window.dispatchEvent(new Event("routine-data-imported"));
  }
  async function getCloud() {
    const { data, error } = await client.from("user_app_data").select("data,updated_at").eq("user_id", activeUser.id).maybeSingle();
    if (error) throw error;
    return data || null;
  }
  async function putCloud(payload) {
    const { error } = await client.from("user_app_data").upsert({
      user_id: activeUser.id, data: payload, updated_at: new Date().toISOString()
    }, { onConflict: "user_id" });
    if (error) throw error;
  }
  function mergeArray(localList, cloudList) {
    const map = new Map();
    for (const item of [...(Array.isArray(cloudList) ? cloudList : []), ...(Array.isArray(localList) ? localList : [])]) {
      const key = item && item.id != null ? String(item.id) : JSON.stringify(item);
      map.set(key, item);
    }
    return [...map.values()];
  }
  function mergeMap(localMap, cloudMap, preferTrue = false) {
    const out = { ...(cloudMap && typeof cloudMap === "object" ? cloudMap : {}) };
    for (const [key, value] of Object.entries(localMap && typeof localMap === "object" ? localMap : {})) out[key] = preferTrue && (value === true || out[key] === true) ? true : value;
    return out;
  }
  function mergeData(local, cloud) {
    const out = { ...(cloud && typeof cloud === "object" ? cloud : {}), ...(local && typeof local === "object" ? local : {}) };
    const ld = local && local.hibrido_dashboard_v1 || {}, cd = cloud && cloud.hibrido_dashboard_v1 || {};
    const dashboardLocalReset = Date.parse(ld.progressResetAt || 0) || 0, dashboardCloudReset = Date.parse(cd.progressResetAt || 0) || 0;
    const dashboardResetLocalWins = dashboardLocalReset > dashboardCloudReset;
    const dashboardResetCloudWins = dashboardCloudReset > dashboardLocalReset;
    out.hibrido_dashboard_v1 = { ...cd, ...ld,
      deletedLogIds: [...new Set([...(Array.isArray(ld.deletedLogIds)?ld.deletedLogIds:[]), ...(Array.isArray(cd.deletedLogIds)?cd.deletedLogIds:[])].map(String))],
      logs: (dashboardResetLocalWins ? (ld.logs || []) : dashboardResetCloudWins ? (cd.logs || []) : mergeArray(ld.logs, cd.logs)).filter(log => !new Set([...(Array.isArray(ld.deletedLogIds)?ld.deletedLogIds:[]), ...(Array.isArray(cd.deletedLogIds)?cd.deletedLogIds:[])].map(String)).has(String(log && log.id))),
      done: dashboardResetLocalWins ? (ld.done || {}) : dashboardResetCloudWins ? (cd.done || {}) : mergeMap(ld.done, cd.done),
      checks: dashboardResetLocalWins ? (ld.checks || {}) : dashboardResetCloudWins ? (cd.checks || {}) : mergeMap(ld.checks, cd.checks),
      progressResetAt: Math.max(dashboardLocalReset, dashboardCloudReset) ? new Date(Math.max(dashboardLocalReset, dashboardCloudReset)).toISOString() : null,
      scheduleTimes: { ...(cd.scheduleTimes || {}), ...(ld.scheduleTimes || {}) } };
    const lr = local && local.hibrido_routine_study_v1 || {}, cr = cloud && cloud.hibrido_routine_study_v1 || {};
    const routineLocalReset = Date.parse(lr.progressResetAt || 0) || 0, routineCloudReset = Date.parse(cr.progressResetAt || 0) || 0;
    const routineResetLocalWins = routineLocalReset > routineCloudReset;
    const routineResetCloudWins = routineCloudReset > routineLocalReset;
    out.hibrido_routine_study_v1 = { ...cr, ...lr,
      deletedTaskIds: [...new Set([...(Array.isArray(lr.deletedTaskIds)?lr.deletedTaskIds:[]), ...(Array.isArray(cr.deletedTaskIds)?cr.deletedTaskIds:[])].map(String))],
      tasks: mergeArray(lr.tasks, cr.tasks).filter(task => !new Set([...(Array.isArray(lr.deletedTaskIds)?lr.deletedTaskIds:[]), ...(Array.isArray(cr.deletedTaskIds)?cr.deletedTaskIds:[])].map(String)).has(String(task && task.id))),
      studyLogs: routineResetLocalWins ? (lr.studyLogs || []) : routineResetCloudWins ? (cr.studyLogs || []) : mergeArray(lr.studyLogs, cr.studyLogs),
      taskDone: routineResetLocalWins ? (lr.taskDone || {}) : routineResetCloudWins ? (cr.taskDone || {}) : mergeMap(lr.taskDone, cr.taskDone),
      progressResetAt: Math.max(routineLocalReset, routineCloudReset) ? new Date(Math.max(routineLocalReset, routineCloudReset)).toISOString() : null };
    const lp = local && local.hibrido_profile_v1 || {}, cp = cloud && cloud.hibrido_profile_v1 || {};
    out.hibrido_profile_v1 = (Date.parse(lp.updatedAt||0) >= Date.parse(cp.updatedAt||0)) ? { ...cp, ...lp } : { ...lp, ...cp };
    return out;
  }
  async function chooseData() {
    status("Combinando os dados deste dispositivo com a nuvem…");
    const local = readLocal(), row = await getCloud();
    const cloud = row && row.data && typeof row.data === "object" ? row.data : {};
    const merged = mergeData(local, cloud);
    writeLocal(merged);
    await putCloud(merged);
    status("Dados combinados. Sincronização automática ativada.");
    return true;
  }
  async function startSync() {
    if (!activeUser || syncing || !navigator.onLine) return;
    try {
      const local = readLocal(), row = await getCloud();
      const cloud = row && row.data && typeof row.data === "object" ? row.data : {};
      const merged = mergeData(local, cloud);
      writeLocal(merged);
      await putCloud(merged);
      status("Sincronizado com a nuvem.");
    } catch (e) {
      status("Seus dados continuam salvos neste dispositivo. A sincronização será tentada novamente quando houver conexão. " + (e.message || ""));
    }
  }
  function scheduleSync() {
    if (!activeUser || syncing || !navigator.onLine) return;
    clearTimeout(pendingTimer);
    pendingTimer = setTimeout(startSync, 1200);
  }
  // Listen to local writes made by the existing panel scripts.
  const originalSetItem = localStorage.setItem.bind(localStorage);
  localStorage.setItem = function(key, value) {
    originalSetItem(key, value);
    if (DATA_KEYS.includes(key)) scheduleSync();
  };
  window.addEventListener("online", scheduleSync);
  window.addEventListener("storage", event => { if (DATA_KEYS.includes(event.key)) scheduleSync(); });

  async function finishLogin(user) {
    activeUser = user;
    const profileEmail = $("profileEmail");
    if (profileEmail) profileEmail.textContent = user && user.email ? user.email : "Conta conectada";
    status("Conta autenticada. Preparando seus dados…");
    $("authFields").hidden = true;
    try {
      const ready = await chooseData();
      if (ready) {
        logoutButton.hidden=false;
        document.body.classList.remove("auth-locked");
        gate.style.display = "none";
      }
    } catch (e) {
      if (!navigator.onLine || /failed to fetch|network|fetch/i.test(e.message || "")) {
        logoutButton.hidden = false;
        document.body.classList.remove("auth-locked");
        gate.style.display = "none";
        status("Modo offline: seus registros continuam neste dispositivo. A sincronização será retomada quando a internet voltar.");
      } else {
        status("Não foi possível sincronizar agora. Seus dados locais foram preservados. " + (e.message || ""));
        $("authFields").hidden = false;
      }
    }
  }
  $("authSubmit").onclick=async()=>{const email=$("authEmail").value.trim(),password=$("authPassword").value;if(!email||!password)return status("Informe e-mail e senha.");if(authMode==="signup"&&password.length<8)return status("A senha precisa ter pelo menos 8 caracteres.");const b=$("authSubmit");b.disabled=true;try{if(authMode==="login"){status("Entrando…");const {data,error}=await client.auth.signInWithPassword({email,password});if(error)return status(error.message);await finishLogin(data.user);}else{status("Criando conta…");const birthDate=$("authBirthDate").value;const metadata={display_name:$("authDisplayName").value.trim(),gender:$("authGender").value||null};if(birthDate){const parsed=new Date(birthDate+"T00:00:00");const today=new Date();if(Number.isNaN(parsed.getTime())||parsed>today)return status("Confira a data de nascimento informada.");metadata.birth_date=birthDate;}const {data,error}=await client.auth.signUp({email,password,options:{data:metadata}});if(error)return status(error.message);if(data.session&&data.user)await finishLogin(data.user);else status("Cadastro recebido. Se você informou dados de perfil, eles foram associados à sua conta. Abra o e-mail de confirmação enviado pelo Supabase; depois, volte e entre com a mesma senha.");}}finally{b.disabled=false;}};
  $("authReset").onclick = async () => {
    const email = $("authEmail").value.trim();
    if (!email) return status("Digite seu e-mail no campo acima para receber as instruções de recuperação.");
    const button = $("authReset");
    button.disabled = true;
    try {
      status("Solicitando o e-mail de recuperação…");
      const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: location.href.split("#")[0] });
      if (error) return status("Não foi possível solicitar a recuperação: " + error.message);
      status("Solicitação recebida. Se esse e-mail estiver cadastrado, você receberá uma mensagem com um link para criar uma nova senha. Confira a caixa de entrada e o spam; depois, abra o link neste mesmo navegador.");
    } catch (error) {
      status("Falha ao solicitar a recuperação. Verifique sua conexão e tente novamente. " + (error.message || ""));
    } finally { button.disabled = false; }
  };
  const logoutButton=document.createElement("button");logoutButton.type="button";logoutButton.className="profile-menu-item danger";logoutButton.textContent="Sair da conta";logoutButton.hidden=true;document.querySelector("#profileMenuItems")?.appendChild(logoutButton);
  logoutButton.onclick=async()=>{if(!confirm("Deseja sair desta conta neste dispositivo? Os dados locais serão mantidos."))return;const {error}=await client.auth.signOut();if(error)return status("Não foi possível sair: "+error.message);activeUser=null;const profileEmail=$("profileEmail");if(profileEmail)profileEmail.textContent="Conta do aplicativo";document.body.classList.add("auth-locked");gate.style.display="grid";$("authFields").hidden=false;logoutButton.hidden=true;setMode("login");status("Você saiu da conta. Os dados locais foram mantidos.");};
  client.auth.onAuthStateChange((event,session)=>{
    logoutButton.hidden=!session;
    if (event === "PASSWORD_RECOVERY") {
      showRecoveryForm();
      return;
    }
  });
  const recoveryRedirect = /type=recovery|[?&]code=/.test(location.hash + location.search);
  if (recoveryRedirect) showRecoveryForm();
  client.auth.getSession().then(({ data, error }) => {
    if (error) return status("Não foi possível verificar sua sessão: " + error.message);
    if (data.session && !recoveryMode) finishLogin(data.session.user);
    else if (!data.session && !recoveryMode) status("Entre ou crie uma conta para continuar.");
  });
})();
