import React, { useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const ACCESS_TOKEN_KEY = "trackpoint.access";
const REFRESH_TOKEN_KEY = "trackpoint.refresh";
let refreshRequest = null;

function clearTokens() {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
}

async function refreshAccessToken() {
  const refresh = sessionStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refresh) return false;
  if (!refreshRequest) {
    refreshRequest = fetch("/api/auth/token/refresh/", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ refresh }),
    })
      .then(async (response) => {
        if (!response.ok) return false;
        const tokens = await response.json();
        sessionStorage.setItem(ACCESS_TOKEN_KEY, tokens.access);
        if (tokens.refresh) sessionStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh);
        return true;
      })
      .catch(() => false)
      .finally(() => { refreshRequest = null; });
  }
  return refreshRequest;
}

const api = async (path, options = {}, canRefresh = true) => {
  const headers = new Headers(options.headers || {});
  headers.set("Accept", "application/json");
  if (options.body && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  const access = sessionStorage.getItem(ACCESS_TOKEN_KEY);
  if (access) {
    headers.set("Authorization", `Bearer ${access}`);
  }
  const response = await fetch(`/api${path}`, {
    ...options,
    headers,
  });
  if (response.status === 401 && !path.startsWith("/auth/token/")) {
    if (canRefresh && await refreshAccessToken()) {
      return api(path, options, false);
    }
    clearTokens();
  }
  const payload = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    const formatError = (value) => {
      if (typeof value === "string") return value;
      if (Array.isArray(value)) return value.map(formatError).join("; ");
      if (value && typeof value === "object") {
        return Object.entries(value)
          .map(([field, messages]) => `${field}: ${formatError(messages)}`)
          .join("; ");
      }
      return "Request failed.";
    };
    throw new Error(formatError(payload?.detail || payload));
  }
  return payload;
};

const viewPermissions = {
  overview: "dashboard.view",
  assets: "assets.view",
  readers: "readers.view",
  alerts: "alerts.view",
  reports: "reports.view",
  users: "users.manage",
  roles: "roles.manage",
  audit: "audit.view",
};

function viewFromHash() {
  const requested = window.location.hash.replace(/^#\/?/, "");
  return requested || "overview";
}

function AccessDenied() {
  return <section className="panel access-denied" role="alert"><p className="eyebrow">ACCESS CONTROL</p><h1>Access denied</h1><p className="muted">Your account does not have permission to view this page.</p></section>;
}

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("/me/")
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <main className="centered">Loading your workspace…</main>;
  if (!user) return <Login onLogin={setUser} />;
  if (user.must_reset_password) return <PasswordReset onComplete={setUser} />;
  return <Workspace user={user} onLogout={() => setUser(null)} />;
}

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const tokens = await api("/auth/token/", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });
      sessionStorage.setItem(ACCESS_TOKEN_KEY, tokens.access);
      sessionStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh);
      const currentUser = await api("/me/");
      onLogin(currentUser);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-shell">
      <form className="login-card" onSubmit={submit}>
        <div className="brand-mark">FT</div>
        <p className="eyebrow">FACTORY OPERATIONS</p>
        <h1>Welcome back</h1>
        <p className="muted">Sign in to view your zone and track assets.</p>
        {error && <div className="notice error" role="alert">{error}</div>}
        <label>
          Username
          <input autoComplete="username" required value={username} onChange={(event) => setUsername(event.target.value)} />
        </label>
        <label>
          Password
          <input autoComplete="current-password" required type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </label>
        <button className="primary full-width" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </main>
  );
}

function PasswordReset({ onComplete }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const user = await api("/me/password/", {
        method: "POST",
        body: JSON.stringify({ current_password: currentPassword, new_password: newPassword }),
      });
      onComplete(user);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-shell">
      <form className="login-card" onSubmit={submit}>
        <p className="eyebrow">ACCOUNT SECURITY</p>
        <h1>Reset your password</h1>
        <p className="muted">An administrator has required a password change before you continue.</p>
        {error && <div className="notice error" role="alert">{error}</div>}
        <label>Current password<input autoComplete="current-password" type="password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} /></label>
        <label>New password<input required autoComplete="new-password" type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} /></label>
        <button className="primary full-width" disabled={busy}>{busy ? "Updating…" : "Update password"}</button>
      </form>
    </main>
  );
}

function Workspace({ user, onLogout }) {
  const [view, setView] = useState(viewFromHash);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [snapshot, setSnapshot] = useState({ zones: [], readers: [], alerts: [], reports: [] });
  const [connection, setConnection] = useState("connecting");
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const hasPermission = useCallback(
    (permission) => (user.permissions || []).includes(permission),
    [user.permissions],
  );
  const canManageAccess = hasPermission("users.manage");
  const canManageRoles = hasPermission("roles.manage");
  const canEdit = hasPermission("assets.edit");
  const canCreate = hasPermission("assets.create");
  const canCheckIn = hasPermission("assets.check_in");
  const canCheckOut = hasPermission("assets.check_out");
  const canAcknowledgeAlerts = hasPermission("alerts.acknowledge");
  const availableZones = Array.from(
    new Map([...(user.zones || []), ...snapshot.zones].map((zone) => [zone.id, zone])).values(),
  );

  useEffect(() => {
    const updateView = () => setView(viewFromHash());
    window.addEventListener("popstate", updateView);
    window.addEventListener("hashchange", updateView);
    return () => {
      window.removeEventListener("popstate", updateView);
      window.removeEventListener("hashchange", updateView);
    };
  }, []);

  function navigateTo(nextView) {
    setView(nextView);
    if (window.location.hash !== `#/${nextView}`) {
      window.history.pushState(null, "", `#/${nextView}`);
    }
  }

  const refresh = useCallback(async () => {
    try {
      const [zones, readers, alerts, reports] = await Promise.all([
        hasPermission("zones.view") ? api("/zones/summary/") : [],
        hasPermission("readers.view") ? api("/readers/") : [],
        hasPermission("alerts.view") ? api("/alerts/") : [],
        hasPermission("reports.view") ? api("/reports/") : [],
      ]);
      setSnapshot({
        zones: zones.results || zones,
        readers: readers.results || readers,
        alerts: alerts.results || alerts,
        reports: reports.results || reports,
      });
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    }
  }, [hasPermission]);

  useEffect(() => {
    refresh();
  }, [refresh, refreshKey]);

  useEffect(() => {
    if (!user || !hasPermission("dashboard.view")) {
      setConnection("offline");
      return undefined;
    }
    let socket;
    let retryTimer;
    let stopped = false;
    const connect = () => {
      if (stopped) return;
      const scheme = window.location.protocol === "https:" ? "wss:" : "ws:";
      const access = sessionStorage.getItem(ACCESS_TOKEN_KEY);
      socket = new WebSocket(
        `${scheme}//${window.location.host}/ws/dashboard/`,
        access ? ["jwt", access] : undefined,
      );
      socket.onopen = () => setConnection("live");
      socket.onmessage = () => refresh();
      socket.onerror = () => socket.close();
      socket.onclose = async (event) => {
        if (event.code === 4403) {
          setConnection("offline");
          return;
        }
        setConnection("reconnecting");
        if (event.code === 4401) {
          try {
            await api("/me/");
          } catch {
            if (!stopped) onLogout();
            return;
          }
        }
        if (!stopped) retryTimer = window.setTimeout(connect, 2000);
      };
    };
    connect();
    return () => {
      stopped = true;
      window.clearTimeout(retryTimer);
      socket?.close();
    };
  }, [hasPermission, onLogout, refresh, user]);

  async function logout() {
    clearTokens();
    onLogout();
  }

  function changed() {
    setRefreshKey((key) => key + 1);
    setSelectedAsset(null);
  }

  async function acknowledgeAlert(asset) {
    setError("");
    try {
      await api(`/assets/${asset.id}/acknowledge-alert/`, { method: "POST" });
      changed();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function canAcknowledgeAsset(asset) {
    return canAcknowledgeAlerts
      && asset.last_zone
      && availableZones.some((zone) => zone.id === asset.last_zone.id);
  }

  const requiredPermission = viewPermissions[view];
  const canViewCurrentPage = requiredPermission && hasPermission(requiredPermission);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/dashboard/" onClick={(event) => { event.preventDefault(); setView("overview"); }}>
          <span className="brand-mark small">FT</span>
          <span>Factory tracker</span>
        </a>
        <div className="sidebar-label">WORKSPACE</div>
        <nav aria-label="Main navigation">
          {hasPermission("dashboard.view") && <NavButton active={view === "overview"} onClick={() => { setSelectedAsset(null); navigateTo("overview"); }}>Overview</NavButton>}
          {hasPermission("assets.view") && <NavButton active={view === "assets"} onClick={() => { setSelectedAsset(null); navigateTo("assets"); }}>Assets</NavButton>}
          {hasPermission("readers.view") && <NavButton active={view === "readers"} onClick={() => { setSelectedAsset(null); navigateTo("readers"); }}>Readers</NavButton>}
          {hasPermission("alerts.view") && <NavButton active={view === "alerts"} onClick={() => { setSelectedAsset(null); navigateTo("alerts"); }}>Alerts <span className="nav-count">{snapshot.alerts.length}</span></NavButton>}
          {hasPermission("reports.view") && <NavButton active={view === "reports"} onClick={() => { setSelectedAsset(null); navigateTo("reports"); }}>Reports</NavButton>}
          {canManageAccess && <NavButton active={view === "users"} onClick={() => { setSelectedAsset(null); navigateTo("users"); }}>Users</NavButton>}
          {canManageRoles && <NavButton active={view === "roles"} onClick={() => { setSelectedAsset(null); navigateTo("roles"); }}>Roles</NavButton>}
          {hasPermission("audit.view") && <NavButton active={view === "audit"} onClick={() => { setSelectedAsset(null); navigateTo("audit"); }}>Audit log</NavButton>}
        </nav>
        <div className="sidebar-footer">
          <span className={`connection-dot ${connection}`} />
          <span>{connection === "live" ? "Live updates" : "Reconnecting…"}</span>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark small">FT</span> Factory tracker</div>
          <div className="user-menu">
            <span className="avatar">{user.username.slice(0, 1).toUpperCase()}</span>
            <span className="user-label"><strong>{user.username}</strong><small>{user.role.toLowerCase()}</small></span>
            <button className="quiet-button" onClick={logout}>Sign out</button>
          </div>
        </header>
        <main className="content">
          {error && <div className="notice error" role="alert">{error}</div>}
          {!canViewCurrentPage && <AccessDenied />}
          {canViewCurrentPage && view === "overview" && <Overview snapshot={snapshot} canViewAssets={hasPermission("assets.view")} canViewReaders={hasPermission("readers.view")} canViewAlerts={hasPermission("alerts.view")} onOpenAssets={() => navigateTo("assets")} onSelectAsset={(asset) => { navigateTo("assets"); setSelectedAsset(asset); }} canAcknowledge={canAcknowledgeAsset} onAcknowledge={acknowledgeAlert} />}
          {canViewCurrentPage && view === "assets" && selectedAsset
            ? <AssetDetail asset={selectedAsset} zones={availableZones} canCheckIn={canCheckIn} canCheckOut={canCheckOut} canAcknowledge={canAcknowledgeAsset} onBack={() => setSelectedAsset(null)} onChanged={changed} />
            : canViewCurrentPage && view === "assets" && <AssetList user={user} canCreate={canCreate} canEdit={canEdit} canDeactivate={hasPermission("assets.deactivate")} canImport={hasPermission("assets.import")} canViewInactive={hasPermission("assets.view_inactive")} zones={availableZones} onSelect={setSelectedAsset} onChanged={changed} />}
          {canViewCurrentPage && view === "readers" && <ReaderPage readers={snapshot.readers} />}
          {canViewCurrentPage && view === "alerts" && <AlertsPage alerts={snapshot.alerts} canAcknowledge={canAcknowledgeAsset} onAcknowledge={acknowledgeAlert} onSelect={(asset) => { navigateTo("assets"); setSelectedAsset(asset); }} />}
          {canViewCurrentPage && view === "reports" && <ReportsPage reports={snapshot.reports} canDownload={hasPermission("reports.download")} canGenerateReports={hasPermission("reports.generate")} onChanged={changed} />}
          {canViewCurrentPage && view === "users" && <UsersPage user={user} zones={availableZones} onChanged={changed} />}
          {canViewCurrentPage && view === "roles" && <RolesPage permissions={user.permission_options || []} onChanged={changed} />}
          {canViewCurrentPage && view === "audit" && <AuditLogPage />}
        </main>
      </div>
    </div>
  );
}

function NavButton({ active, onClick, children }) {
  return <button className={`nav-button${active ? " active" : ""}`} onClick={onClick}>{children}</button>;
}

function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="page-heading">
      <div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="muted">{description}</p></div>
      {action}
    </div>
  );
}

function Overview({ snapshot, canViewAssets, canViewReaders, canViewAlerts, onOpenAssets, onSelectAsset, canAcknowledge, onAcknowledge }) {
  const activeCount = snapshot.zones.reduce((total, zone) => total + zone.asset_count, 0);
  const offlineCount = snapshot.readers.filter((reader) => reader.status !== "online").length;
  return (
    <>
      <PageHeading eyebrow="FACTORY OVERVIEW" title="Zone board" description="A live view of assets, readers, and alerts across your assigned zones." />
      {canViewAssets && <div className="stat-grid">
        <StatCard label="Active assets" value={activeCount} detail="Across visible zones" />
        {canViewReaders && <StatCard label="Readers online" value={`${snapshot.readers.length - offlineCount}/${snapshot.readers.length}`} detail="Heartbeat status" />}
        {canViewAlerts && <StatCard label="Needs attention" value={snapshot.alerts.length} detail="Assets past the unseen window" warn={snapshot.alerts.length > 0} />}
      </div>}
      {canViewAssets && <section className="section-block">
        <div className="section-heading"><div><h2>Zones</h2><p className="muted">Select an asset to see its movement history.</p></div><button className="text-button" onClick={onOpenAssets}>All assets →</button></div>
        <div className="zone-grid">
          {snapshot.zones.map((zone) => (
            <article className="zone-card" key={zone.id}>
              <div className="zone-card-heading"><div><span className="zone-code">{zone.code}</span><h3>{zone.name}</h3></div><span className="zone-total">{zone.asset_count}</span></div>
              <p className="muted small-text">{zone.readers_online}/{zone.reader_count} readers online</p>
              <div className="zone-assets">
                {zone.assets.length
                  ? zone.assets.map((asset) => canViewAssets ? <button key={asset.id} className="asset-chip" onClick={() => onSelectAsset(asset)}>{asset.name}<span>{asset.tag_id}</span></button> : <span key={asset.id} className="asset-chip">{asset.name}<span>{asset.tag_id}</span></span>)
                  : <span className="muted small-text">No active assets in this zone.</span>}
                {zone.asset_count > zone.assets.length && <span className="muted small-text">+{zone.asset_count - zone.assets.length} more</span>}
              </div>
            </article>
          ))}
          {!snapshot.zones.length && <div className="empty-state">No zones are assigned to your account.</div>}
        </div>
      </section>}
      <div className="overview-lower">
        {canViewReaders && <section className="panel"><div className="section-heading"><div><h2>Reader status</h2><p className="muted">Current heartbeat state</p></div></div><ReaderTable readers={snapshot.readers.slice(0, 5)} /></section>}
        {canViewAlerts && <section className="panel"><div className="section-heading"><div><h2>Unseen alerts</h2><p className="muted">Assets requiring a check</p></div></div><AlertList alerts={snapshot.alerts.slice(0, 5)} canViewAssets={canViewAssets} canAcknowledge={canAcknowledge} onAcknowledge={onAcknowledge} onSelect={onSelectAsset} /></section>}
      </div>
    </>
  );
}

function StatCard({ label, value, detail, warn }) {
  return <article className={`stat-card${warn ? " warning" : ""}`}><span>{label}</span><strong>{value}</strong><small>{detail}</small></article>;
}

function ReaderPage({ readers }) {
  return <><PageHeading eyebrow="EQUIPMENT" title="Readers" description="Reader connectivity and last reported heartbeat." /><section className="panel"><ReaderTable readers={readers} /></section></>;
}

function ReaderTable({ readers }) {
  if (!readers.length) return <div className="empty-state">No readers found in your zone scope.</div>;
  return (
    <div className="table-scroll"><table><thead><tr><th>Reader</th><th>Zone</th><th>Status</th><th>Last heartbeat</th></tr></thead>
      <tbody>{readers.map((reader) => <tr key={reader.id}><td data-label="Reader"><strong>{reader.name || reader.reader_id}</strong><small>{reader.reader_id}</small></td><td data-label="Zone">{reader.zone.code}</td><td data-label="Status"><StatusPill status={reader.status} /></td><td data-label="Last heartbeat">{reader.last_heartbeat ? formatDate(reader.last_heartbeat) : "Never"}</td></tr>)}</tbody>
    </table></div>
  );
}

function StatusPill({ status }) {
  return <span className={`status-pill ${status === "online" ? "online" : "offline"}`}><i />{status}</span>;
}

function AlertsPage({ alerts, canViewAssets, canAcknowledge, onAcknowledge, onSelect }) {
  return <><PageHeading eyebrow="ATTENTION" title="Unseen assets" description="Active assets that have not been scanned within the configured threshold." /><section className="panel"><AlertList alerts={alerts} canViewAssets={canViewAssets} canAcknowledge={canAcknowledge} onAcknowledge={onAcknowledge} onSelect={onSelect} /></section></>;
}

function AlertList({ alerts, canViewAssets, canAcknowledge, onAcknowledge, onSelect }) {
  if (!alerts.length) return <div className="empty-state">All active assets are within the unseen window.</div>;
  return <div className="alert-list">{alerts.map((asset) => (
    <div className="alert-item" key={asset.id}>
      {canViewAssets
        ? <button className="alert-row" onClick={() => onSelect(asset)}><span className="alert-icon">!</span><span className="alert-description"><strong>{asset.name}</strong><small>{asset.tag_id} · {asset.last_zone?.name || "No zone"} · Last seen {asset.last_seen_at ? formatDate(asset.last_seen_at) : "never"}</small></span><span className="alert-arrow">→</span></button>
        : <div className="alert-row"><span className="alert-icon">!</span><span className="alert-description"><strong>{asset.name}</strong><small>{asset.tag_id} · {asset.last_zone?.name || "No zone"}</small></span></div>}
      {canAcknowledge(asset) && <button className="text-button alert-ack" onClick={() => onAcknowledge(asset)}>Acknowledge</button>}
    </div>
  ))}</div>;
}

function AssetList({ user, canCreate, canEdit, canDeactivate, canImport, canViewInactive, zones, onSelect, onChanged }) {
  const [assets, setAssets] = useState([]);
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [zone, setZone] = useState("");
  const [category, setCategory] = useState("");
  const [includeInactive, setIncludeInactive] = useState(false);
  const [page, setPage] = useState(1);
  const [editor, setEditor] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => { setQuery(search.trim()); setPage(1); }, 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  const loadAssets = useCallback(async () => {
    const params = new URLSearchParams({ page: String(page) });
    if (query) params.set("search", query);
    if (zone) params.set("zone", zone);
    if (category) params.set("category", category);
    if (canViewInactive && includeInactive) params.set("include_inactive", "true");
    try {
      const result = await api(`/assets/?${params}`);
      setAssets(result.results);
      setCount(result.count);
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    }
  }, [page, query, zone, category, canViewInactive, includeInactive]);

  useEffect(() => { loadAssets(); }, [loadAssets]);

  async function deactivate(asset) {
    if (!window.confirm(`Deactivate ${asset.name}? It will no longer appear in active tracking.`)) return;
    setError("");
    setNotice("");
    try {
      await api(`/assets/${asset.id}/deactivate/`, { method: "POST" });
      setNotice(`${asset.name} was deactivated.`);
      await loadAssets();
      onChanged();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function uploadCsv(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const result = await api("/assets/import/", { method: "POST", body: form });
      setNotice(`Imported ${result.created} assets.`);
      onChanged();
      await loadAssets();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeading eyebrow="INVENTORY" title="Assets" description="Search and filter tracked assets, then open an item to view its movement timeline."
        action={(canCreate || canImport) && <div className="heading-actions">{canImport && <label className="button secondary upload-button">{busy ? "Importing…" : "Import CSV"}<input type="file" accept=".csv,text/csv" onChange={uploadCsv} disabled={busy} /></label>}{canCreate && <button className="primary" onClick={() => setEditor({})}>Add asset</button>}</div>} />
      {error && <div className="notice error" role="alert">{error}</div>}
      {notice && <div className="notice success" role="status">{notice}</div>}
      <section className="panel">
        <div className="filters">
          <label className="search-field"><span className="sr-only">Search assets</span><input placeholder="Search name, tag, or assignee…" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
          <select aria-label="Filter by zone" value={zone} onChange={(event) => { setZone(event.target.value); setPage(1); }}><option value="">All zones</option>{zones.map((item) => <option key={item.id} value={item.code}>{item.name}</option>)}</select>
          <select aria-label="Filter by category" value={category} onChange={(event) => { setCategory(event.target.value); setPage(1); }}><option value="">All categories</option>{["RAW", "WIP", "FG", "TOOL"].map((item) => <option key={item} value={item}>{item}</option>)}</select>
          {canViewInactive && <label className="checkbox-filter"><input type="checkbox" checked={includeInactive} onChange={(event) => setIncludeInactive(event.target.checked)} /> Include inactive</label>}
        </div>
        <AssetTable assets={assets} canEdit={canEdit} canDeactivate={canDeactivate} onSelect={onSelect} onEdit={setEditor} onDeactivate={deactivate} />
        <div className="pagination"><span>{count} result{count === 1 ? "" : "s"}</span><div><button className="secondary" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</button><span>Page {page} of {Math.max(1, Math.ceil(count / 20))}</span><button className="secondary" disabled={page * 20 >= count} onClick={() => setPage((value) => value + 1)}>Next</button></div></div>
      </section>
      {editor && <AssetEditor asset={editor.id ? editor : null} zones={zones} requireZone={!user.permissions?.includes("plants.manage")} onClose={() => setEditor(null)} onSaved={() => { setEditor(null); onChanged(); loadAssets(); }} />}
    </>
  );
}

function AssetTable({ assets, canEdit, canDeactivate, onSelect, onEdit, onDeactivate }) {
  if (!assets.length) return <div className="empty-state">No assets match your filters.</div>;
  return (
    <div className="table-scroll"><table className="asset-table"><thead><tr><th>Asset</th><th>Tag</th><th>Category</th><th>Zone</th><th>Assigned to</th><th>Status</th>{(canEdit || canDeactivate) && <th>Actions</th>}</tr></thead>
      <tbody>{assets.map((asset) => <tr key={asset.id}><td data-label="Asset"><button className="table-link" onClick={() => onSelect(asset)}>{asset.name}</button></td><td data-label="Tag">{asset.tag_id}</td><td data-label="Category">{asset.category_label}</td><td data-label="Zone">{asset.last_zone?.name || "—"}</td><td data-label="Assigned to">{asset.assigned_to || "—"}</td><td data-label="Status">{asset.is_checked_out ? <span className="status-pill inactive"><i />Checked out</span> : asset.is_active ? (asset.unseen_alert ? <span className="status-pill offline"><i />Unseen</span> : <span className="status-pill online"><i />Active</span>) : <span className="status-pill inactive"><i />Inactive</span>}</td>{(canEdit || canDeactivate) && <td data-label="Actions"><div className="table-actions">{canEdit && <button className="text-button" onClick={() => onEdit(asset)}>Edit</button>}{canDeactivate && asset.is_active && <button className="text-button danger-text" onClick={() => onDeactivate(asset)}>Deactivate</button>}</div></td>}</tr>)}</tbody>
    </table></div>
  );
}

function AssetEditor({ asset, zones, requireZone, onClose, onSaved }) {
  const [form, setForm] = useState({
    name: asset?.name || "",
    tag_id: asset?.tag_id || "",
    category: asset?.category || "RAW",
    assigned_to: asset?.assigned_to || "",
    last_zone_id: asset?.last_zone?.id || "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  function change(event) { setForm((values) => ({ ...values, [event.target.name]: event.target.value })); }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const data = { ...form };
    if (asset?.is_checked_out) {
      delete data.last_zone_id;
    } else {
      data.last_zone_id = form.last_zone_id || null;
    }
    try {
      await api(asset ? `/assets/${asset.id}/` : "/assets/", {
        method: asset ? "PATCH" : "POST",
        body: JSON.stringify(data),
      });
      onSaved();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="asset-form-title">
        <div className="section-heading"><div><p className="eyebrow">INVENTORY</p><h2 id="asset-form-title">{asset ? "Edit asset" : "Add asset"}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close">×</button></div>
        {error && <div className="notice error">{error}</div>}
        <form className="form-grid" onSubmit={submit}>
          <label>Asset name<input required maxLength="120" name="name" value={form.name} onChange={change} /></label>
          <label>Tag ID<input required maxLength="64" name="tag_id" value={form.tag_id} onChange={change} /></label>
          <label>Category<select name="category" value={form.category} onChange={change}><option value="RAW">Raw material</option><option value="WIP">Work in progress</option><option value="FG">Finished goods</option><option value="TOOL">Tool</option></select></label>
          <label>Assigned to<input maxLength="120" name="assigned_to" value={form.assigned_to} onChange={change} /></label>
          {asset?.is_checked_out
            ? <p className="muted">This asset is checked out. Use Check in to select its zone.</p>
            : <label>Last known zone<select required={requireZone} name="last_zone_id" value={form.last_zone_id} onChange={change}><option value="" disabled={requireZone}>{requireZone ? "Select an assigned zone" : "No zone"}</option>{zones.map((zone) => <option key={zone.id} value={zone.id}>{zone.name}</option>)}</select></label>}
          <div className="form-actions"><button type="button" className="secondary" onClick={onClose}>Cancel</button><button className="primary" disabled={busy}>{busy ? "Saving…" : "Save asset"}</button></div>
        </form>
      </section>
    </div>
  );
}

function AssetDetail({ asset, zones, canCheckIn, canCheckOut, canAcknowledge, onBack, onChanged }) {
  const [detail, setDetail] = useState(asset);
  const [movements, setMovements] = useState([]);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionBusy, setActionBusy] = useState(false);
  const [checkInZone, setCheckInZone] = useState(asset.last_zone?.id || "");
  useEffect(() => {
    Promise.all([api(`/assets/${asset.id}/`), api(`/assets/${asset.id}/movements/`)])
      .then(([assetResult, movementResult]) => {
        setDetail(assetResult);
        setMovements(movementResult.results || movementResult);
      })
      .catch((requestError) => setError(requestError.message));
  }, [asset.id]);
  const canActOnAsset = !detail.last_zone || zones.some((zone) => zone.id === detail.last_zone.id);
  const isLastZoneInScope = detail.last_zone && zones.some((zone) => zone.id === detail.last_zone.id);

  async function performAction(path, body) {
    setActionBusy(true);
    setActionError("");
    try {
      await api(`/assets/${detail.id}/${path}/`, {
        method: "POST",
        ...(body ? { body: JSON.stringify(body) } : {}),
      });
      onChanged();
    } catch (requestError) {
      setActionError(requestError.message);
    } finally {
      setActionBusy(false);
    }
  }

  return (
    <>
      <button className="back-link" onClick={onBack}>← Back to assets</button>
      <PageHeading eyebrow={detail.tag_id} title={detail.name} description={`${detail.category_label || detail.category} · ${detail.assigned_to || "Unassigned"} · ${detail.last_zone?.name || "No zone"}`} />
      <div className="detail-grid">
        <section className="panel detail-summary"><p className="eyebrow">CURRENT STATUS</p><h2>{detail.is_checked_out ? "Checked out" : detail.is_active === false ? "Inactive" : detail.unseen_alert ? "Unseen alert" : "Active"}</h2><p className="muted">Last seen: {detail.last_seen_at ? formatDate(detail.last_seen_at) : "Never"}</p><p className="muted">Tag: {detail.tag_id}</p>
          {(canCheckIn || canCheckOut || canAcknowledge(detail)) && canActOnAsset && <div className="asset-operations">
            {canCheckIn && zones.length > 0 && <div className="check-in-controls"><label>Check in to<select value={checkInZone} onChange={(event) => setCheckInZone(event.target.value)}><option value="">Select a zone</option>{zones.map((zone) => <option key={zone.id} value={zone.id}>{zone.name}</option>)}</select></label><button className="secondary" disabled={!checkInZone || actionBusy} onClick={() => performAction("check-in", { zone_id: Number(checkInZone) })}>Check in</button></div>}
            {canCheckOut && isLastZoneInScope && !detail.is_checked_out && <button className="secondary" disabled={actionBusy} onClick={() => performAction("check-out")}>Check out</button>}
            {detail.unseen_alert && canAcknowledge(detail) && <button className="secondary" disabled={actionBusy} onClick={() => performAction("acknowledge-alert")}>Acknowledge alert</button>}
          </div>}
          {actionError && <div className="notice error" role="alert">{actionError}</div>}
        </section>
        <section className="panel"><div className="section-heading"><div><p className="eyebrow">HISTORY</p><h2>Movement timeline</h2></div></div>
          {error && <div className="notice error">{error}</div>}
          {!error && !movements.length && <div className="empty-state">No movement history recorded for this asset.</div>}
          <ol className="timeline">{movements.map((movement) => <li key={movement.id}><span className="timeline-dot" /><div><strong>{movement.from_zone.name} <span className="muted">→</span> {movement.to_zone.name}</strong><small>{formatDate(movement.moved_at)}</small></div></li>)}</ol>
        </section>
      </div>
    </>
  );
}

function UsersPage({ user, zones, onChanged }) {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [editor, setEditor] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const [userResult, roleResult] = await Promise.all([api("/users/"), api("/roles/")]);
      setUsers(userResult.results || userResult);
      setRoles(roleResult.results || roleResult);
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  useEffect(() => { load(); }, []);

  function editUser(item = null) {
    setEditor(item
      ? {
          id: item.id,
          username: item.username,
          password: "",
          role: item.role,
          custom_role: item.custom_role || "",
          zones: (item.zones || []).map(String),
        }
      : { username: "", password: "", role: "VIEWER", custom_role: "", zones: [] });
  }

  function updateField(event) {
    const { name, value } = event.target;
    setEditor((current) => ({ ...current, [name]: value }));
  }

  async function saveUser(event) {
    event.preventDefault();
    if (!editor) return;
    setBusy(true);
    setError("");
    setNotice("");
    const payload = {
      username: editor.username,
      role: editor.role,
      zones: editor.zones.map(Number),
      custom_role: editor.role === "CUSTOM" ? Number(editor.custom_role) : null,
    };
    if (editor.password) payload.password = editor.password;
    try {
      await api(editor.id ? `/users/${editor.id}/` : "/users/", {
        method: editor.id ? "PATCH" : "POST",
        body: JSON.stringify(payload),
      });
      setEditor(null);
      setNotice(editor.id ? "User updated." : "User created.");
      await load();
      onChanged();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteUser(item) {
    if (item.id === user.id) {
      setError("You cannot delete the account you are currently using.");
      return;
    }
    if (!window.confirm(`Delete user ${item.username}?`)) return;
    setError("");
    setNotice("");
    try {
      await api(`/users/${item.id}/`, { method: "DELETE" });
      setNotice(`${item.username} was deleted.`);
      await load();
      onChanged();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function updateAccount(item, action) {
    setError("");
    setNotice("");
    try {
      if (action === "active") {
        await api(`/users/${item.id}/`, {
          method: "PATCH",
          body: JSON.stringify({ is_active: !item.is_active }),
        });
        setNotice(item.is_active ? `${item.username} was deactivated.` : `${item.username} was activated.`);
      } else {
        await api(`/users/${item.id}/${action}/`, { method: "POST" });
        setNotice(action === "unlock" ? `${item.username} was unlocked.` : `${item.username} must reset their password.`);
      }
      await load();
      onChanged();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <>
      <PageHeading eyebrow="ACCESS CONTROL" title="Users" description="Manage accounts and assign roles within your plant."
        action={<button className="primary" onClick={() => editUser()}>Add user</button>} />
      {error && <div className="notice error" role="alert">{error}</div>}
      {notice && <div className="notice success" role="status">{notice}</div>}
      <section className="panel">
        <div className="table-scroll"><table><thead><tr><th>User</th><th>Role</th><th>Assigned zones</th><th>Account</th><th>Actions</th></tr></thead>
          <tbody>{users.map((item) => {
            const assignedZones = (item.zones || []).map((zoneId) => zones.find((zone) => zone.id === zoneId)?.name).filter(Boolean);
            return <tr key={item.id}>
              <td data-label="User"><strong>{item.username}</strong></td>
              <td data-label="Role">{item.role === "CUSTOM" ? roles.find((role) => role.id === item.custom_role)?.name || "Custom role" : item.role.replaceAll("_", " ")}</td>
              <td data-label="Assigned zones">{assignedZones.join(", ") || "None"}</td>
              <td data-label="Account">{!item.is_active ? "Inactive" : item.is_locked ? "Locked" : item.must_reset_password ? "Password reset required" : "Active"}</td>
              <td data-label="Actions"><div className="table-actions"><button className="text-button" onClick={() => editUser(item)}>Edit</button>{item.is_locked && <button className="text-button" onClick={() => updateAccount(item, "unlock")}>Unlock</button>}<button className="text-button" onClick={() => updateAccount(item, "force-password-reset")}>Force password reset</button><button className="text-button" onClick={() => updateAccount(item, "active")}>{item.is_active ? "Deactivate" : "Activate"}</button><button className="text-button danger-text" onClick={() => deleteUser(item)}>Delete</button></div></td>
            </tr>;
          })}</tbody>
        </table></div>
        {!users.length && <div className="empty-state">No users are assigned to this plant.</div>}
      </section>
      {editor && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditor(null); }}>
        <section className="modal" role="dialog" aria-modal="true" aria-labelledby="user-form-title">
          <div className="section-heading"><div><p className="eyebrow">ACCESS CONTROL</p><h2 id="user-form-title">{editor.id ? "Edit user" : "Add user"}</h2></div><button className="icon-button" onClick={() => setEditor(null)} aria-label="Close">×</button></div>
          <form className="form-grid" onSubmit={saveUser}>
            <label>Username<input required maxLength="150" name="username" value={editor.username} onChange={updateField} /></label>
            <label>{editor.id ? "New password (optional)" : "Password"}<input required={!editor.id} type="password" autoComplete="new-password" name="password" value={editor.password} onChange={updateField} /></label>
            <label>Role<select required name="role" value={editor.role} onChange={(event) => setEditor((current) => ({ ...current, role: event.target.value, custom_role: "" }))}>
              {["PLANT_ADMIN", "ZONE_MANAGER", "OPERATOR", "VIEWER", "CUSTOM"].map((role) => <option key={role} value={role}>{role.replaceAll("_", " ")}</option>)}
            </select></label>
            {editor.role === "CUSTOM" && <label>Custom role<select required name="custom_role" value={editor.custom_role} onChange={updateField}><option value="">Select a role</option>{roles.map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}</select></label>}
            <label className="span-two">Assigned zones<select multiple size={Math.min(Math.max(zones.length, 2), 6)} name="zones" value={editor.zones} onChange={(event) => setEditor((current) => ({ ...current, zones: Array.from(event.target.selectedOptions, (option) => option.value) }))}>{zones.map((zone) => <option key={zone.id} value={zone.id}>{zone.name}</option>)}</select><small className="muted">Use Ctrl or Command to select multiple zones.</small></label>
            <div className="form-actions"><button type="button" className="secondary" onClick={() => setEditor(null)}>Cancel</button><button className="primary" disabled={busy}>{busy ? "Saving…" : "Save user"}</button></div>
          </form>
        </section>
      </div>}
    </>
  );
}

function RolesPage({ permissions, onChanged }) {
  const [roles, setRoles] = useState([]);
  const [editor, setEditor] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const result = await api("/roles/");
      setRoles(result.results || result);
      setError("");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  useEffect(() => { load(); }, []);

  function editRole(role = null) {
    setEditor(role
      ? { id: role.id, name: role.name, permissions: role.permissions || [] }
      : { name: "", permissions: [] });
  }

  function togglePermission(capability) {
    setEditor((current) => {
      const enabled = current.permissions.includes(capability);
      return {
        ...current,
        permissions: enabled
          ? current.permissions.filter((permission) => permission !== capability)
          : [...current.permissions, capability],
      };
    });
  }

  async function saveRole(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await api(editor.id ? `/roles/${editor.id}/` : "/roles/", {
        method: editor.id ? "PATCH" : "POST",
        body: JSON.stringify({ name: editor.name, permissions: editor.permissions }),
      });
      setEditor(null);
      setNotice(editor.id ? "Role updated." : "Role created.");
      await load();
      onChanged();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteRole(role) {
    if (!window.confirm(`Delete the ${role.name} role?`)) return;
    setError("");
    setNotice("");
    try {
      await api(`/roles/${role.id}/`, { method: "DELETE" });
      setNotice(`${role.name} was deleted.`);
      await load();
      onChanged();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <>
      <PageHeading eyebrow="ACCESS CONTROL" title="Custom roles" description="Create plant-scoped roles using only supported, non-Super Admin permissions."
        action={<button className="primary" onClick={() => editRole()}>Create role</button>} />
      {error && <div className="notice error" role="alert">{error}</div>}
      {notice && <div className="notice success" role="status">{notice}</div>}
      <section className="panel">
        <div className="table-scroll"><table><thead><tr><th>Role</th><th>Permissions</th><th>Actions</th></tr></thead>
          <tbody>{roles.map((role) => <tr key={role.id}><td data-label="Role"><strong>{role.name}</strong></td><td data-label="Permissions">{role.permissions.length}</td><td data-label="Actions"><div className="table-actions"><button className="text-button" onClick={() => editRole(role)}>Edit</button><button className="text-button danger-text" onClick={() => deleteRole(role)}>Delete</button></div></td></tr>)}</tbody>
        </table></div>
        {!roles.length && <div className="empty-state">No custom roles have been created for this plant.</div>}
      </section>
      {editor && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditor(null); }}>
        <section className="modal role-modal" role="dialog" aria-modal="true" aria-labelledby="role-form-title">
          <div className="section-heading"><div><p className="eyebrow">ACCESS CONTROL</p><h2 id="role-form-title">{editor.id ? "Edit role" : "Create role"}</h2></div><button className="icon-button" onClick={() => setEditor(null)} aria-label="Close">×</button></div>
          <form onSubmit={saveRole}>
            <label className="role-name">Role name<input required maxLength="80" value={editor.name} onChange={(event) => setEditor((current) => ({ ...current, name: event.target.value }))} /></label>
            <fieldset className="permission-list"><legend>Permissions</legend>{permissions.map(({ code, label }) => <label key={code}><input type="checkbox" checked={editor.permissions.includes(code)} onChange={() => togglePermission(code)} /><span>{label}</span></label>)}</fieldset>
            <div className="form-actions"><button type="button" className="secondary" onClick={() => setEditor(null)}>Cancel</button><button className="primary" disabled={busy}>{busy ? "Saving…" : "Save role"}</button></div>
          </form>
        </section>
      </div>}
    </>
  );
}

function AuditLogPage() {
  const [entries, setEntries] = useState([]);
  const [page, setPage] = useState(1);
  const [next, setNext] = useState(false);
  const [previous, setPrevious] = useState(false);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ action: "", actor: "", after: "", before: "" });
  const clearFilters = () => {
    setFilters({ action: "", actor: "", after: "", before: "" });
    setPage(1);
  };

  useEffect(() => {
    const params = new URLSearchParams({ page: String(page) });
    if (filters.action) params.set("action", filters.action);
    if (filters.actor) params.set("actor__username", filters.actor);
    if (filters.after) params.set("created_after", filters.after);
    if (filters.before) params.set("created_before", filters.before);
    api(`/audit-logs/?${params}`)
      .then((result) => {
        setEntries(result.results || result);
        setNext(Boolean(result.next));
        setPrevious(Boolean(result.previous));
        setError("");
      })
      .catch((requestError) => setError(requestError.message));
  }, [page, filters]);

  return (
    <>
      <PageHeading eyebrow="GOVERNANCE" title="Audit log" description="Review recent changes and actions recorded for your plant." />
      {error && <div className="notice error" role="alert">{error}</div>}
      <section className="panel">
        <div className="filters">
          <input aria-label="Filter by action" placeholder="Action" value={filters.action} onChange={(event) => { setFilters((current) => ({ ...current, action: event.target.value })); setPage(1); }} />
          <input aria-label="Filter by actor" placeholder="Actor username" value={filters.actor} onChange={(event) => { setFilters((current) => ({ ...current, actor: event.target.value })); setPage(1); }} />
          <label>From<input type="date" value={filters.after} onChange={(event) => { setFilters((current) => ({ ...current, after: event.target.value })); setPage(1); }} /></label>
          <label>To<input type="date" value={filters.before} onChange={(event) => { setFilters((current) => ({ ...current, before: event.target.value })); setPage(1); }} /></label>
          <button type="button" className="secondary" onClick={clearFilters}>Reset filters</button>
        </div>
        <div className="table-scroll"><table><thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Object</th><th>Zone</th><th>IP address</th><th>Before / after</th></tr></thead>
          <tbody>{entries.map((entry) => <tr key={entry.id}>
            <td data-label="Time">{formatDate(entry.created_at)}</td>
            <td data-label="Actor">{entry.actor_username || "System"}</td>
            <td data-label="Action">{entry.action}</td>
            <td data-label="Object">{entry.object_type} · {entry.object_id}</td>
            <td data-label="Zone">{entry.zone_code || "Plant-wide"}</td>
            <td data-label="IP address">{entry.ip_address || "—"}</td>
            <td data-label="Before / after"><code>{JSON.stringify({ before: entry.details?.before, after: entry.details?.after })}</code></td>
          </tr>)}</tbody>
        </table></div>
        {!entries.length && !error && <div className="empty-state">No audit activity has been recorded yet.</div>}
        <div className="pagination"><span>Page {page}</span><div><button className="secondary" disabled={!previous} onClick={() => setPage((value) => value - 1)}>Previous</button><button className="secondary" disabled={!next} onClick={() => setPage((value) => value + 1)}>Next</button></div></div>
      </section>
    </>
  );
}

function ReportsPage({ reports, canDownload, canGenerateReports, onChanged }) {
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function generate(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      const result = await api("/reports/generate/", {
        method: "POST",
        body: JSON.stringify(date ? { date } : {}),
      });
      setNotice(`Report for ${result.report_date} is ready.`);
      onChanged();
    } catch (requestError) {
      setError(requestError.message);
    }
  }
  return (
    <>
      <PageHeading eyebrow="EXPORTS" title="Movement reports" description="Download generated movement reports for your zone scope." />
      {error && <div className="notice error">{error}</div>}
      {notice && <div className="notice success">{notice}</div>}
      {canGenerateReports && <form className="panel report-form" onSubmit={generate}><label>Report date (leave blank for today)<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label><button className="primary">Generate report</button></form>}
      <section className="panel"><div className="table-scroll"><table><thead><tr><th>Date</th><th>Movements</th><th>Created</th>{canDownload && <th>Download</th>}</tr></thead><tbody>{reports.map((report) => <tr key={report.id}><td data-label="Date">{report.report_date}</td><td data-label="Movements">{report.row_count}</td><td data-label="Created">{formatDate(report.created_at)}</td>{canDownload && <td data-label="Download"><a className="text-button" href={`/api/reports/${report.id}/download/`}>Download</a></td>}</tr>)}</tbody></table></div>{!reports.length && <div className="empty-state">No movement reports have been generated yet.</div>}</section>
    </>
  );
}

function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

createRoot(document.getElementById("root")).render(<App />);
