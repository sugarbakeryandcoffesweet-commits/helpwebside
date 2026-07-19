import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity, ArrowRight, Blocks, BookOpen, Box, Check, ChevronDown, ChevronLeft,
  ChevronRight, CircleDollarSign, Code2, Command, Copy, Cpu, ExternalLink,
  Eye, FileCode2, Filter, GitBranch, Grid2X2, Heart, Home, Layers3, Menu,
  Moon, MousePointer2, Palette, PanelLeftClose, Play, Plus, Search, Settings2,
  Sparkles, Sun, TerminalSquare, WandSparkles, X, Zap
} from 'lucide-react';

const CATEGORIES = ['Todos', 'Interacción', 'Secciones', 'Navegación', 'Efectos', 'Datos', 'Formularios'];
const PLATFORMS = ['Claude Code', 'ChatGPT / Codex', 'Cursor', 'Gemini', 'Vercel v0', 'Lovable'];
const STACKS = ['React + TypeScript', 'Next.js + Tailwind', 'HTML + CSS + JavaScript', 'Vue + TypeScript'];

const COMPONENTS = [
  {
    id: 'option-wheel', name: 'Option Wheel', category: 'Interacción', badge: 'Popular',
    description: 'Selector vertical cinético con scroll, drag, teclado, snapping, curvatura y bucle opcional.',
    tags: ['React', 'Gestos', 'Accesible'], dependencies: 'Sin dependencias', preview: 'wheel',
    props: [
      ['items', 'string[]', '—', 'Opciones visibles en la rueda.'],
      ['defaultSelected', 'number', '0', 'Índice seleccionado inicialmente.'],
      ['loop', 'boolean', 'false', 'Permite navegación circular.'],
      ['draggable', 'boolean', 'true', 'Activa arrastre con mouse y touch.'],
      ['onChange', '(index, item) => void', '—', 'Callback cuando cambia la selección.'],
    ]
  },
  {
    id: 'aurora-hero', name: 'Aurora Hero', category: 'Secciones', badge: 'Nuevo',
    description: 'Hero cinematográfico con aurora animada, CTA dual y fondo de profundidad controlada.',
    tags: ['Hero', 'Landing', 'CSS'], dependencies: 'Sin dependencias', preview: 'aurora',
    props: [['title','string','—','Título principal.'],['subtitle','string','—','Texto complementario.'],['primaryAction','Action','—','CTA principal.']]
  },
  {
    id: 'magnetic-button', name: 'Magnetic Button', category: 'Interacción', badge: 'Popular',
    description: 'Botón que responde al puntero con atracción suave, brillo y retorno elástico.',
    tags: ['CTA', 'Pointer', 'Motion'], dependencies: 'Sin dependencias', preview: 'magnetic',
    props: [['strength','number','0.28','Intensidad de atracción.'],['radius','number','120','Área activa alrededor del botón.'],['label','string','Explore','Texto del CTA.']]
  },
  {
    id: 'bento-dashboard', name: 'Bento Dashboard', category: 'Datos', badge: 'Pro',
    description: 'Panel modular tipo bento con métricas, gráfica, actividad reciente y accesos rápidos.',
    tags: ['Dashboard', 'Charts', 'SaaS'], dependencies: 'Sin dependencias', preview: 'bento',
    props: [['metrics','Metric[]','—','Métricas principales.'],['period','string','30d','Periodo mostrado.'],['compact','boolean','false','Reduce espacios.']]
  },
  {
    id: 'floating-navbar', name: 'Floating Navbar', category: 'Navegación', badge: 'Nuevo',
    description: 'Navegación flotante responsive con indicador activo y menú móvil accesible.',
    tags: ['Navbar', 'Responsive', 'Sticky'], dependencies: 'Sin dependencias', preview: 'navbar',
    props: [['items','NavItem[]','—','Enlaces del menú.'],['activeId','string','—','Elemento activo.'],['blur','boolean','true','Desenfoque de fondo.']]
  },
  {
    id: 'pricing-switch', name: 'Pricing Switch', category: 'Secciones', badge: 'Conversión',
    description: 'Planes de precios con selector mensual/anual, plan destacado y ahorro calculado.',
    tags: ['Pricing', 'SaaS', 'Conversion'], dependencies: 'Sin dependencias', preview: 'pricing',
    props: [['plans','Plan[]','—','Planes disponibles.'],['annualDiscount','number','20','Descuento anual.'],['featuredId','string','pro','Plan destacado.']]
  },
  {
    id: 'spotlight-card', name: 'Spotlight Card', category: 'Efectos', badge: 'Popular',
    description: 'Tarjeta con iluminación localizada que sigue el puntero sin degradar rendimiento.',
    tags: ['Card', 'Hover', 'Spotlight'], dependencies: 'Sin dependencias', preview: 'spotlight',
    props: [['glowSize','number','220','Diámetro del foco.'],['glowOpacity','number','0.25','Opacidad máxima.'],['children','ReactNode','—','Contenido.']]
  },
  {
    id: 'smart-accordion', name: 'Smart Accordion', category: 'Interacción', badge: 'Accesible',
    description: 'Acordeón semántico con navegación por teclado, alturas animadas y apertura única o múltiple.',
    tags: ['FAQ', 'ARIA', 'Keyboard'], dependencies: 'Sin dependencias', preview: 'accordion',
    props: [['items','AccordionItem[]','—','Preguntas y respuestas.'],['multiple','boolean','false','Permite varios abiertos.'],['defaultOpen','string[]','[]','IDs abiertos.']]
  },
  {
    id: 'gradient-input', name: 'Gradient Input', category: 'Formularios', badge: 'Nuevo',
    description: 'Campo premium con borde degradado, estados de validación y ayuda contextual.',
    tags: ['Input', 'Form', 'Validation'], dependencies: 'Sin dependencias', preview: 'input',
    props: [['label','string','Email','Etiqueta visible.'],['error','string','—','Mensaje de error.'],['status','idle | success | error','idle','Estado visual.']]
  },
  {
    id: 'logo-marquee', name: 'Logo Marquee', category: 'Efectos', badge: 'Ligero',
    description: 'Marquesina infinita pausada al hover, con máscaras laterales y velocidad configurable.',
    tags: ['Marquee', 'CSS', 'Logos'], dependencies: 'Sin dependencias', preview: 'marquee',
    props: [['items','LogoItem[]','—','Logotipos o textos.'],['speed','number','28','Duración por ciclo.'],['pauseOnHover','boolean','true','Pausa al pasar el cursor.']]
  },
  {
    id: 'testimonial-stack', name: 'Testimonial Stack', category: 'Secciones', badge: 'Social Proof',
    description: 'Testimonios apilados con navegación, indicadores, puntuación y transición contenida.',
    tags: ['Testimonials', 'Carousel', 'Trust'], dependencies: 'Sin dependencias', preview: 'testimonials',
    props: [['items','Testimonial[]','—','Testimonios.'],['autoplay','boolean','false','Cambio automático.'],['interval','number','5000','Duración entre cambios.']]
  },
  {
    id: 'activity-timeline', name: 'Activity Timeline', category: 'Datos', badge: 'Pro',
    description: 'Historial vertical con estados, agrupación temporal y detalles expandibles.',
    tags: ['Timeline', 'Activity', 'Dashboard'], dependencies: 'Sin dependencias', preview: 'timeline',
    props: [['events','TimelineEvent[]','—','Eventos ordenados.'],['groupByDate','boolean','true','Agrupa por fecha.'],['compact','boolean','false','Vista compacta.']]
  },
];

function cx(...classes) { return classes.filter(Boolean).join(' '); }

function useLocalStorage(key, fallback) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]);
  return [value, setValue];
}

function App() {
  const [theme, setTheme] = useLocalStorage('promptui-theme', 'dark');
  const [favorites, setFavorites] = useLocalStorage('promptui-favorites', []);
  const [page, setPage] = useState('components');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todos');
  const [sort, setSort] = useState('Destacados');
  const [selected, setSelected] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault(); document.getElementById('global-search')?.focus();
      }
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, []);

  const notify = (message) => {
    setToast(message); window.clearTimeout(window.__promptToast);
    window.__promptToast = window.setTimeout(() => setToast(''), 1800);
  };

  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    let list = COMPONENTS.filter(item => (
      (category === 'Todos' || item.category === category) &&
      (!text || [item.name, item.description, item.category, ...item.tags].join(' ').toLowerCase().includes(text))
    ));
    if (sort === 'Nombre') list = [...list].sort((a,b) => a.name.localeCompare(b.name));
    if (sort === 'Nuevos') list = [...list].sort((a,b) => (b.badge === 'Nuevo') - (a.badge === 'Nuevo'));
    return list;
  }, [query, category, sort]);

  const toggleFavorite = (id) => {
    setFavorites(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  };

  return (
    <div className="shell">
      <Sidebar page={page} setPage={setPage} open={sidebarOpen} close={() => setSidebarOpen(false)} favorites={favorites.length} />
      <main className="main-area">
        <Topbar
          page={page} query={query} setQuery={setQuery} onMenu={() => setSidebarOpen(true)}
          theme={theme} toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        />
        {page === 'components' && (
          <ComponentsPage
            components={filtered} category={category} setCategory={setCategory} sort={sort} setSort={setSort}
            favorites={favorites} toggleFavorite={toggleFavorite} openComponent={setSelected} notify={notify}
          />
        )}
        {page === 'builder' && <PromptBuilder notify={notify} />}
        {page === 'docs' && <DocsPage setPage={setPage} />}
        {page === 'pricing' && <PricingPage notify={notify} />}
        {page === 'favorites' && (
          <FavoritesPage
            components={COMPONENTS.filter(item => favorites.includes(item.id))}
            favorites={favorites} toggleFavorite={toggleFavorite} openComponent={setSelected}
          />
        )}
      </main>
      {selected && (
        <ComponentModal
          component={selected} close={() => setSelected(null)} favorite={favorites.includes(selected.id)}
          toggleFavorite={() => toggleFavorite(selected.id)} notify={notify}
        />
      )}
      <div className={cx('toast', toast && 'show')}><Check size={15} /> {toast}</div>
    </div>
  );
}

function Sidebar({page, setPage, open, close, favorites}) {
  const nav = [
    ['components', <Blocks size={18}/>, 'Componentes'],
    ['builder', <WandSparkles size={18}/>, 'Prompt Builder'],
    ['favorites', <Heart size={18}/>, 'Favoritos'],
    ['docs', <BookOpen size={18}/>, 'Documentación'],
    ['pricing', <CircleDollarSign size={18}/>, 'Precios'],
  ];
  return (
    <aside className={cx('sidebar', open && 'open')}>
      <div className="brand-row">
        <div className="brand-mark"><Sparkles size={19}/></div>
        <div><strong>PromptUI Lab</strong><span>Componentes + prompts IA</span></div>
        <button className="icon-button mobile-only" onClick={close}><X size={18}/></button>
      </div>
      <div className="sidebar-label">Explorar</div>
      <nav className="side-nav">
        {nav.map(([id, icon, label]) => (
          <button key={id} className={cx(page === id && 'active')} onClick={() => { setPage(id); close(); }}>
            <span>{icon}{label}</span>{id === 'favorites' && <em>{favorites}</em>}
          </button>
        ))}
      </nav>
      <div className="sidebar-label">Producto</div>
      <div className="mini-status"><span className="status-dot"/>12 componentes disponibles</div>
      <div className="creator-card">
        <div className="creator-icon"><Code2 size={20}/></div>
        <strong>Creator Studio</strong>
        <p>Publica tus componentes con código, props, preview y prompts especializados.</p>
        <button onClick={() => setPage('docs')}>Ver especificación <ArrowRight size={14}/></button>
      </div>
      <div className="side-footer"><GitBranch size={15}/> Open source ready <span>v1.0</span></div>
    </aside>
  );
}

function Topbar({page, query, setQuery, onMenu, theme, toggleTheme}) {
  const titles = {components:'Biblioteca de componentes', builder:'Generador de prompts', favorites:'Tus favoritos', docs:'Documentación', pricing:'Planes y precios'};
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button mobile-only" onClick={onMenu}><Menu size={19}/></button>
        <div><span className="crumb">PromptUI /</span><strong>{titles[page]}</strong></div>
      </div>
      <div className="topbar-actions">
        {page === 'components' && (
          <label className="search-box">
            <Search size={17}/><input id="global-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar componentes..." />
            <kbd>⌘ K</kbd>
          </label>
        )}
        <button className="icon-button" onClick={toggleTheme} aria-label="Cambiar tema">{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
        <a className="top-link" href="https://github.com" target="_blank" rel="noreferrer">GitHub <ExternalLink size={14}/></a>
      </div>
    </header>
  );
}

function ComponentsPage({components, category, setCategory, sort, setSort, favorites, toggleFavorite, openComponent, notify}) {
  return (
    <div className="page-wrap">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><Zap size={14}/> Diseña, prueba y construye</div>
          <h1>Componentes web que ya vienen con <span>su prompt.</span></h1>
          <p>Previews funcionales, código editable y prompts profesionales para Claude, Codex, Cursor, Gemini, v0 y Lovable.</p>
          <div className="hero-buttons">
            <button className="primary-button" onClick={() => document.getElementById('catalog')?.scrollIntoView({behavior:'smooth'})}>Explorar componentes <ArrowRight size={16}/></button>
            <button className="secondary-button" onClick={() => openComponent(COMPONENTS[0])}><Play size={16}/> Probar Option Wheel</button>
          </div>
          <div className="hero-metrics">
            <span><strong>12</strong> componentes reales</span><span><strong>6</strong> herramientas IA</span><span><strong>4</strong> stacks</span>
          </div>
        </div>
        <HeroDemo />
      </section>

      <section className="catalog-section" id="catalog">
        <div className="section-title-row">
          <div><span className="section-kicker">Biblioteca</span><h2>Componentes destacados</h2><p>Cada tarjeta contiene un preview visible y una ficha técnica completa.</p></div>
          <div className="catalog-controls">
            <button className="filter-button"><Filter size={15}/> Filtros</button>
            <select value={sort} onChange={e => setSort(e.target.value)}><option>Destacados</option><option>Nuevos</option><option>Nombre</option></select>
          </div>
        </div>
        <div className="category-row">
          {CATEGORIES.map(item => <button key={item} className={cx(category === item && 'active')} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        {components.length ? (
          <div className="component-grid">
            {components.map(component => (
              <ComponentCard
                key={component.id} component={component} favorite={favorites.includes(component.id)}
                toggleFavorite={() => toggleFavorite(component.id)} open={() => openComponent(component)} notify={notify}
              />
            ))}
          </div>
        ) : <div className="empty-state"><Search size={30}/><h3>No encontramos componentes</h3><p>Prueba otra búsqueda o categoría.</p></div>}
      </section>
    </div>
  );
}

function HeroDemo() {
  return (
    <div className="hero-demo-card">
      <div className="window-bar"><span/><span/><span/><em>live-preview.tsx</em></div>
      <div className="hero-demo-content">
        <div className="demo-orb orb-one"/><div className="demo-orb orb-two"/>
        <div className="demo-panel panel-main"><span>Revenue</span><strong>$48,290</strong><small>+18.4% este mes</small><div className="mini-chart"><i/><i/><i/><i/><i/><i/><i/></div></div>
        <div className="demo-panel panel-side"><Activity size={18}/><strong>2,481</strong><span>usuarios activos</span></div>
        <div className="demo-code"><span>prompt</span><code>“Construye este dashboard…”</code><Check size={15}/></div>
      </div>
    </div>
  );
}

function ComponentCard({component, favorite, toggleFavorite, open, notify}) {
  const copyPrompt = (event) => {
    event.stopPropagation(); navigator.clipboard?.writeText(buildPrompt(component, 'Claude Code', 'React + TypeScript'));
    notify('Prompt copiado');
  };
  return (
    <article className="component-card" onClick={open}>
      <div className="preview-frame"><ComponentPreview type={component.preview}/><div className="preview-badge"><Eye size={12}/> Preview</div></div>
      <div className="component-info">
        <div className="component-heading"><div><h3>{component.name}</h3><span>{component.category}</span></div><button className={cx('favorite-button', favorite && 'active')} onClick={e => {e.stopPropagation(); toggleFavorite();}}><Heart size={17} fill={favorite ? 'currentColor' : 'none'}/></button></div>
        <p>{component.description}</p>
        <div className="tag-row">{component.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="component-footer"><span><span className="green-dot"/>{component.dependencies}</span><button onClick={copyPrompt}><Copy size={13}/> Prompt</button></div>
      </div>
    </article>
  );
}

function ComponentPreview({type}) {
  if (type === 'wheel') return <MiniWheel/>;
  if (type === 'aurora') return <div className="p-aurora"><div className="aurora-cloud a1"/><div className="aurora-cloud a2"/><small>NUEVA GENERACIÓN</small><strong>Construye sin límites</strong><button>Comenzar</button></div>;
  if (type === 'magnetic') return <MagneticPreview/>;
  if (type === 'bento') return <div className="p-bento"><div className="bento-large"><span>Revenue</span><strong>$84.2K</strong><div className="line-chart"><i/><i/><i/><i/><i/><i/></div></div><div><span>Orders</span><strong>1,284</strong></div><div><span>Growth</span><strong>+22%</strong></div></div>;
  if (type === 'navbar') return <div className="p-navbar"><div className="nav-pill"><b>PL</b><span className="active">Inicio</span><span>Producto</span><span>Precios</span><button>Entrar</button></div><div className="nav-caption">Navegación flotante adaptable</div></div>;
  if (type === 'pricing') return <PricingPreview/>;
  if (type === 'spotlight') return <SpotlightPreview/>;
  if (type === 'accordion') return <AccordionPreview/>;
  if (type === 'input') return <InputPreview/>;
  if (type === 'marquee') return <div className="p-marquee"><div className="marquee-track">{['NOVA','ORBIT','PIXEL','CRAFT','LUMA','NOVA','ORBIT','PIXEL'].map((x,i)=><span key={i}>{x}</span>)}</div><small>Empresas que construyen con nosotros</small></div>;
  if (type === 'testimonials') return <TestimonialPreview/>;
  return <div className="p-timeline">{[['Deploy completado','Ahora'],['Componente aprobado','12 min'],['Prompt actualizado','1 h']].map(([a,b],i)=><div key={a}><i className={i===0?'active':''}/><span><strong>{a}</strong><small>{b}</small></span></div>)}</div>;
}

function MiniWheel() {
  const items = ['Aurora','Momentum','Pulse','Orbit','Vertex'];
  const [index, setIndex] = useState(2);
  return <div className="p-wheel" onWheel={e => {e.preventDefault(); setIndex(x => Math.max(0, Math.min(items.length-1, x + (e.deltaY>0?1:-1))));}}>{items.map((item,i)=><button key={item} className={i===index?'active':''} onClick={e=>{e.stopPropagation();setIndex(i)}} style={{transform:`translateX(${Math.abs(i-index)*9}px) scale(${1-Math.abs(i-index)*.08})`,opacity:Math.max(.18,1-Math.abs(i-index)*.3)}}>{item}</button>)}</div>;
}

function MagneticPreview() {
  const ref = useRef(null); const [xy,setXy] = useState({x:0,y:0});
  const move = e => { const r=ref.current.getBoundingClientRect(); setXy({x:(e.clientX-r.left-r.width/2)*.24,y:(e.clientY-r.top-r.height/2)*.24}); };
  return <div className="p-magnetic" onMouseMove={move} onMouseLeave={()=>setXy({x:0,y:0})}><button ref={ref} style={{transform:`translate(${xy.x}px,${xy.y}px)`}}>Explorar <ArrowRight size={15}/></button><small>Mueve el cursor</small></div>;
}

function PricingPreview() {
  const [annual,setAnnual]=useState(true);
  return <div className="p-pricing"><div className="pricing-toggle"><button className={!annual?'active':''} onClick={e=>{e.stopPropagation();setAnnual(false)}}>Mensual</button><button className={annual?'active':''} onClick={e=>{e.stopPropagation();setAnnual(true)}}>Anual</button></div><div className="pricing-cards">{[['Starter',9],['Pro',24],['Scale',49]].map(([n,p],i)=><div className={i===1?'featured':''} key={n}><span>{n}</span><strong>${annual?Math.round(p*.8):p}</strong><small>/mes</small></div>)}</div></div>;
}

function SpotlightPreview() {
  const ref=useRef(null);const [pos,setPos]=useState({x:150,y:90});
  return <div className="p-spotlight" ref={ref} onMouseMove={e=>{const r=ref.current.getBoundingClientRect();setPos({x:e.clientX-r.left,y:e.clientY-r.top})}} style={{'--x':`${pos.x}px`,'--y':`${pos.y}px`}}><div className="spot-card"><Sparkles size={21}/><strong>Spotlight UI</strong><p>La luz acompaña tu cursor.</p><button>Ver detalle</button></div></div>;
}

function AccordionPreview() {
  const [open,setOpen]=useState(0); const rows=['¿Es responsive?','¿Puedo copiar el código?','¿Incluye prompts?'];
  return <div className="p-accordion">{rows.map((row,i)=><button key={row} onClick={e=>{e.stopPropagation();setOpen(open===i?-1:i)}}><span><strong>{row}</strong><ChevronDown size={15} className={open===i?'rotated':''}/></span>{open===i&&<p>{i===0?'Sí, desde 320 px.':i===1?'Todo el código es editable.':'Incluye prompts por plataforma.'}</p>}</button>)}</div>;
}

function InputPreview() {
  const [value,setValue]=useState(''); const valid=value.includes('@');
  return <div className="p-input"><label>Email profesional</label><div className={cx('input-shell', value && (valid?'valid':'invalid'))}><input value={value} onChange={e=>setValue(e.target.value)} onClick={e=>e.stopPropagation()} placeholder="nombre@empresa.com"/>{value&&<span>{valid?'✓':'!'}</span>}</div><small>{!value?'Usaremos este email para tu cuenta.':valid?'El email parece correcto.':'Escribe un email válido.'}</small></div>;
}

function TestimonialPreview() {
  const items=[['“La integración tomó minutos.”','Ana, Product Lead'],['“El prompt produjo código limpio.”','Marco, Developer'],['“La interfaz se siente premium.”','Sara, Designer']]; const [i,setI]=useState(0);
  return <div className="p-testimonial"><div className="stars">★★★★★</div><p>{items[i][0]}</p><strong>{items[i][1]}</strong><div>{items.map((_,x)=><button key={x} className={x===i?'active':''} onClick={e=>{e.stopPropagation();setI(x)}}/>)}</div></div>;
}

function ComponentModal({component, close, favorite, toggleFavorite, notify}) {
  const [tab,setTab]=useState('preview'); const [platform,setPlatform]=useState(PLATFORMS[0]); const [stack,setStack]=useState(STACKS[0]);
  const [accent,setAccent]=useState('#8b5cf6'); const [radius,setRadius]=useState(18); const [motion,setMotion]=useState(70);
  const prompt=buildPrompt(component,platform,stack,{accent,radius,motion}); const code=buildCode(component,stack);
  const copy = text => {navigator.clipboard?.writeText(text);notify('Contenido copiado');};
  return (
    <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&close()}>
      <div className="component-modal" role="dialog" aria-modal="true" aria-label={component.name}>
        <header className="modal-header"><div><span>{component.category} / Componente</span><h2>{component.name}</h2><p>{component.description}</p></div><div className="modal-header-buttons"><button className={cx(favorite&&'active')} onClick={toggleFavorite}><Heart size={18} fill={favorite?'currentColor':'none'}/></button><button onClick={close}><X size={19}/></button></div></header>
        <div className="modal-toolbar"><div className="tab-list">{[['preview','Preview',Eye],['prompt','Prompt IA',WandSparkles],['code','Código',FileCode2],['props','Props',Settings2]].map(([id,label,Icon])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}><Icon size={15}/>{label}</button>)}</div><div className="toolbar-selects"><select value={platform} onChange={e=>setPlatform(e.target.value)}>{PLATFORMS.map(x=><option key={x}>{x}</option>)}</select><select value={stack} onChange={e=>setStack(e.target.value)}>{STACKS.map(x=><option key={x}>{x}</option>)}</select><button className="primary-button compact" onClick={()=>copy(tab==='prompt'?prompt:tab==='code'?code:prompt)}><Copy size={15}/> Copiar</button></div></div>
        <div className="modal-body">
          <div className="modal-stage">
            {tab==='preview'&&<div className="full-preview"><ComponentPreview type={component.preview}/></div>}
            {tab==='prompt'&&<CodePanel filename="PROMPT.md" value={prompt} copy={()=>copy(prompt)}/>} 
            {tab==='code'&&<CodePanel filename={`${component.name.replaceAll(' ','')}.${stack.includes('TypeScript')?'tsx':'jsx'}`} value={code} copy={()=>copy(code)}/>} 
            {tab==='props'&&<PropsTable rows={component.props}/>} 
          </div>
          <aside className="inspector"><div className="inspector-title"><Settings2 size={16}/> Personalización</div><label><span>Color de acento</span><input type="color" value={accent} onChange={e=>setAccent(e.target.value)}/></label><label><span>Radio <em>{radius}px</em></span><input type="range" min="4" max="32" value={radius} onChange={e=>setRadius(+e.target.value)}/></label><label><span>Movimiento <em>{motion}%</em></span><input type="range" min="0" max="100" value={motion} onChange={e=>setMotion(+e.target.value)}/></label><div className="inspector-card"><strong>Compatibilidad</strong><span><Check size={14}/> Mouse y touch</span><span><Check size={14}/> Navegación por teclado</span><span><Check size={14}/> Reduced motion</span><span><Check size={14}/> Responsive</span></div><div className="dependency-card"><span>Dependencias</span><strong>{component.dependencies}</strong></div></aside>
        </div>
      </div>
    </div>
  );
}

function CodePanel({filename,value,copy}) { return <div className="code-panel"><div className="code-panel-header"><span><FileCode2 size={14}/>{filename}</span><button onClick={copy}><Copy size={14}/> Copiar</button></div><pre><code>{value}</code></pre></div>; }
function PropsTable({rows}) { return <div className="props-wrap"><div className="props-intro"><h3>API del componente</h3><p>Propiedades diseñadas para reutilización, tipado y documentación automática.</p></div><div className="props-table"><div className="props-row head"><span>Prop</span><span>Tipo</span><span>Default</span><span>Descripción</span></div>{rows.map(row=><div className="props-row" key={row[0]}>{row.map((cell,i)=><span key={i}><code>{cell}</code></span>)}</div>)}</div></div>; }

function PromptBuilder({notify}) {
  const [form,setForm]=useState({type:'Landing page',goal:'Convertir visitantes en solicitudes de demostración',style:'Futurista oscuro',stack:'Next.js + Tailwind',platform:'Claude Code',features:'Hero, beneficios, prueba social, precios, preguntas frecuentes y formulario',brand:'#8b5cf6'});
  const update=(k,v)=>setForm({...form,[k]:v});
  const result=`Actúa como arquitecto frontend senior, diseñador UX/UI y especialista en conversión. Construye una ${form.type} usando ${form.stack} para ${form.goal}.\n\nDIRECCIÓN VISUAL\n- Estilo: ${form.style}.\n- Color principal: ${form.brand}.\n- Diseño responsive desde 320 px.\n- Jerarquía clara, contraste WCAG AA y estados de foco visibles.\n\nSECCIONES Y FUNCIONES\n${form.features.split(',').map((x,i)=>`${i+1}. ${x.trim()}.`).join('\n')}\n\nCALIDAD TÉCNICA\n- TypeScript estricto cuando corresponda.\n- Componentes modulares, sin errores de consola ni dependencias innecesarias.\n- Server Components por defecto si se usa Next.js.\n- Optimiza LCP, CLS e INP.\n- Respeta prefers-reduced-motion.\n\nENTREGABLES PARA ${form.platform.toUpperCase()}\n1. Árbol de archivos.\n2. Código completo de cada archivo.\n3. Datos de demostración realistas.\n4. Instrucciones de instalación y ejecución.\n5. Pruebas principales.\n6. Checklist final de aceptación.\n\nNo entregues pseudocódigo, TODO críticos ni frases como “el resto es igual”.`;
  return <div className="page-wrap builder-page"><div className="builder-heading"><span className="section-kicker">Prompt engine</span><h1>Genera una especificación lista para construir.</h1><p>Configura el producto, el stack y la dirección visual. El prompt se actualiza en tiempo real.</p></div><div className="builder-grid"><section className="builder-form"><h2>Configuración</h2><Field label="Tipo de página"><select value={form.type} onChange={e=>update('type',e.target.value)}><option>Landing page</option><option>Dashboard SaaS</option><option>E-commerce</option><option>Portafolio</option><option>Aplicación móvil web</option></select></Field><Field label="Objetivo"><input value={form.goal} onChange={e=>update('goal',e.target.value)}/></Field><div className="two-fields"><Field label="Estilo"><select value={form.style} onChange={e=>update('style',e.target.value)}><option>Futurista oscuro</option><option>Minimal editorial</option><option>Luxury</option><option>Friendly SaaS</option><option>Brutalismo controlado</option></select></Field><Field label="Color de marca"><input className="color-field" type="color" value={form.brand} onChange={e=>update('brand',e.target.value)}/></Field></div><Field label="Stack"><select value={form.stack} onChange={e=>update('stack',e.target.value)}>{STACKS.map(x=><option key={x}>{x}</option>)}</select></Field><Field label="Herramienta de IA"><select value={form.platform} onChange={e=>update('platform',e.target.value)}>{PLATFORMS.map(x=><option key={x}>{x}</option>)}</select></Field><Field label="Secciones y funciones"><textarea rows="5" value={form.features} onChange={e=>update('features',e.target.value)}/></Field></section><section className="builder-output"><div className="output-header"><span><TerminalSquare size={16}/> PROMPT_GENERADO.md</span><button onClick={()=>{navigator.clipboard?.writeText(result);notify('Prompt copiado')}}><Copy size={15}/> Copiar</button></div><pre>{result}</pre></section></div></div>;
}
function Field({label,children}) { return <label className="form-field"><span>{label}</span>{children}</label>; }

function DocsPage({setPage}) { return <div className="page-wrap docs-page"><div className="docs-hero"><div><span className="section-kicker">Documentación</span><h1>Diseñado para crecer de biblioteca a plataforma.</h1><p>Arquitectura propuesta para catálogo, prompts versionados, Creator Studio, autenticación y administración.</p><button className="primary-button" onClick={()=>setPage('components')}>Explorar componentes <ArrowRight size={16}/></button></div><div className="architecture"><div><Cpu/><span>Frontend</span><strong>React / Next.js</strong></div><ArrowRight/><div><WandSparkles/><span>Prompt Engine</span><strong>Zod + adapters</strong></div><ArrowRight/><div><Layers3/><span>Data</span><strong>Supabase</strong></div></div></div><div className="docs-grid">{[['01','Catálogo estructurado','Categorías, etiquetas, búsqueda, filtros, favoritos y colecciones.'],['02','Prompt Blueprint','Prompts separados en objetivo, requisitos, restricciones, entregables y aceptación.'],['03','Creator Studio','Flujo draft → review → published con moderación y versiones.'],['04','Seguridad','RLS, previews aislados, CSP y validación de mensajes.'],['05','Accesibilidad','WCAG 2.2 AA, teclado, foco, contraste y reduced motion.'],['06','Monetización','Gratis, Pro, Creator y Marketplace para componentes premium.']].map(x=><article key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></article>)}</div></div>; }

function PricingPage({notify}) { const [annual,setAnnual]=useState(true); const plans=[['Free',0,'Para explorar y copiar',['12 componentes','Prompts básicos','Favoritos locales']],['Pro',annual?12:15,'Para construir productos',['Biblioteca completa','Prompts por plataforma','Colecciones y exportación','Tokens de marca']],['Creator',annual?29:36,'Para publicar y vender',['Todo en Pro','Creator Studio','Analítica','Marketplace y revenue share']]]; return <div className="page-wrap pricing-page"><div className="pricing-heading"><span className="section-kicker">Planes</span><h1>Empieza gratis. Escala cuando lo necesites.</h1><p>La versión actual es una demostración funcional del producto y su experiencia visual.</p><div className="big-toggle"><button className={!annual?'active':''} onClick={()=>setAnnual(false)}>Mensual</button><button className={annual?'active':''} onClick={()=>setAnnual(true)}>Anual <span>-20%</span></button></div></div><div className="plans-grid">{plans.map((p,i)=><article className={i===1?'featured':''} key={p[0]}>{i===1&&<em>Más popular</em>}<h3>{p[0]}</h3><p>{p[2]}</p><div className="price"><strong>${p[1]}</strong><span>{p[1]?'/mes':''}</span></div><button onClick={()=>notify('Flujo de pago preparado para integración')}>{i===0?'Comenzar gratis':'Elegir '+p[0]}</button><ul>{p[3].map(x=><li key={x}><Check size={15}/>{x}</li>)}</ul></article>)}</div></div>; }

function FavoritesPage({components,favorites,toggleFavorite,openComponent}) { return <div className="page-wrap favorites-page"><div className="builder-heading"><span className="section-kicker">Colección personal</span><h1>Tus componentes favoritos.</h1><p>Se guardan localmente en esta demostración.</p></div>{components.length?<div className="component-grid">{components.map(c=><ComponentCard key={c.id} component={c} favorite={favorites.includes(c.id)} toggleFavorite={()=>toggleFavorite(c.id)} open={()=>openComponent(c)} notify={()=>{}}/>)}</div>:<div className="empty-state"><Heart size={32}/><h3>Aún no tienes favoritos</h3><p>Marca cualquier componente con el icono de corazón.</p></div>}</div>; }

function buildPrompt(component,platform,stack,settings={accent:'#8b5cf6',radius:18,motion:70}) {
  return `Actúa como arquitecto frontend senior, diseñador UX/UI y especialista en accesibilidad. Trabajarás con ${platform}. Implementa un componente original llamado “${component.name}” usando ${stack}.\n\nOBJETIVO\n${component.description}\n\nREQUISITOS FUNCIONALES\n- API reusable mediante props tipadas y valores predeterminados sensatos.\n- Estados normal, hover, focus, active, disabled, loading y error cuando correspondan.\n- Interacción completa con mouse, touch y teclado.\n- Callback documentado para cada cambio de estado importante.\n- No copies código, textos, marcas ni assets de otras bibliotecas.\n\nDIRECCIÓN VISUAL\n- Color de acento: ${settings.accent}.\n- Radio visual aproximado: ${settings.radius}px.\n- Intensidad de movimiento: ${settings.motion}%.\n- Estética premium, jerarquía clara y profundidad sutil.\n- Responsive desde 320 px.\n\nACCESIBILIDAD\n- WCAG 2.2 AA.\n- Roles, nombres y estados ARIA correctos.\n- Foco visible y navegación completa por teclado.\n- Respeta prefers-reduced-motion.\n\nCALIDAD DE INGENIERÍA\n- TypeScript estricto si el stack lo permite.\n- Sin listeners huérfanos, errores de consola ni dependencias innecesarias.\n- Evita animar propiedades que causen layout en cada frame.\n- Incluye pruebas de interacción, límites y accesibilidad.\n\nENTREGABLES\n1. Árbol de archivos.\n2. Código completo de cada archivo.\n3. Ejemplo de uso con datos realistas.\n4. Tabla de props.\n5. Instalación y dependencias.\n6. Pruebas principales.\n7. Checklist de aceptación verificado.\n\nNo entregues pseudocódigo, TODO críticos ni bloques omitidos.`;
}

function buildCode(component,stack) {
  const name=component.name.replaceAll(' ','');
  if(component.id==='option-wheel') return `import { useCallback, useState } from "react";\n\ntype OptionWheelProps = {\n  items: string[];\n  defaultSelected?: number;\n  loop?: boolean;\n  onChange?: (index: number, value: string) => void;\n};\n\nexport function OptionWheel({\n  items, defaultSelected = 0, loop = false, onChange\n}: OptionWheelProps) {\n  const [selected, setSelected] = useState(defaultSelected);\n\n  const select = useCallback((next: number) => {\n    if (!items.length) return;\n    const safe = loop\n      ? (next + items.length) % items.length\n      : Math.max(0, Math.min(items.length - 1, next));\n    setSelected(safe);\n    onChange?.(safe, items[safe]);\n  }, [items, loop, onChange]);\n\n  return (\n    <div\n      role="listbox"\n      tabIndex={0}\n      aria-label="Selecciona una opción"\n      onWheel={(event) => select(selected + (event.deltaY > 0 ? 1 : -1))}\n      onKeyDown={(event) => {\n        if (event.key === "ArrowDown") select(selected + 1);\n        if (event.key === "ArrowUp") select(selected - 1);\n      }}\n    >\n      {items.map((item, index) => (\n        <button\n          key={item}\n          role="option"\n          aria-selected={selected === index}\n          onClick={() => select(index)}\n        >\n          {item}\n        </button>\n      ))}\n    </div>\n  );\n}`;
  return `type ${name}Props = {\n  title?: string;\n  accentColor?: string;\n  className?: string;\n};\n\nexport function ${name}({\n  title = "${component.name}",\n  accentColor = "#8b5cf6",\n  className = "",\n}: ${name}Props) {\n  return (\n    <section\n      className={className}\n      aria-label={title}\n      style={{ "--accent": accentColor } as React.CSSProperties}\n    >\n      <h2>{title}</h2>\n      <p>${component.description}</p>\n    </section>\n  );\n}\n\n// Stack seleccionado: ${stack}`;
}

export default App;
