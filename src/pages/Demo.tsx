import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check,
  CheckCircle2, ChevronRight, CircleAlert, Clock3, Factory, FileText,
  LayoutDashboard, Menu, Package, Plus, Search, Settings2, ShieldCheck,
  ShoppingBag, Users, Wallet, X
} from "lucide-react";

type Order = {
  id: string; client: string; item: string; stage: string; progress: number;
  due: string; owner: string; amount: number; status: "En production" | "En attente" | "En retard" | "Terminé";
  next: string; updated: string;
};

const initialOrders: Order[] = [
  { id: "CMD-0248", client: "Villa Ben Salem", item: "Cuisine sur mesure", stage: "Fabrication", progress: 68, due: "18 nov. 2026", owner: "Yassine", amount: 18400, status: "En production", next: "Assemblage des caissons", updated: "Il y a 18 min" },
  { id: "CMD-0247", client: "Café Central", item: "Comptoir d'accueil", stage: "Finition", progress: 86, due: "17 nov. 2026", owner: "Noura", amount: 6200, status: "En production", next: "Contrôle qualité", updated: "Il y a 42 min" },
  { id: "CMD-0246", client: "Résidence Jasmin", item: "Portes intérieures (12)", stage: "Approvisionnement", progress: 32, due: "22 nov. 2026", owner: "Karim", amount: 9600, status: "En attente", next: "Réception des charnières", updated: "Hier, 16:20" },
  { id: "CMD-0245", client: "Hôtel Marina", item: "Mobilier chambres", stage: "Planification", progress: 12, due: "15 nov. 2026", owner: "Sami", amount: 27500, status: "En retard", next: "Validation du plan technique", updated: "Hier, 14:05" },
  { id: "CMD-0244", client: "Amira Trabelsi", item: "Dressing + meuble TV", stage: "Livré", progress: 100, due: "12 nov. 2026", owner: "Yassine", amount: 7800, status: "Terminé", next: "Commande clôturée", updated: "12 nov. 2026" },
];

const initialTasks = [
  { id: 1, title: "Valider les dimensions finales", order: "CMD-0248", person: "Design", due: "Aujourd'hui", done: false, urgent: true },
  { id: 2, title: "Confirmer la livraison des charnières", order: "CMD-0246", person: "Achats", due: "Aujourd'hui", done: false, urgent: false },
  { id: 3, title: "Contrôle qualité du comptoir", order: "CMD-0247", person: "Atelier", due: "Demain", done: false, urgent: false },
];

const money = (value: number) => new Intl.NumberFormat("fr-TN", { maximumFractionDigits: 0 }).format(value) + " DT";
const statusStyle: Record<Order["status"], string> = {
  "En production": "bg-blue-50 text-blue-700 ring-blue-200",
  "En attente": "bg-amber-50 text-amber-700 ring-amber-200",
  "En retard": "bg-rose-50 text-rose-700 ring-rose-200",
  "Terminé": "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

function Metric({ label, value, note, icon: Icon, trend }: { label: string; value: string; note: string; icon: typeof ShoppingBag; trend?: "up" | "down" }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
    <div className="flex items-start justify-between gap-3">
      <div><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{value}</p></div>
      <span className="rounded-xl bg-slate-100 p-2.5 text-slate-700"><Icon size={19} /></span>
    </div>
    <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
      {trend === "up" ? <ArrowUpRight size={14} className="text-emerald-600" /> : trend === "down" ? <ArrowDownRight size={14} className="text-rose-600" /> : null}{note}
    </p>
  </div>;
}

export default function Demo() {
  const [section, setSection] = useState<"overview" | "orders" | "updates">("overview");
  const [orders, setOrders] = useState(initialOrders);
  const [tasks, setTasks] = useState(initialTasks);
  const [selected, setSelected] = useState<Order | null>(null);
  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredOrders = useMemo(() => orders.filter(order =>
    [order.id, order.client, order.item, order.stage].join(" ").toLowerCase().includes(search.toLowerCase())
  ), [orders, search]);

  const completeTask = (id: number) => setTasks(current => current.map(task => task.id === id ? { ...task, done: !task.done } : task));
  const navItems = [
    { id: "overview" as const, label: "Vue d'ensemble", icon: LayoutDashboard },
    { id: "orders" as const, label: "Commandes", icon: ShoppingBag },
    { id: "updates" as const, label: "Activité", icon: Activity },
  ];

  return <div className="min-h-screen bg-slate-50 text-slate-900">
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button onClick={() => setMobileMenu(!mobileMenu)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Ouvrir le menu"><Menu size={20} /></button>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white"><Factory size={19} /></div>
          <div><p className="text-sm font-bold tracking-tight">AISolutions</p><p className="text-[11px] text-slate-500">Espace de démonstration</p></div>
          <span className="ml-2 hidden rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-blue-700 sm:inline-flex">Atelier Démo</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden text-right sm:block"><p className="text-sm font-semibold">Espace propriétaire</p><p className="text-xs text-slate-500">Lundi 16 novembre 2026</p></div>
          <div className="relative">
            <button onClick={() => setShowNotifications(!showNotifications)} className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50" aria-label="Notifications"><Bell size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white" /></button>
            {showNotifications && <div className="absolute right-0 top-12 z-40 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"><p className="font-semibold">Notifications</p><p className="mt-3 text-sm text-slate-600">CMD-0245 est en retard. La validation du plan technique est toujours en attente.</p><p className="mt-3 text-xs text-slate-400">Aujourd'hui · 09:42</p></div>}
          </div>
          <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700 sm:flex">MB</div>
        </div>
      </div>
    </header>

    <div className="mx-auto flex max-w-[1440px]">
      <aside className={`${mobileMenu ? "block" : "hidden"} absolute z-20 min-h-[calc(100vh-68px)] w-64 border-r border-slate-200 bg-white p-4 lg:static lg:block`}>
        <p className="mb-3 px-3 pt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Espace de travail</p>
        <nav className="space-y-1">{navItems.map(item => <button key={item.id} onClick={() => { setSection(item.id); setMobileMenu(false); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${section === item.id ? "bg-slate-950 text-white" : "text-slate-600 hover:bg-slate-100"}`}><item.icon size={18} />{item.label}{item.id === "updates" && <span className="ml-auto rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">3</span>}</button>)}</nav>
        <div className="mt-8 rounded-2xl bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-slate-700"><ShieldCheck size={17} /><span className="text-xs font-semibold">Votre activité, en un seul endroit</span></div>
          <p className="mt-2 text-xs leading-5 text-slate-500">Suivez les commandes, les équipes et les points à traiter sans devoir appeler chaque service.</p>
        </div>
        <div className="mt-6 border-t border-slate-100 pt-4"><button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-500 hover:bg-slate-100"><Settings2 size={17} />Paramètres</button></div>
        <p className="absolute bottom-6 px-3 text-[10px] text-slate-400">Données fictives · Démonstration</p>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><p className="text-sm font-medium text-blue-700">Bonjour, Monsieur Ben Amor</p><h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{section === "overview" ? "Voici ce qui se passe dans votre atelier." : section === "orders" ? "Suivi des commandes" : "Dernières actualités"}</h1><p className="mt-2 text-sm text-slate-500">{section === "overview" ? "Un aperçu de votre activité, sans avoir à appeler chaque équipe." : section === "orders" ? "Retrouvez l'état et l'avancement de chaque commande." : "Les changements importants remontés par vos équipes."}</p></div>
          <div className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 sm:self-auto"><CalendarDays size={15} /> 16 novembre 2026</div>
        </div>

        {section === "overview" && <>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 sm:gap-4">
            <Metric label="Commandes actives" value="12" note="2 nouvelles cette semaine" icon={ShoppingBag} trend="up" />
            <Metric label="À traiter aujourd'hui" value={String(tasks.filter(t => !t.done).length + 4)} note="3 tâches prioritaires" icon={Clock3} />
            <Metric label="En retard" value="1" note="Nécessite votre attention" icon={CircleAlert} trend="down" />
            <Metric label="Paiements attendus" value="8 400 DT" note="Sur 3 commandes" icon={Wallet} />
          </div>

          <div className="mt-6 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="text-base font-semibold">Commandes à suivre</h2><p className="mt-1 text-xs text-slate-500">Les dossiers qui demandent votre attention</p></div><button onClick={() => setSection("orders")} className="flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800">Tout voir <ChevronRight size={15} /></button></div>
              <div className="divide-y divide-slate-100">{orders.filter(o => o.status !== "Terminé").slice(0, 4).map(order => <button key={order.id} onClick={() => setSelected(order)} className="w-full px-5 py-4 text-left transition hover:bg-slate-50"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className="text-xs font-bold text-slate-800">{order.id}</span><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${statusStyle[order.status]}`}>{order.status}</span></div><p className="mt-1 truncate text-sm font-medium text-slate-800">{order.item} <span className="font-normal text-slate-400">· {order.client}</span></p><div className="mt-3 flex items-center gap-3"><div className="h-1.5 w-28 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{ width: order.progress + "%" }} /></div><span className="text-[11px] text-slate-500">{order.progress}%</span><span className="text-[11px] text-slate-400">Livraison : {order.due}</span></div></div><ChevronRight size={17} className="mt-1 shrink-0 text-slate-300" /></div></button>)}</div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between"><div><h2 className="text-base font-semibold">À faire aujourd'hui</h2><p className="mt-1 text-xs text-slate-500">Tâches remontées par les équipes</p></div><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{tasks.filter(t => !t.done).length} restantes</span></div>
              <div className="mt-4 space-y-3">{tasks.map(task => <div key={task.id} className="flex gap-3 rounded-xl border border-slate-100 p-3"><button onClick={() => completeTask(task.id)} className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${task.done ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 text-transparent hover:border-blue-500"}`} aria-label="Marquer comme terminée"><Check size={13} /></button><div className="min-w-0 flex-1"><p className={`text-sm font-medium ${task.done ? "text-slate-400 line-through" : "text-slate-800"}`}>{task.title}</p><p className="mt-1 text-xs text-slate-500">{task.order} · {task.person}</p></div>{task.urgent && !task.done && <span className="h-fit rounded-full bg-rose-50 px-2 py-1 text-[10px] font-semibold text-rose-700">Urgent</span>}</div>)}</div>
              <p className="mt-4 flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={15} className="text-emerald-600" /> Cochez une tâche pour mettre à jour son état.</p>
            </section>
          </div>

          <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between"><div><h2 className="text-base font-semibold">Activité récente</h2><p className="mt-1 text-xs text-slate-500">Ce qui a changé dans votre atelier</p></div><button onClick={() => setSection("updates")} className="text-xs font-semibold text-blue-700">Voir l'activité</button></div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {[{ icon: CheckCircle2, color: "text-emerald-600 bg-emerald-50", title: "Finition démarrée", desc: "CMD-0247 · Noura", time: "Il y a 42 min" }, { icon: Package, color: "text-blue-600 bg-blue-50", title: "Matériaux réceptionnés", desc: "CMD-0248 · Karim", time: "Il y a 1 h" }, { icon: CircleAlert, color: "text-rose-600 bg-rose-50", title: "Validation en attente", desc: "CMD-0245 · Design", time: "Hier, 14:05" }].map((item, i) => <div key={i} className="flex gap-3"><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.color}`}><item.icon size={17} /></span><div><p className="text-sm font-medium text-slate-800">{item.title}</p><p className="mt-0.5 text-xs text-slate-500">{item.desc}</p><p className="mt-1 text-[11px] text-slate-400">{item.time}</p></div></div>)}
            </div>
          </section>
        </>}

        {section === "orders" && <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:px-5"><div><h2 className="font-semibold">Toutes les commandes</h2><p className="mt-1 text-xs text-slate-500">{orders.length} dossiers dans votre atelier</p></div><div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher une commande..." className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64" /></div></div>
          <div className="divide-y divide-slate-100">{filteredOrders.map(order => <button key={order.id} onClick={() => setSelected(order)} className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left hover:bg-slate-50 sm:px-5"><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="text-xs font-bold">{order.id}</span><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${statusStyle[order.status]}`}>{order.status}</span></div><p className="mt-1 truncate text-sm font-medium">{order.item} <span className="font-normal text-slate-400">· {order.client}</span></p><div className="mt-2 flex items-center gap-2 text-xs text-slate-500"><span>{order.stage}</span><span>·</span><span>{order.progress}% terminé</span><span className="hidden sm:inline">· Livraison {order.due}</span></div></div><ChevronRight size={18} className="shrink-0 text-slate-300" /></button>)}
          {filteredOrders.length === 0 && <p className="p-8 text-center text-sm text-slate-500">Aucune commande ne correspond à cette recherche.</p>}</div>
        </section>}

        {section === "updates" && <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="font-semibold">Journal d'activité</h2><p className="mt-1 text-xs text-slate-500">Les mises à jour de vos équipes, au même endroit.</p><div className="mt-6 space-y-6">{[{ title: "La finition a commencé", desc: "Noura a déplacé CMD-0247 vers l'étape Finition.", time: "Aujourd'hui · 10:18", icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600" }, { title: "Matériaux réceptionnés", desc: "Karim a confirmé la réception des panneaux pour CMD-0248.", time: "Aujourd'hui · 09:35", icon: Package, color: "bg-blue-50 text-blue-600" }, { title: "Une validation est en attente", desc: "Le plan technique de CMD-0245 attend toujours l'accord du responsable.", time: "Hier · 14:05", icon: CircleAlert, color: "bg-rose-50 text-rose-600" }, { title: "Nouvelle commande créée", desc: "CMD-0248 · Cuisine sur mesure pour Villa Ben Salem.", time: "13 nov. · 11:22", icon: FileText, color: "bg-slate-100 text-slate-600" }].map((item, i) => <div key={i} className="flex gap-4"><div className="flex flex-col items-center"><span className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}><item.icon size={18} /></span>{i !== 3 && <span className="mt-2 h-8 w-px bg-slate-200" />}</div><div className="pb-2"><p className="text-sm font-semibold">{item.title}</p><p className="mt-1 text-sm text-slate-600">{item.desc}</p><p className="mt-2 text-xs text-slate-400">{item.time}</p></div></div>)}</div></section>}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3"><p className="text-xs text-slate-500">Ceci est une démonstration interactive avec des données fictives.</p><span className="text-[11px] font-medium text-slate-400">AISolutions · Pilotage opérationnel</span></div>
      </main>
    </div>

    {selected && <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-4" onClick={() => setSelected(null)}><div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-6" onClick={e => e.stopPropagation()}><div className="flex items-start justify-between"><div><p className="text-xs font-bold text-blue-700">{selected.id}</p><h2 className="mt-1 text-xl font-semibold">{selected.item}</h2><p className="mt-1 text-sm text-slate-500">{selected.client}</p></div><button onClick={() => setSelected(null)} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100" aria-label="Fermer"><X size={20} /></button></div><div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-500">Avancement</p><p className="mt-1 text-xl font-semibold">{selected.progress}%</p></div><div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-500">Valeur de la commande</p><p className="mt-1 text-xl font-semibold">{money(selected.amount)}</p></div></div><div className="mt-5"><div className="flex justify-between text-xs"><span className="font-semibold text-slate-700">Étape actuelle</span><span className="text-slate-500">{selected.stage}</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{ width: selected.progress + "%" }} /></div></div><div className="mt-5 space-y-3 text-sm"><div className="flex justify-between gap-3"><span className="text-slate-500">Prochaine étape</span><span className="text-right font-medium">{selected.next}</span></div><div className="flex justify-between gap-3"><span className="text-slate-500">Responsable</span><span className="font-medium">{selected.owner}</span></div><div className="flex justify-between gap-3"><span className="text-slate-500">Livraison prévue</span><span className="font-medium">{selected.due}</span></div><div className="flex justify-between gap-3"><span className="text-slate-500">Dernière mise à jour</span><span className="font-medium">{selected.updated}</span></div></div><button onClick={() => setSelected(null)} className="mt-6 w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">Fermer le dossier</button></div></div>}
  </div>;
}
