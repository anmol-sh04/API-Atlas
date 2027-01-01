import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  BookOpen,
  Boxes,
  Check,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  GitBranch,
  Globe,
  Info,
  Layers,
  Lock,
  Moon,
  RotateCcw,
  Search,
  Server,
  Shield,
  Sun,
  Terminal,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import { apis } from './apis';

const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
const REPO_URL = 'https://github.com/LNCT-Unix/Upskilling-Platform-v2.0';

const formatJson = (val) => (typeof val === 'string' ? val : JSON.stringify(val, null, 2));

const getAuthTone = (auth = '') => {
  const lower = auth.toLowerCase();
  if (lower.includes('public')) return { cls: 'public', Icon: Globe };
  if (lower.includes('internal')) return { cls: 'internal', Icon: Shield };
  return { cls: 'required', Icon: Lock };
};

const buildCurl = (api) => {
  const lines = [`curl -X ${api.method} "https://<api-host>${api.path}"`];
  if (api.auth && api.auth.toLowerCase().includes('internal')) {
    lines.push('  -H "X-Service-Key: <internal-service-key>"');
  } else if (api.auth && !api.auth.toLowerCase().includes('public')) {
    lines.push('  -b "access_token=<cookie>"');
  }
  if (['POST', 'PUT', 'PATCH'].includes(api.method)) {
    lines.push('  -H "Content-Type: application/json"');
    lines.push(api.body ? `  -d '${JSON.stringify(api.body)}'` : "  -d '{}'");
  }
  return lines.join(' \\\n');
};

/** Lightweight JSON syntax highlighter producing React nodes (no dangerouslySetInnerHTML). */
function JsonHighlight({ data }) {
  if (data === null || data === undefined) {
    return <span className="syn-null">// No response body</span>;
  }
  const text = formatJson(data);
  const tokens =
    /("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(?:\s*:)?|\b(?:true|false)\b|\bnull\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g;

  const nodes = [];
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = tokens.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const tok = match[0];
    let cls = 'syn-num';
    if (tok.startsWith('"')) {
      if (tok.endsWith(':')) {
        cls = 'syn-key';
      } else if (/^"<.*>"$/.test(tok)) {
        cls = 'syn-placeholder';
      } else {
        cls = 'syn-str';
      }
    } else if (tok === 'true' || tok === 'false') {
      cls = 'syn-bool';
    } else if (tok === 'null') {
      cls = 'syn-null';
    }
    nodes.push(
      <span key={key++} className={cls}>
        {tok}
      </span>
    );
    lastIndex = tokens.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return <>{nodes}</>;
}

function Verb({ m }) {
  return <i className={`verb ${m}`}>{m}</i>;
}

function StatCard({ icon: Icon, value, label, tone }) {
  return (
    <div className={`stat-card tone-${tone}`}>
      <div className="stat-icon">
        <Icon size={21} />
      </div>
      <div>
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('api-atlas-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [tab, setTab] = useState('Dashboard');
  const [query, setQuery] = useState('');
  const [method, setMethod] = useState('ALL');
  const [service, setService] = useState('ALL');
  const [authFilter, setAuthFilter] = useState('ALL');
  const [selected, setSelected] = useState(0);
  const [codeTab, setCodeTab] = useState('response');
  const [copiedKey, setCopiedKey] = useState('');

  // Mapping tab filters
  const [mapQuery, setMapQuery] = useState('');
  const [mapService, setMapService] = useState('ALL');

  const searchInputRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('api-atlas-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Ctrl+K / Cmd+K shortcut to jump to API Explorer search
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTab('API Explorer');
        requestAnimationFrame(() => searchInputRef.current?.focus());
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const services = useMemo(() => [...new Set(apis.map((a) => a.service))].sort(), []);
  const authTypes = useMemo(() => [...new Set(apis.map((a) => a.auth).filter(Boolean))], []);
  const uniqueAreas = useMemo(() => new Set(apis.map((a) => a.area).filter(Boolean)).size, []);
  const nodeCount = useMemo(() => apis.filter((a) => a.controller.endsWith('.js')).length, []);
  const springCount = apis.length - nodeCount;

  const serviceStats = useMemo(
    () =>
      services.map((s) => {
        const list = apis.filter((a) => a.service === s);
        const verbs = METHODS.filter((m) => list.some((a) => a.method === m));
        return { name: s, count: list.length, verbs };
      }),
    [services]
  );

  const methodCount = (m) => apis.filter((a) => a.method === m).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return apis
      .map((a, index) => ({ ...a, index }))
      .filter((a) => {
        if (method !== 'ALL' && a.method !== method) return false;
        if (service !== 'ALL' && a.service !== service) return false;
        if (authFilter !== 'ALL' && a.auth !== authFilter) return false;
        if (!q) return true;
        return [a.path, a.summary, a.service, a.controller, a.area]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(q);
      });
  }, [query, method, service, authFilter]);

  const mappingFiltered = useMemo(() => {
    const q = mapQuery.trim().toLowerCase();
    return apis.filter((a) => {
      if (mapService !== 'ALL' && a.service !== mapService) return false;
      if (!q) return true;
      return [a.path, a.service, a.area, a.component, a.file]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [mapQuery, mapService]);

  const active = filtered.some((item) => item.index === selected)
    ? apis[selected]
    : filtered[0] || apis[0];

  const hasFilters = query || method !== 'ALL' || service !== 'ALL' || authFilter !== 'ALL';

  const resetFilters = () => {
    setQuery('');
    setMethod('ALL');
    setService('ALL');
    setAuthFilter('ALL');
  };

  const copy = (value, key) => {
    const text = typeof value === 'string' ? value : formatJson(value);
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? '' : prev)), 1400);
  };

  const openExplorerWith = ({ nextMethod = 'ALL', nextService = 'ALL' }) => {
    setMethod(nextMethod);
    setService(nextService);
    setAuthFilter('ALL');
    setQuery('');
    setTab('API Explorer');
  };

  const authInfo = getAuthTone(active.auth);
  const AuthIcon = authInfo.Icon;
  const isNode = active.controller.endsWith('.js');
  const statusCode = active.response?.statusCode ?? 200;
  const statusClass = statusCode >= 400 ? 's5xx' : 's2xx';

  const navItems = [
    { name: 'Dashboard', Icon: Activity, badge: null },
    { name: 'API Explorer', Icon: Terminal, badge: apis.length },
    { name: 'Frontend Mapping', Icon: Workflow, badge: uniqueAreas },
  ];

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="logo">
            <Layers size={20} />
          </div>
          <div className="brand-text">
            <div className="brand-title">
              API Atlas
              <span className="brand-version">v2.0</span>
            </div>
            <span className="brand-sub">UNIX Developer Hub</span>
          </div>
        </div>

        <div className="nav-label">Navigation</div>
        <nav className="nav-list">
          {navItems.map(({ name, Icon, badge }) => (
            <button
              key={name}
              className={`nav-item ${tab === name ? 'active' : ''}`}
              onClick={() => setTab(name)}
            >
              <Icon size={18} />
              <span className="nav-text">{name}</span>
              {badge !== null && <span className="nav-badge">{badge}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="stack-card">
            <div className="stack-card-head">
              <span>Backend Mix</span>
              <span>{apis.length} APIs</span>
            </div>
            <div className="stack-bar">
              <div
                className="stack-seg-spring"
                style={{ width: `${(springCount / apis.length) * 100}%` }}
              />
              <div
                className="stack-seg-node"
                style={{ width: `${(nodeCount / apis.length) * 100}%` }}
              />
            </div>
            <div className="stack-legend">
              <span>
                <i className="dot spring" /> Spring ({springCount})
              </span>
              <span>
                <i className="dot node" /> Node ({nodeCount})
              </span>
            </div>
          </div>

          <a className="side-link" href={REPO_URL} target="_blank" rel="noreferrer">
            <span>Backend source</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">
            <span>UNIX Developer Hub</span>
            <span>/</span>
            <strong>{tab}</strong>
          </div>

          <div className="topbar-actions">
            <button
              className="quick-search-btn"
              onClick={() => {
                setTab('API Explorer');
                requestAnimationFrame(() => searchInputRef.current?.focus());
              }}
              title="Search APIs (Ctrl+K)"
            >
              <Search size={14} />
              <span>Search endpoints...</span>
              <kbd className="kbd">⌘K</kbd>
            </button>

            <button
              className="theme-toggle"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </header>

        {/* DASHBOARD */}
        {tab === 'Dashboard' && (
          <section className="page" key="dashboard">
            <div className="hero">
              <div className="hero-content">
                <div className="hero-eyebrow">
                  <Zap size={12} />
                  {apis.length} Endpoints · {services.length} Services
                </div>
                <h1>
                  Built by UNIX.
                  <br />
                  <em>For developers, by developers.</em>
                </h1>
                <p>
                  Your central, interactive reference for exploring backend REST endpoints,
                  response contracts, authentication rules, and frontend component ownership.
                </p>
                <div className="hero-actions">
                  <button className="btn-primary" onClick={() => setTab('API Explorer')}>
                    Explore endpoints
                    <ChevronRight size={16} />
                  </button>
                  <button className="btn-secondary" onClick={() => setTab('Frontend Mapping')}>
                    <Workflow size={15} />
                    Frontend mapping
                  </button>
                </div>
              </div>

              <div className="hero-graphic" aria-hidden="true">
                <div className="orbit orbit-1" />
                <div className="orbit orbit-2" />
                <div className="core">
                  <Code2 size={36} />
                </div>
                <span className="float-chip c1">
                  <Verb m="GET" /> 200
                </span>
                <span className="float-chip c2">
                  <Verb m="POST" /> 201
                </span>
                <span className="float-chip c3">JSON Schema</span>
                <span className="float-chip c4">{apis.length} routes</span>
              </div>
            </div>

            <div className="stats-grid">
              <StatCard
                icon={Terminal}
                value={apis.length}
                label="Total API endpoints"
                tone="violet"
              />
              <StatCard
                icon={Boxes}
                value={nodeCount}
                label="Node.js / Express APIs"
                tone="emerald"
              />
              <StatCard
                icon={GitBranch}
                value={springCount}
                label="Spring Boot APIs"
                tone="sky"
              />
              <StatCard
                icon={BookOpen}
                value={services.length}
                label="Backend service domains"
                tone="amber"
              />
            </div>

            <div className="section-header">
              <div>
                <h2>Method distribution</h2>
                <p>Click any HTTP method to jump directly to filtered endpoints</p>
              </div>
              <button className="text-link-btn" onClick={() => openExplorerWith({})}>
                View all APIs <ChevronRight size={15} />
              </button>
            </div>

            <div className="methods-grid">
              {METHODS.map((m) => {
                const count = methodCount(m);
                const pct = Math.round((count / apis.length) * 100);
                return (
                  <button
                    key={m}
                    className="method-card"
                    onClick={() => openExplorerWith({ nextMethod: m })}
                  >
                    <div className="method-card-top">
                      <Verb m={m} />
                      <span className="method-share">{pct}%</span>
                    </div>
                    <div className="method-count">{count}</div>
                    <div className="method-sub">endpoints</div>
                    <div className="progress-track">
                      <div className={`progress-fill ${m}`} style={{ width: `${pct}%` }} />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="section-header">
              <div>
                <h2>Service directory</h2>
                <p>Browse all {services.length} backend domains and their active HTTP verbs</p>
              </div>
            </div>

            <div className="services-grid">
              {serviceStats.map((s) => (
                <button
                  key={s.name}
                  className="service-card"
                  onClick={() => openExplorerWith({ nextService: s.name })}
                >
                  <div className="service-icon">
                    <Server size={17} />
                  </div>
                  <div className="service-body">
                    <span className="service-name">{s.name}</span>
                    <div className="service-meta">
                      <span>{s.count} endpoints</span>
                      <span className="method-dots" title={s.verbs.join(', ')}>
                        {s.verbs.map((v) => (
                          <i key={v} className={`method-dot ${v}`} />
                        ))}
                      </span>
                    </div>
                  </div>
                  <ChevronRight size={16} className="service-arrow" />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* API EXPLORER */}
        {tab === 'API Explorer' && (
          <section className="page" key="explorer">
            <div className="page-heading">
              <div>
                <div className="page-eyebrow">Reference / Endpoints</div>
                <h1>API Explorer</h1>
                <p>Search, filter, and inspect backend contracts, responses, and cURL examples.</p>
              </div>
              <span className="pill">
                {filtered.length} of {apis.length} endpoints
              </span>
            </div>

            <div className="toolbar">
              <div className="filters-row">
                <div className="search-box">
                  <Search size={16} />
                  <input
                    ref={searchInputRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search path, summary, service, or controller..."
                  />
                  {query && (
                    <button
                      className="clear-btn"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                <select
                  className="filter-select"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option value="ALL">All services ({services.length})</option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <select
                  className="filter-select"
                  value={authFilter}
                  onChange={(e) => setAuthFilter(e.target.value)}
                >
                  <option value="ALL">All auth levels</option>
                  {authTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="method-pills-row">
                <div className="method-pills">
                  <button
                    className={`filter-pill ${method === 'ALL' ? 'active' : ''}`}
                    onClick={() => setMethod('ALL')}
                  >
                    ALL ({apis.length})
                  </button>
                  {METHODS.map((m) => (
                    <button
                      key={m}
                      className={`filter-pill ${m} ${method === m ? 'active' : ''}`}
                      onClick={() => setMethod(m)}
                    >
                      {m} ({methodCount(m)})
                    </button>
                  ))}
                </div>

                {hasFilters && (
                  <button className="reset-filters-btn" onClick={resetFilters}>
                    <RotateCcw size={13} />
                    Reset filters
                  </button>
                )}
              </div>
            </div>

            <div className="explorer-grid">
              <div className="endpoint-list">
                {filtered.map((a) => (
                  <button
                    key={a.index}
                    className={`endpoint-item ${active.path === a.path && active.method === a.method ? 'chosen' : ''}`}
                    onClick={() => {
                      setSelected(a.index);
                      setCodeTab('response');
                    }}
                  >
                    <Verb m={a.method} />
                    <div className="endpoint-info">
                      <span className="endpoint-path">{a.path}</span>
                      <span className="endpoint-sub">
                        {a.service} · {a.controller}
                      </span>
                    </div>
                    <ChevronRight size={15} className="endpoint-chevron" />
                  </button>
                ))}
                {filtered.length === 0 && (
                  <div className="empty-state">
                    <Search size={28} />
                    <p>No endpoints match your current filters.</p>
                    <button className="btn-secondary" onClick={resetFilters}>
                      Reset filters
                    </button>
                  </div>
                )}
              </div>

              <article className="detail-panel">
                <div className="detail-header">
                  <div>
                    <div className="detail-badges">
                      <Verb m={active.method} />
                      <span className={`auth-badge ${authInfo.cls}`}>
                        <AuthIcon size={12} />
                        {active.auth}
                      </span>
                      <span className={`status-chip ${statusClass}`}>HTTP {statusCode}</span>
                    </div>
                    <h2>{active.path}</h2>
                    <p>{active.summary}</p>
                  </div>
                  <button
                    className={`icon-btn ${copiedKey === 'path' ? 'copied' : ''}`}
                    onClick={() => copy(active.path, 'path')}
                    title="Copy endpoint path"
                  >
                    {copiedKey === 'path' ? <Check size={14} /> : <Copy size={14} />}
                    {copiedKey === 'path' ? 'Copied' : 'Copy path'}
                  </button>
                </div>

                <div className="meta-grid">
                  <div className="meta-card">
                    <small>SERVICE</small>
                    <strong>{active.service}</strong>
                  </div>
                  <div className="meta-card">
                    <div className="meta-card-head">
                      <small>CONTROLLER</small>
                      <span className={`stack-tag ${isNode ? 'node' : 'spring'}`}>
                        {isNode ? 'Node' : 'Spring'}
                      </span>
                    </div>
                    <strong>{active.controller}</strong>
                  </div>
                  <div className="meta-card">
                    <small>SCHEMA</small>
                    <strong>{active.response?.schema || '—'}</strong>
                  </div>
                </div>

                {active.params && (
                  <div className="code-panel">
                    <div className="code-header">
                      <span className="code-title">Parameters</span>
                      <button
                        className={`code-copy-btn ${copiedKey === 'params' ? 'copied' : ''}`}
                        onClick={() => copy(active.params, 'params')}
                      >
                        {copiedKey === 'params' ? <Check size={12} /> : <Copy size={12} />}
                        {copiedKey === 'params' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <pre className="code-pre">
                      <JsonHighlight data={active.params} />
                    </pre>
                  </div>
                )}

                {active.body && (
                  <div className="code-panel">
                    <div className="code-header">
                      <span className="code-title">Request body · JSON</span>
                      <button
                        className={`code-copy-btn ${copiedKey === 'body' ? 'copied' : ''}`}
                        onClick={() => copy(active.body, 'body')}
                      >
                        {copiedKey === 'body' ? <Check size={12} /> : <Copy size={12} />}
                        {copiedKey === 'body' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <pre className="code-pre">
                      <JsonHighlight data={active.body} />
                    </pre>
                  </div>
                )}

                <div className="response-bar">
                  <span className={`status-chip ${statusClass}`}>HTTP {statusCode}</span>
                  <span className="meta-chip">{active.response?.schema || 'No schema'}</span>
                  <span className="meta-chip">
                    {active.response?.contentType || 'No body'}
                  </span>
                </div>

                <div className="code-panel">
                  <div className="code-header">
                    <div className="code-tabs">
                      <button
                        className={`code-tab ${codeTab === 'response' ? 'active' : ''}`}
                        onClick={() => setCodeTab('response')}
                      >
                        Response JSON
                      </button>
                      <button
                        className={`code-tab ${codeTab === 'curl' ? 'active' : ''}`}
                        onClick={() => setCodeTab('curl')}
                      >
                        cURL Example
                      </button>
                    </div>
                    <button
                      className={`code-copy-btn ${copiedKey === codeTab ? 'copied' : ''}`}
                      onClick={() =>
                        copy(
                          codeTab === 'response'
                            ? active.response?.body ?? ''
                            : buildCurl(active),
                          codeTab
                        )
                      }
                    >
                      {copiedKey === codeTab ? <Check size={12} /> : <Copy size={12} />}
                      {copiedKey === codeTab ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <pre className="code-pre">
                    {codeTab === 'response' ? (
                      <JsonHighlight data={active.response?.body} />
                    ) : (
                      buildCurl(active)
                    )}
                  </pre>
                </div>

                {active.response?.note && (
                  <div className="response-note">
                    <Info size={15} />
                    <span>{active.response.note}</span>
                  </div>
                )}

                <div className="detail-footer">
                  <a
                    className="source-link"
                    href={
                      active.sourcePath
                        ? `${REPO_URL}/blob/main/${active.sourcePath}`
                        : `${REPO_URL}/search?q=${encodeURIComponent(active.controller)}`
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    {active.sourcePath
                      ? 'Open controller file in source repository'
                      : 'Find controller in source repository'}
                    <ExternalLink size={13} />
                  </a>
                  <span className="frontend-owner-chip">
                    UI area: <strong>{active.area}</strong>
                  </span>
                </div>
              </article>
            </div>
          </section>
        )}

        {/* FRONTEND MAPPING */}
        {tab === 'Frontend Mapping' && (
          <section className="page" key="mapping">
            <div className="page-heading">
              <div>
                <div className="page-eyebrow">Integration Guide</div>
                <h1>Frontend Mapping</h1>
                <p>Trace which UI screens, components, and source files consume each endpoint.</p>
              </div>
              <span className="pill">{mappingFiltered.length} endpoints</span>
            </div>

            <div className="mapping-hero">
              <div>
                <strong>UI ownership at a glance</strong>
                <p>Click any file path badge to copy its repository location straight to your clipboard.</p>
              </div>
              <div className="mapping-kpis">
                <div className="mapping-kpi">
                  <b>{apis.length}</b>
                  <small>Mapped APIs</small>
                </div>
                <div className="mapping-kpi">
                  <b>{services.length}</b>
                  <small>Services</small>
                </div>
                <div className="mapping-kpi">
                  <b>{uniqueAreas}</b>
                  <small>UI Areas</small>
                </div>
              </div>
            </div>

            <div className="filters-row" style={{ marginBottom: '16px' }}>
              <div className="search-box">
                <Search size={16} />
                <input
                  value={mapQuery}
                  onChange={(e) => setMapQuery(e.target.value)}
                  placeholder="Filter by endpoint, UI area, component, or file path..."
                />
                {mapQuery && (
                  <button
                    className="clear-btn"
                    onClick={() => setMapQuery('')}
                    aria-label="Clear search"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>
              <select
                className="filter-select"
                value={mapService}
                onChange={(e) => setMapService(e.target.value)}
              >
                <option value="ALL">All services ({services.length})</option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="mapping-table">
              <div className="mapping-head">
                <span>Backend endpoint</span>
                <span>Frontend area</span>
                <span>Component / source file</span>
              </div>
              {mappingFiltered.map((a, i) => {
                const fileKey = `file-${i}`;
                return (
                  <div className="mapping-row" key={`${a.method}-${a.path}-${i}`}>
                    <div className="mapping-endpoint">
                      <div className="mapping-endpoint-line">
                        <Verb m={a.method} />
                        <strong>{a.path}</strong>
                      </div>
                      <span className="mapping-service-label">{a.service}</span>
                    </div>
                    <div className="mapping-area">
                      <span className="area-pill">{a.area}</span>
                    </div>
                    <div className="mapping-component">
                      <strong>{a.component}</strong>
                      {a.file && (
                        <button
                          className="file-path"
                          onClick={() => copy(a.file, fileKey)}
                          title="Copy file path"
                        >
                          {copiedKey === fileKey ? <Check size={11} /> : <Copy size={11} />}
                          {a.file}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
              {mappingFiltered.length === 0 && (
                <div className="empty-state">
                  <Search size={28} />
                  <p>No mapped endpoints match your search.</p>
                </div>
              )}
            </div>
          </section>
        )}

        <footer className="site-footer">
          <span>UNIX Developer Hub · API Atlas v2.0</span>
          <span>
            {apis.length} endpoints across {services.length} services
          </span>
        </footer>
      </main>
    </div>
  );
}
