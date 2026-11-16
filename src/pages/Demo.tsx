import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check,
  CheckCircle2, ChevronRight, CircleAlert, Clock3, Factory, FileText,
  LayoutDashboard, Menu, MessageSquare, Package, Search, ShieldCheck,
  ShoppingBag, Wallet, X, Megaphone, CalendarCheck, Languages
} from "lucide-react";

type Lang = "en" | "fr";
type Section = "overview" | "orders" | "materials" | "tasks" | "announcements" | "schedule" | "followups" | "updates";
type Order = {
  id: string; client: string; item: string; stage: string; progress: number;
  due: string; owner: string; amount: number;
  status: "In production" | "Waiting" | "Overdue" | "Completed";
  next: string; updated: string;
};

const initialOrders: Order[] = [
  { id: "ORD-0248", client: "Villa Ben Salem", item: "Custom kitchen", stage: "Fabrication", progress: 68, due: "18 Nov 2026", owner: "Yassine", amount: 18400, status: "In production", next: "Assemble cabinet units", updated: "18 min ago" },
  { id: "ORD-0247", client: "Café Central", item: "Reception counter", stage: "Finishing", progress: 86, due: "17 Nov 2026", owner: "Noura", amount: 6200, status: "In production", next: "Quality inspection", updated: "42 min ago" },
  { id: "ORD-0246", client: "Résidence Jasmin", item: "Interior doors (12)", stage: "Procurement", progress: 32, due: "22 Nov 2026", owner: "Karim", amount: 9600, status: "Waiting", next: "Receive hinges delivery", updated: "Yesterday, 16:20" },
  { id: "ORD-0245", client: "Hôtel Marina", item: "Bedroom furniture", stage: "Planning", progress: 12, due: "15 Nov 2026", owner: "Sami", amount: 27500, status: "Overdue", next: "Approve technical drawings", updated: "Yesterday, 14:05" },
  { id: "ORD-0244", client: "Amira Trabelsi", item: "Wardrobe + TV unit", stage: "Delivered", progress: 100, due: "12 Nov 2026", owner: "Yassine", amount: 7800, status: "Completed", next: "Order closed", updated: "12 Nov 2026" },
];

const initialTasks = [
  { id: 1, title: "Approve final dimensions", order: "ORD-0248", person: "Design", due: "Today", done: false, urgent: true },
  { id: 2, title: "Confirm hinge delivery", order: "ORD-0246", person: "Procurement", due: "Today", done: false, urgent: false },
  { id: 3, title: "Inspect reception counter", order: "ORD-0247", person: "Workshop", due: "Tomorrow", done: false, urgent: false },
];

const copy = {
  en: {
    demo: "Live product demo", owner: "Owner workspace", date: "Monday, 16 November 2026",
    greeting: "Good morning, Mr Ben Amor", workspace: "WORKSPACE",
    nav: { overview: "Overview", orders: "Orders", materials: "Materials", tasks: "Tasks", announcements: "Announcements", schedule: "Team schedule", followups: "Follow-ups", updates: "Activity" },
    tagline: "Your operations, in one place", taglineDesc: "Track orders, teams and pending actions without calling every department.",
    headings: { overview: "Here's what's happening in your workshop.", orders: "Order tracking", materials: "Material tracking", tasks: "Task management", announcements: "Announcements", schedule: "Employee schedule", followups: "Follow-ups to make", updates: "Recent activity" },
    subs: { overview: "A clear view of your business, without chasing updates.", orders: "See the status and progress of every order.", materials: "See what has been requested, received or is still holding up an order.", tasks: "See each action, its owner, deadline and current status.", announcements: "Important messages shared with the whole team.", schedule: "See who's working, where, and on what.", followups: "Keep important calls, approvals and client updates from slipping." , updates: "Changes reported by your teams, all in one place." },
    metrics: ["Active orders", "Tasks due today", "Overdue orders", "Payments expected"],
    metricNotes: ["2 new this week", "3 priority tasks", "Needs your attention", "Across 3 orders"],
    attention: "Orders needing attention", attentionSub: "Jobs that need your attention", all: "View all",
    tasksToday: "Today's tasks", tasksSub: "Actions reported by the teams", remaining: "remaining", checkHint: "Tick a task to update its status.",
    recent: "Recent activity", recentSub: "What changed in your workshop", seeActivity: "View activity",
    orderList: "All orders", records: "orders in your workshop", search: "Search orders...",
    noOrders: "No orders match this search.", status: { "In production": "In production", Waiting: "Waiting", Overdue: "Overdue", Completed: "Completed" },
    materialsSub: "Track material requests and deliveries linked to active orders", materialsData: [["Oak panels", "ORD-0248", "24 sheets", "Partially received", "18 of 24 received · 6 expected tomorrow"], ["Hinges and fittings", "ORD-0246", "48 units", "Waiting", "Supplier delivery not yet confirmed"], ["MDF boards", "ORD-0247", "12 boards", "Received", "All items checked in"], ["Veneer sheets", "ORD-0245", "16 sheets", "Needs follow-up", "Delivery date requires confirmation"]], materialLabels: { item: "Material", order: "Order", quantity: "Quantity", note: "Delivery update" }, tasksSub: "Actions assigned to a person or department, with clear deadlines", taskLabels: { owner: "Responsible", due: "Deadline" }, announcementsSub: "Updates from management and department leads",
    announcementsData: [
      ["Workshop safety briefing", "All workshop employees", "Tomorrow · 08:00", "Please attend the weekly safety briefing before production starts. New PPE stock is available from the workshop supervisor.", "Important"],
      ["Material delivery confirmed", "Procurement · Karim", "Today · 09:15", "The oak panels for ORD-0248 are expected tomorrow morning. Please keep the receiving area clear.", "Update"],
      ["Client visit scheduled", "Sales · Noura", "Today · 11:30", "The client for ORD-0247 will visit for the finishing review on Wednesday at 14:00.", "Reminder"]
    ],
    scheduleSub: "Illustrative team plan for Monday, 16 November",
    team: "Team member", department: "Department", assignment: "Today's assignment", hours: "Hours", schedule: [
      ["Yassine", "Fabrication", "ORD-0248 · Cabinet assembly", "08:00–17:00", "On site"],
      ["Noura", "Finishing", "ORD-0247 · Quality review", "08:30–17:30", "On site"],
      ["Karim", "Procurement", "ORD-0246 · Supplier follow-up", "08:00–16:00", "On site"],
      ["Sami", "Planning", "ORD-0245 · Technical drawings", "09:00–17:00", "On leave"]
    ],
    followupsSub: "Calls, approvals and client updates with a clear next action",
    followupData: [
      ["Call supplier about hinges", "Karim", "ORD-0246", "Today · 10:30", "High", "Open"],
      ["Get drawing approval from client", "Sami", "ORD-0245", "Today · 12:00", "Urgent", "Open"],
      ["Confirm installation date", "Noura", "ORD-0247", "Tomorrow · 09:00", "Normal", "Open"],
      ["Send final invoice", "Admin", "ORD-0244", "18 Nov · 15:00", "Normal", "Done"]
    ],
    markDone: "Mark done", open: "Open", done: "Done", urgent: "Urgent", high: "High", normal: "Normal",
    activityData: [
      ["Finishing started", "Noura moved ORD-0247 to Finishing.", "Today · 10:18"],
      ["Materials received", "Karim confirmed receipt of panels for ORD-0248.", "Today · 09:35"],
      ["Approval still pending", "The technical drawings for ORD-0245 are waiting for approval.", "Yesterday · 14:05"],
      ["New order created", "ORD-0248 · Custom kitchen for Villa Ben Salem.", "13 Nov · 11:22"]
    ],
    notification: "Notifications", notificationText: "ORD-0245 is overdue. Approval of the technical drawings is still pending.",
    footer: "This is an interactive demonstration using fictional sample data.", footerRight: "AISolutions · Operations visibility",
    detail: "Order value", progress: "Progress", current: "Current stage", next: "Next step", responsible: "Responsible", delivery: "Expected delivery", lastUpdate: "Last update", close: "Close order",
    greetingSub: "Owner dashboard", demoNotice: "Sample data · Demo environment", statusLabel: "Status", language: "FR"
  },
  fr: {
    demo: "Démo du produit", owner: "Espace propriétaire", date: "Lundi 16 novembre 2026",
    greeting: "Bonjour, Monsieur Ben Amor", workspace: "ESPACE DE TRAVAIL",
    nav: { overview: "Vue d'ensemble", orders: "Commandes", materials: "Matériaux", tasks: "Tâches", announcements: "Annonces", schedule: "Planning équipe", followups: "Relances", updates: "Activité" },
    tagline: "Votre activité, en un seul endroit", taglineDesc: "Suivez les commandes, les équipes et les actions en attente sans appeler chaque service.",
    headings: { overview: "Voici ce qui se passe dans votre atelier.", orders: "Suivi des commandes", materials: "Suivi des matériaux", tasks: "Gestion des tâches", announcements: "Annonces", schedule: "Planning des employés", followups: "Relances à effectuer", updates: "Activité récente" },
    subs: { overview: "Une vue claire de votre activité, sans courir après les informations.", orders: "Consultez l'état et l'avancement de chaque commande.", materials: "Visualisez les matériaux demandés, réceptionnés ou encore en attente.", tasks: "Consultez chaque action, son responsable, son échéance et son état.", announcements: "Les messages importants partagés avec toute l'équipe.", schedule: "Visualisez qui travaille, où et sur quelle tâche.", followups: "Ne laissez plus passer les appels, validations et retours clients.", updates: "Les changements signalés par vos équipes, au même endroit." },
    metrics: ["Commandes actives", "À traiter aujourd'hui", "Commandes en retard", "Paiements attendus"],
    metricNotes: ["2 nouvelles cette semaine", "3 tâches prioritaires", "Nécessite votre attention", "Sur 3 commandes"],
    attention: "Commandes à suivre", attentionSub: "Les dossiers qui demandent votre attention", all: "Tout voir",
    tasksToday: "À faire aujourd'hui", tasksSub: "Tâches remontées par les équipes", remaining: "restantes", checkHint: "Cochez une tâche pour mettre à jour son état.",
    recent: "Activité récente", recentSub: "Ce qui a changé dans votre atelier", seeActivity: "Voir l'activité",
    orderList: "Toutes les commandes", records: "dossiers dans votre atelier", search: "Rechercher une commande...",
    noOrders: "Aucune commande ne correspond à cette recherche.", status: { "In production": "En production", Waiting: "En attente", Overdue: "En retard", Completed: "Terminée" },
    materialsSub: "Suivez les demandes de matériaux et les livraisons liées aux commandes", materialsData: [["Panneaux en chêne", "CMD-0248", "24 panneaux", "Partiellement reçu", "18 sur 24 réceptionnés · 6 attendus demain"], ["Charnières et accessoires", "CMD-0246", "48 unités", "En attente", "Livraison fournisseur non confirmée"], ["Panneaux MDF", "CMD-0247", "12 panneaux", "Réceptionné", "Tous les articles ont été contrôlés"], ["Feuilles de placage", "CMD-0245", "16 feuilles", "À relancer", "La date de livraison reste à confirmer"]], materialLabels: { item: "Matériau", order: "Commande", quantity: "Quantité", note: "Mise à jour livraison" }, tasksSub: "Des actions attribuées à une personne ou un service, avec des échéances claires", taskLabels: { owner: "Responsable", due: "Échéance" }, announcementsSub: "Informations de la direction et des responsables d'équipe",
    announcementsData: [
      ["Briefing sécurité atelier", "Tous les employés de l'atelier", "Demain · 08:00", "Merci de participer au briefing sécurité hebdomadaire avant le début de la production. Le nouveau stock d'équipements de protection est disponible auprès du responsable.", "Important"],
      ["Livraison des matériaux confirmée", "Achats · Karim", "Aujourd'hui · 09:15", "Les panneaux en chêne pour CMD-0248 sont attendus demain matin. Merci de libérer la zone de réception.", "Info"],
      ["Visite client planifiée", "Commercial · Noura", "Aujourd'hui · 11:30", "Le client de CMD-0247 viendra valider la finition mercredi à 14:00.", "Rappel"]
    ],
    scheduleSub: "Planning indicatif de l'équipe pour le lundi 16 novembre",
    team: "Employé", department: "Service", assignment: "Tâche du jour", hours: "Horaires", schedule: [
      ["Yassine", "Fabrication", "CMD-0248 · Assemblage des caissons", "08:00–17:00", "Présent"],
      ["Noura", "Finition", "CMD-0247 · Contrôle qualité", "08:30–17:30", "Présente"],
      ["Karim", "Achats", "CMD-0246 · Relance fournisseur", "08:00–16:00", "Présent"],
      ["Sami", "Planification", "CMD-0245 · Plans techniques", "09:00–17:00", "Absent"]
    ],
    followupsSub: "Appels, validations et retours clients avec une prochaine action claire",
    followupData: [
      ["Appeler le fournisseur pour les charnières", "Karim", "CMD-0246", "Aujourd'hui · 10:30", "Élevée", "À faire"],
      ["Obtenir la validation des plans client", "Sami", "CMD-0245", "Aujourd'hui · 12:00", "Urgente", "À faire"],
      ["Confirmer la date d'installation", "Noura", "CMD-0247", "Demain · 09:00", "Normale", "À faire"],
      ["Envoyer la facture finale", "Admin", "CMD-0244", "18 nov. · 15:00", "Normale", "Terminée"]
    ],
    markDone: "Terminer", open: "À faire", done: "Terminée", urgent: "Urgente", high: "Élevée", normal: "Normale",
    activityData: [
      ["Début de la finition", "Noura a déplacé CMD-0247 vers l'étape Finition.", "Aujourd'hui · 10:18"],
      ["Matériaux réceptionnés", "Karim a confirmé la réception des panneaux pour CMD-0248.", "Aujourd'hui · 09:35"],
      ["Validation toujours en attente", "Les plans techniques de CMD-0245 attendent encore une validation.", "Hier · 14:05"],
      ["Nouvelle commande créée", "CMD-0248 · Cuisine sur mesure pour Villa Ben Salem.", "13 nov. · 11:22"]
    ],
    notification: "Notifications", notificationText: "CMD-0245 est en retard. La validation des plans techniques est toujours en attente.",
    footer: "Démonstration interactive avec des données fictives.", footerRight: "AISolutions · Visibilité opérationnelle",
    detail: "Valeur de la commande", progress: "Avancement", current: "Étape actuelle", next: "Prochaine étape", responsible: "Responsable", delivery: "Livraison prévue", lastUpdate: "Dernière mise à jour", close: "Fermer le dossier",
    greetingSub: "Tableau de bord du propriétaire", demoNotice: "Données fictives · Démonstration", statusLabel: "État", language: "EN"
  }
};

const money = (value: number) => new Intl.NumberFormat("fr-TN", { maximumFractionDigits: 0 }).format(value) + " DT";
const statusStyle: Record<Order["status"], string> = {
  "In production": "bg-blue-50 text-blue-700 ring-blue-200",
  Waiting: "bg-amber-50 text-amber-700 ring-amber-200",
  Overdue: "bg-rose-50 text-rose-700 ring-rose-200",
  Completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

function Metric({ label, value, note, icon: Icon, trend }: { label: string; value: string; note: string; icon: typeof ShoppingBag; trend?: "up" | "down" }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
    <div className="flex items-start justify-between gap-3"><div><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{value}</p></div><span className="rounded-xl bg-slate-100 p-2.5 text-slate-700"><Icon size={19} /></span></div>
    <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">{trend === "up" ? <ArrowUpRight size={14} className="text-emerald-600" /> : trend === "down" ? <ArrowDownRight size={14} className="text-rose-600" /> : null}{note}</p>
  </div>;
}

export default function Demo() {
  const [lang, setLang] = useState<Lang>("en");
  const [section, setSection] = useState<Section>("overview");
  const [orders] = useState(initialOrders);
  const [tasks, setTasks] = useState(initialTasks);
  const [followupsDone, setFollowupsDone] = useState([false, false, false, true]);
  const [selected, setSelected] = useState<Order | null>(null);
  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const t = copy[lang];

  const filteredOrders = useMemo(() => orders.filter(order =>
    [order.id, order.client, order.item, order.stage].join(" ").toLowerCase().includes(search.toLowerCase())
  ), [orders, search]);
  const completeTask = (id: number) => setTasks(current => current.map(task => task.id === id ? { ...task, done: !task.done } : task));
  const navItems = [
    { id: "overview" as const, icon: LayoutDashboard }, { id: "orders" as const, icon: ShoppingBag }, { id: "materials" as const, icon: Package }, { id: "tasks" as const, icon: CheckCircle2 },
    { id: "announcements" as const, icon: Megaphone }, { id: "schedule" as const, icon: CalendarCheck },
    { id: "followups" as const, icon: MessageSquare }, { id: "updates" as const, icon: Activity },
  ];
  const heading = t.headings[section];

  return <div className="min-h-screen bg-slate-50 text-slate-900">
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button onClick={() => setMobileMenu(!mobileMenu)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Open menu"><Menu size={20} /></button>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white"><Factory size={19} /></div>
          <div><p className="text-sm font-bold tracking-tight">AISolutions</p><p className="text-[11px] text-slate-500">{t.demo}</p></div>
          <span className="ml-2 hidden rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-blue-700 sm:inline-flex">Atelier Démo</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <button onClick={() => setLang(lang === "en" ? "fr" : "en")} className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50" aria-label="Change language"><Languages size={15} />{t.language}</button>
          <div className="hidden text-right sm:block"><p className="text-sm font-semibold">{t.owner}</p><p className="text-xs text-slate-500">{t.date}</p></div>
          <div className="relative">
            <button onClick={() => setShowNotifications(!showNotifications)} className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50" aria-label={t.notification}><Bell size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white" /></button>
            {showNotifications && <div className="absolute right-0 top-12 z-40 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"><p className="font-semibold">{t.notification}</p><p className="mt-3 text-sm text-slate-600">{t.notificationText}</p><p className="mt-3 text-xs text-slate-400">Today · 09:42</p></div>}
          </div>
          <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700 sm:flex">MB</div>
        </div>
      </div>
    </header>

    <div className="mx-auto flex max-w-[1440px]">
      <aside className={`${mobileMenu ? "block" : "hidden"} absolute z-20 min-h-[calc(100vh-68px)] w-64 border-r border-slate-200 bg-white p-4 lg:static lg:block`}>
        <p className="mb-3 px-3 pt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">{t.workspace}</p>
        <nav className="space-y-1">{navItems.map(item => <button key={item.id} onClick={() => { setSection(item.id); setMobileMenu(false); }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${section === item.id ? "bg-slate-950 text-white" : "text-slate-600 hover:bg-slate-100"}`}><item.icon size={18} />{t.nav[item.id]}{item.id === "updates" && <span className="ml-auto rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">3</span>}</button>)}</nav>
        <div className="mt-8 rounded-2xl bg-slate-50 p-4"><div className="flex items-center gap-2 text-slate-700"><ShieldCheck size={17} /><span className="text-xs font-semibold">{t.tagline}</span></div><p className="mt-2 text-xs leading-5 text-slate-500">{t.taglineDesc}</p></div>
        <p className="absolute bottom-6 px-3 text-[10px] text-slate-400">{t.demoNotice}</p>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-medium text-blue-700">{t.greeting}</p><h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{heading}</h1><p className="mt-2 text-sm text-slate-500">{t.subs[section]}</p></div><div className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 sm:self-auto"><CalendarDays size={15} />{t.date}</div></div>

        {section === "overview" && <>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 sm:gap-4">
            <Metric label={t.metrics[0]} value="12" note={t.metricNotes[0]} icon={ShoppingBag} trend="up" />
            <Metric label={t.metrics[1]} value={String(tasks.filter(x => !x.done).length + 4)} note={t.metricNotes[1]} icon={Clock3} />
            <Metric label={t.metrics[2]} value="1" note={t.metricNotes[2]} icon={CircleAlert} trend="down" />
            <Metric label={t.metrics[3]} value="8,400 DT" note={t.metricNotes[3]} icon={Wallet} />
          </div>
          <div className="mt-6 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="text-base font-semibold">{t.attention}</h2><p className="mt-1 text-xs text-slate-500">{t.attentionSub}</p></div><button onClick={() => setSection("orders")} className="flex items-center gap-1 text-xs font-semibold text-blue-700">{t.all}<ChevronRight size={15} /></button></div>
              <div className="divide-y divide-slate-100">{orders.filter(o => o.status !== "Completed").slice(0, 4).map(order => <button key={order.id} onClick={() => setSelected(order)} className="w-full px-5 py-4 text-left transition hover:bg-slate-50"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className="text-xs font-bold text-slate-800">{order.id}</span><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${statusStyle[order.status]}`}>{t.status[order.status]}</span></div><p className="mt-1 truncate text-sm font-medium text-slate-800">{order.item} <span className="font-normal text-slate-400">· {order.client}</span></p><div className="mt-3 flex items-center gap-3"><div className="h-1.5 w-28 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{ width: order.progress + "%" }} /></div><span className="text-[11px] text-slate-500">{order.progress}%</span><span className="text-[11px] text-slate-400">{order.due}</span></div></div><ChevronRight size={17} className="mt-1 shrink-0 text-slate-300" /></div></button>)}</div>
            </section>
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between"><div><h2 className="text-base font-semibold">{t.tasksToday}</h2><p className="mt-1 text-xs text-slate-500">{t.tasksSub}</p></div><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{tasks.filter(x => !x.done).length} {t.remaining}</span></div>
              <div className="mt-4 space-y-3">{tasks.map(task => <div key={task.id} className="flex gap-3 rounded-xl border border-slate-100 p-3"><button onClick={() => completeTask(task.id)} className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${task.done ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 text-transparent hover:border-blue-500"}`} aria-label={t.markDone}><Check size={13} /></button><div className="min-w-0 flex-1"><p className={`text-sm font-medium ${task.done ? "text-slate-400 line-through" : "text-slate-800"}`}>{task.title}</p><p className="mt-1 text-xs text-slate-500">{task.order} · {task.person}</p></div>{task.urgent && !task.done && <span className="h-fit rounded-full bg-rose-50 px-2 py-1 text-[10px] font-semibold text-rose-700">{t.urgent}</span>}</div>)}</div>
              <p className="mt-4 flex items-center gap-2 text-xs text-slate-500"><CheckCircle2 size={15} className="text-emerald-600" />{t.checkHint}</p>
            </section>
          </div>
          <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><div><h2 className="text-base font-semibold">{t.recent}</h2><p className="mt-1 text-xs text-slate-500">{t.recentSub}</p></div><button onClick={() => setSection("updates")} className="text-xs font-semibold text-blue-700">{t.seeActivity}</button></div><div className="mt-4 grid gap-4 md:grid-cols-3">{t.activityData.slice(0, 3).map((item, i) => <div key={i} className="flex gap-3"><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${i === 0 ? "bg-emerald-50 text-emerald-600" : i === 1 ? "bg-blue-50 text-blue-600" : "bg-rose-50 text-rose-600"}`}>{i === 0 ? <CheckCircle2 size={17} /> : i === 1 ? <Package size={17} /> : <CircleAlert size={17} />}</span><div><p className="text-sm font-medium text-slate-800">{item[0]}</p><p className="mt-0.5 text-xs text-slate-500">{item[1]}</p><p className="mt-1 text-[11px] text-slate-400">{item[2]}</p></div></div>)}</div></section>
        </>}

        {section === "orders" && <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:px-5"><div><h2 className="font-semibold">{t.orderList}</h2><p className="mt-1 text-xs text-slate-500">{orders.length} {t.records}</p></div><div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder={t.search} className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64" /></div></div><div className="divide-y divide-slate-100">{filteredOrders.map(order => <button key={order.id} onClick={() => setSelected(order)} className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left hover:bg-slate-50 sm:px-5"><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="text-xs font-bold">{order.id}</span><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset ${statusStyle[order.status]}`}>{t.status[order.status]}</span></div><p className="mt-1 truncate text-sm font-medium">{order.item} <span className="font-normal text-slate-400">· {order.client}</span></p><div className="mt-2 flex items-center gap-2 text-xs text-slate-500"><span>{order.stage}</span><span>·</span><span>{order.progress}%</span><span className="hidden sm:inline">· {order.due}</span></div></div><ChevronRight size={18} className="shrink-0 text-slate-300" /></button>)}{filteredOrders.length === 0 && <p className="p-8 text-center text-sm text-slate-500">{t.noOrders}</p>}</div></section>}


        {section === "materials" && <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5"><p className="text-sm text-slate-500">{t.materialsSub}</p></div>
          <div className="divide-y divide-slate-100">{t.materialsData.map((row, i) => <article key={i} className="grid gap-2 px-5 py-4 sm:grid-cols-[1.2fr_0.8fr_0.7fr_1fr_1.5fr] sm:items-center">
            <div><p className="text-sm font-semibold text-slate-800">{row[0]}</p><p className="mt-1 text-xs text-slate-500">{t.materialLabels.item}</p></div>
            <div><p className="text-sm text-slate-700">{row[1]}</p><p className="mt-1 text-xs text-slate-500">{t.materialLabels.order}</p></div>
            <div><p className="text-sm text-slate-700">{row[2]}</p><p className="mt-1 text-xs text-slate-500">{t.materialLabels.quantity}</p></div>
            <div><span className="inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">{row[3]}</span></div>
            <div><p className="text-sm text-slate-600">{row[4]}</p><p className="mt-1 text-xs text-slate-500">{t.materialLabels.note}</p></div>
          </article>)}</div>
        </section>}

        {section === "tasks" && <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between gap-3"><p className="text-sm text-slate-500">{t.tasksSub}</p><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{tasks.filter(x => !x.done).length} {t.remaining}</span></div>
          <div className="space-y-3">{tasks.map(task => <article key={task.id} className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center">
            <button onClick={() => completeTask(task.id)} className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${task.done ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 text-transparent hover:border-blue-500"}`} aria-label={t.markDone}><Check size={14} /></button>
            <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-slate-800">{lang === "fr" ? ({1:"Valider les dimensions finales",2:"Confirmer la livraison des charnières",3:"Contrôler le comptoir d'accueil"}[task.id]) : task.title}</p><p className="mt-1 text-xs text-slate-500">{task.order}</p></div>
            <div className="grid grid-cols-2 gap-3 text-xs sm:min-w-[220px]"><div><p className="text-slate-400">{t.taskLabels.owner}</p><p className="mt-1 font-medium text-slate-700">{task.person}</p></div><div><p className="text-slate-400">{t.taskLabels.due}</p><p className="mt-1 font-medium text-slate-700">{lang === "fr" ? (task.due === "Today" ? "Aujourd'hui" : "Demain") : task.due}</p></div></div>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">{task.done ? t.done : task.urgent ? t.urgent : t.open}</span>
          </article>)}</div>
        </section>}

        {section === "announcements" && <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">{t.announcementsSub}</p><div className="mt-5 space-y-4">{t.announcementsData.map((a, i) => <article key={i} className="rounded-xl border border-slate-100 p-4"><div className="flex items-start gap-3"><span className="rounded-xl bg-blue-50 p-2.5 text-blue-700"><Megaphone size={18} /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">{a[0]}</h3><span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600">{a[4]}</span></div><p className="mt-1 text-xs text-slate-500">{a[1]} · {a[2]}</p><p className="mt-3 text-sm leading-6 text-slate-700">{a[3]}</p></div></div></article>)}</div></section>}

        {section === "schedule" && <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="border-b border-slate-100 p-5"><p className="text-sm text-slate-500">{t.scheduleSub}</p></div><div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-3">{t.team}</th><th className="px-5 py-3">{t.department}</th><th className="px-5 py-3">{t.assignment}</th><th className="px-5 py-3">{t.hours}</th><th className="px-5 py-3">{t.statusLabel}</th></tr></thead><tbody className="divide-y divide-slate-100">{t.schedule.map((row, i) => <tr key={i}><td className="px-5 py-4 font-semibold">{row[0]}</td><td className="px-5 py-4 text-slate-600">{row[1]}</td><td className="px-5 py-4 text-slate-600">{row[2]}</td><td className="px-5 py-4 text-slate-600">{row[3]}</td><td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${row[4] === "On leave" || row[4] === "Absent" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>{row[4]}</span></td></tr>)}</tbody></table></div></section>}

        {section === "followups" && <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">{t.followupsSub}</p><div className="mt-5 space-y-3">{t.followupData.map((f, i) => <div key={i} className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center"><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className={`text-sm font-semibold ${followupsDone[i] ? "text-slate-400 line-through" : "text-slate-800"}`}>{f[0]}</h3><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${f[4] === "Urgent" || f[4] === "Urgente" ? "bg-rose-50 text-rose-700" : f[4] === "High" || f[4] === "Élevée" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600"}`}>{f[4]}</span></div><p className="mt-1 text-xs text-slate-500">{f[1]} · {f[2]} · {f[3]}</p></div><button onClick={() => setFollowupsDone(current => current.map((v, idx) => idx === i ? !v : v))} className={`rounded-lg px-3 py-2 text-xs font-semibold ${followupsDone[i] ? "bg-emerald-50 text-emerald-700" : "bg-slate-950 text-white hover:bg-slate-800"}`}>{followupsDone[i] ? t.done : t.markDone}</button></div>)}</div></section>}

        {section === "updates" && <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">{t.subs.updates}</p><div className="mt-6 space-y-6">{t.activityData.map((item, i) => <div key={i} className="flex gap-4"><div className="flex flex-col items-center"><span className={`flex h-10 w-10 items-center justify-center rounded-xl ${i === 0 ? "bg-emerald-50 text-emerald-600" : i === 1 ? "bg-blue-50 text-blue-600" : i === 2 ? "bg-rose-50 text-rose-600" : "bg-slate-100 text-slate-600"}`}>{i === 0 ? <CheckCircle2 size={18} /> : i === 1 ? <Package size={18} /> : i === 2 ? <CircleAlert size={18} /> : <FileText size={18} />}</span>{i !== 3 && <span className="mt-2 h-8 w-px bg-slate-200" />}</div><div className="pb-2"><p className="text-sm font-semibold">{item[0]}</p><p className="mt-1 text-sm text-slate-600">{item[1]}</p><p className="mt-2 text-xs text-slate-400">{item[2]}</p></div></div>)}</div></section>}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3"><p className="text-xs text-slate-500">{t.footer}</p><span className="text-[11px] font-medium text-slate-400">{t.footerRight}</span></div>
      </main>
    </div>

    {selected && <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-4" onClick={() => setSelected(null)}><div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-6" onClick={e => e.stopPropagation()}><div className="flex items-start justify-between"><div><p className="text-xs font-bold text-blue-700">{selected.id}</p><h2 className="mt-1 text-xl font-semibold">{selected.item}</h2><p className="mt-1 text-sm text-slate-500">{selected.client}</p></div><button onClick={() => setSelected(null)} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100" aria-label="Close"><X size={20} /></button></div><div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-500">{t.progress}</p><p className="mt-1 text-xl font-semibold">{selected.progress}%</p></div><div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-500">{t.detail}</p><p className="mt-1 text-xl font-semibold">{money(selected.amount)}</p></div></div><div className="mt-5"><div className="flex justify-between text-xs"><span className="font-semibold text-slate-700">{t.current}</span><span className="text-slate-500">{selected.stage}</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{ width: selected.progress + "%" }} /></div></div><div className="mt-5 space-y-3 text-sm"><div className="flex justify-between gap-3"><span className="text-slate-500">{t.next}</span><span className="text-right font-medium">{selected.next}</span></div><div className="flex justify-between gap-3"><span className="text-slate-500">{t.responsible}</span><span className="font-medium">{selected.owner}</span></div><div className="flex justify-between gap-3"><span className="text-slate-500">{t.delivery}</span><span className="font-medium">{selected.due}</span></div><div className="flex justify-between gap-3"><span className="text-slate-500">{t.lastUpdate}</span><span className="font-medium">{selected.updated}</span></div></div><button onClick={() => setSelected(null)} className="mt-6 w-full rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">{t.close}</button></div></div>}
  </div>;
}
