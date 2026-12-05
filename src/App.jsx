
import { useEffect, useMemo, useState } from "react";

const initialSessions = [
  {
    id: 1,
    subject: "Computer Science",
    topic: "Introduction to Data Structures",
    date: "Dec 08, 2026",
    time: "09:00 AM",
    duration: "60 min",
    color: "violet",
    items: [
      { id: 1, name: "Live Book", detail: "Lesson material and slides", done: true, updated: false, reviewedAt: "Dec 5, 2026", updatedAt: null },
      { id: 2, name: "Assignment", detail: "Practice questions", done: true, updated: false, reviewedAt: "Dec 5, 2026", updatedAt: null },
      { id: 3, name: "Mentor Assessment", detail: "Assessment rubric", done: true, updated: false, reviewedAt: "Dec 5, 2026", updatedAt: null },
    ],
  },
  {
    id: 2,
    subject: "Mathematics",
    topic: "Linear Algebra",
    date: "Dec 08, 2026",
    time: "11:30 AM",
    duration: "60 min",
    color: "blue",
    items: [
      { id: 1, name: "Live Book", detail: "Chapter 4 learning material", done: true, updated: false, reviewedAt: "Dec 5, 2026", updatedAt: null },
      { id: 2, name: "Assignment", detail: "Updated practice worksheet", done: false, updated: false, reviewedAt: null, updatedAt: null },
      { id: 3, name: "Mentor Assessment", detail: "Evaluation questions", done: true, updated: false, reviewedAt: "Dec 5, 2026", updatedAt: null },
    ],
  },
  {
    id: 3,
    subject: "Web Development",
    topic: "React Fundamentals",
    date: "Dec 09, 2026",
    time: "10:00 AM",
    duration: "90 min",
    color: "emerald",
    items: [
      { id: 1, name: "Live Book", detail: "React components and hooks", done: true, updated: false, reviewedAt: "Dec 5, 2026", updatedAt: null },
      { id: 2, name: "Assignment", detail: "Build a React application", done: false, updated: false, reviewedAt: null, updatedAt: null },
      { id: 3, name: "Mentor Assessment", detail: "Practical evaluation", done: false, updated: false, reviewedAt: null, updatedAt: null },
    ],
  },
  {
    id: 4,
    subject: "Database Management",
    topic: "SQL and Normalization",
    date: "Dec 10, 2026",
    time: "02:00 PM",
    duration: "60 min",
    color: "amber",
    items: [
      { id: 1, name: "Live Book", detail: "SQL fundamentals", done: true, updated: false, reviewedAt: "Dec 5, 2026", updatedAt: null },
      { id: 2, name: "Assignment", detail: "SQL queries exercise", done: true, updated: false, reviewedAt: "Dec 5, 2026", updatedAt: null },
      { id: 3, name: "Mentor Assessment", detail: "Assessment preparation", done: true, updated: false, reviewedAt: "Dec 5, 2026", updatedAt: null },
    ],
  },
];

const navigation = [
  { name: "Overview", icon: "▦" },
  { name: "My Sessions", icon: "▤" },
  { name: "Action Required", icon: "⚑" },
];

const colorStyles = {
  violet: "bg-violet-100 text-violet-700",
  blue: "bg-blue-100 text-blue-700",
  emerald: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
};

function getProgress(session) {
  return Math.round(
    (session.items.filter((item) => item.done).length /
      session.items.length) *
      100
  );
}

function getStatus(session) {
  const progress = getProgress(session);
  if (progress === 100) return "Ready";
  if (progress === 0) return "Not started";
  return "In progress";
}

function Sidebar({ activePage, setActivePage, sessions }) {
  const actionCount = sessions.filter(
    (s) => s.items.some((item) => !item.done)
  ).length;

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200 bg-white lg:flex">
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-7">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-xl font-bold text-white">
          P
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            PrepFlow
          </h1>
          <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
            Mentor workspace
          </p>
        </div>
      </div>

      <div className="px-5 pt-8">
        <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-400">
          Workspace
        </p>

        <div className="space-y-2">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                activePage === item.name
                  ? "bg-violet-50 text-violet-700"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <span className="flex items-center gap-3">
                <span className="text-lg">{item.icon}</span>
                {item.name}
              </span>
              {item.name === "Action Required" && actionCount > 0 && (
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-600">
                  {actionCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto p-5">
        <div className="rounded-2xl bg-slate-900 p-5 text-white">
          <div className="mb-3 text-xl">✦</div>
          <p className="text-sm font-semibold">Stay session-ready</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Review your preparation before every upcoming session.
          </p>
        </div>

        <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">
            AK
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">Alex Kumar</p>
            <p className="text-xs text-slate-400">Mentor</p>
          </div>
          <span className="ml-auto text-slate-400">···</span>
        </div>
      </div>
    </aside>
  );
}

function NotificationCenter({ sessions, onReviewSession, onClose }) {
  const changedResources = sessions.flatMap((session) =>
    session.items
      .filter((item) => item.updated)
      .map((item) => ({
        id: `${session.id}-${item.id}`,
        sessionId: session.id,
        topic: session.topic,
        subject: session.subject,
        itemName: item.name,
        updatedAt: item.updatedAt,
      }))
  );

  const pendingSessions = sessions.filter((session) =>
    session.items.some((item) => !item.done && !item.updated)
  );

  return (
    <div className="absolute right-0 top-14 z-[70] w-[min(92vw,420px)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
      <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Notifications</h3>
          <p className="mt-1 text-xs text-slate-500">
            Updates that may affect your session readiness
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close notifications"
          className="rounded-lg px-2 py-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          ✕
        </button>
      </div>

      <div className="max-h-[60vh] overflow-y-auto p-3">
        {changedResources.length > 0 ? (
          <div>
            <p className="px-2 pb-2 pt-1 text-[11px] font-bold uppercase tracking-wider text-rose-600">
              Content updates · {changedResources.length}
            </p>
            <div className="space-y-2">
              {changedResources.map((notice) => (
                <button
                  key={notice.id}
                  onClick={() => onReviewSession(notice.sessionId)}
                  className="flex w-full items-start gap-3 rounded-xl border border-rose-100 bg-rose-50/70 p-3 text-left transition hover:bg-rose-50"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-100 font-bold text-rose-700">
                    ↻
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-slate-900">
                      {notice.itemName} was updated
                    </span>
                    <span className="mt-1 block text-xs text-slate-600">
                      {notice.topic} · {notice.subject}
                    </span>
                    <span className="mt-1 block text-[11px] text-rose-700">
                      Review this resource before the session
                      {notice.updatedAt ? ` · ${notice.updatedAt}` : ""}
                    </span>
                  </span>
                  <span className="pt-1 text-xs font-bold text-rose-700">→</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-emerald-50 px-4 py-5 text-center">
            <div className="text-2xl text-emerald-600">✓</div>
            <p className="mt-2 text-sm font-bold text-emerald-900">No content updates</p>
            <p className="mt-1 text-xs text-emerald-800">
              You're all clear on changed learning materials.
            </p>
          </div>
        )}

        {pendingSessions.length > 0 && (
          <div className="mt-4">
            <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-amber-700">
              Preparation reminders · {pendingSessions.length}
            </p>
            <div className="space-y-2">
              {pendingSessions.map((session) => {
                const pendingCount = session.items.filter(
                  (item) => !item.done && !item.updated
                ).length;
                return (
                  <button
                    key={session.id}
                    onClick={() => onReviewSession(session.id)}
                    className="flex w-full items-center gap-3 rounded-xl border border-amber-100 bg-amber-50/60 p-3 text-left transition hover:bg-amber-50"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 font-bold text-amber-700">
                      !
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-slate-900">
                        {session.topic}
                      </span>
                      <span className="mt-1 block text-xs text-slate-600">
                        {pendingCount} preparation {pendingCount === 1 ? "task" : "tasks"} still pending
                      </span>
                    </span>
                    <span className="text-xs font-bold text-amber-700">Review →</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-slate-100 bg-slate-50 px-5 py-3">
        <p className="text-[11px] text-slate-500">
          Demo notifications are generated from the prototype's session data.
        </p>
      </div>
    </div>
  );
}

function Header({
  activePage,
  search,
  setSearch,
  sessions,
  notificationsOpen,
  setNotificationsOpen,
  onReviewSession,
}) {
  const updateCount = sessions.reduce(
    (total, session) =>
      total + session.items.filter((item) => item.updated).length,
    0
  );

  return (
    <header className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 sm:flex-row sm:items-center sm:px-8">
      <div>
        <p className="text-xs text-slate-400">Workspace / {activePage}</p>
        <h2 className="mt-1 text-lg font-bold text-slate-900">{activePage}</h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative w-full sm:w-64">
          <span className="absolute left-3 top-2.5 text-slate-400">⌕</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sessions..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-violet-400 focus:bg-white"
          />
        </div>

        <div className="relative">
          <button
            onClick={() => setNotificationsOpen((open) => !open)}
            aria-label="Open notifications"
            aria-expanded={notificationsOpen}
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-xl transition ${
              notificationsOpen
                ? "border-violet-200 bg-violet-50 text-violet-700"
                : "border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            ♧
            {updateCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-rose-500 px-1 text-[10px] font-bold text-white">
                {updateCount}
              </span>
            )}
          </button>

          {notificationsOpen && (
            <NotificationCenter
              sessions={sessions}
              onReviewSession={onReviewSession}
              onClose={() => setNotificationsOpen(false)}
            />
          )}
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
          AK
        </div>
      </div>
    </header>
  );
}

function StatCard({ label, value, description, icon, iconStyle }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${iconStyle}`}>
          {icon}
        </div>
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Ready: "bg-emerald-50 text-emerald-700",
    "In progress": "bg-amber-50 text-amber-700",
    "Not started": "bg-slate-100 text-slate-600",
  };

  return (
    <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${styles[status]}`}>
      <span className="mr-1">●</span>
      {status}
    </span>
  );
}

function SessionCard({ session, onOpen }) {
  const progress = getProgress(session);
  const status = getStatus(session);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-violet-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-lg ${colorStyles[session.color]}`}>
          ◈
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {session.subject}
        </p>
        {session.items.some((item) => item.updated) && (
          <span className="rounded-full bg-rose-50 px-2 py-1 text-[10px] font-bold text-rose-600">
            CONTENT UPDATED
          </span>
        )}
      </div>
      <h3 className="mt-1 text-lg font-bold text-slate-900">
        {session.topic}
      </h3>

      <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">
        <span>▦ {session.date}</span>
        <span>◷ {session.time}</span>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex justify-between text-xs">
          <span className="font-medium text-slate-500">Preparation progress</span>
          <span className="font-bold text-slate-800">{progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              progress === 100 ? "bg-emerald-500" : "bg-violet-600"
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs text-slate-400">
          {session.items.filter((i) => i.done).length}/3 tasks completed
        </span>
        <button
          onClick={() => onOpen(session)}
          className="rounded-lg px-3 py-2 text-xs font-bold text-violet-700 transition hover:bg-violet-50"
        >
          Review session →
        </button>
      </div>
    </div>
  );
}

function SessionModal({ session, onClose, onToggle }) {
  if (!session) return null;

  const progress = getProgress(session);
  const status = getStatus(session);
  const completedItems = session.items.filter((item) => item.done).length;
  const updatedItems = session.items.filter((item) => item.updated);
  const latestReview = session.items
    .map((item) => item.reviewedAt)
    .filter(Boolean)
    .slice(-1)[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-600">
              Session workspace
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
              {session.topic}
            </h2>
            <p className="mt-2 text-sm font-medium text-slate-600">{session.subject}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close session details"
            className="shrink-0 rounded-xl bg-slate-100 px-3 py-2 text-slate-600 transition hover:bg-slate-200"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Session date</p>
            <p className="mt-2 text-sm font-bold text-slate-900">{session.date}</p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Start time</p>
            <p className="mt-2 text-sm font-bold text-slate-900">{session.time}</p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Duration</p>
            <p className="mt-2 text-sm font-bold text-slate-900">{session.duration}</p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Tasks ready</p>
            <p className="mt-2 text-sm font-bold text-slate-900">
              {completedItems} of {session.items.length}
            </p>
          </div>
        </div>

        {updatedItems.length > 0 && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-lg text-rose-700">
              !
            </div>
            <div>
              <p className="text-sm font-bold text-rose-900">
                {updatedItems.length === 1
                  ? `${updatedItems[0].name} changed after your last review`
                  : `${updatedItems.length} preparation items have changed`}
              </p>
              <p className="mt-1 text-sm leading-5 text-rose-800">
                Your previous preparation status is no longer current. Review the
                highlighted item{updatedItems.length > 1 ? "s" : ""} and mark
                {updatedItems.length > 1 ? " them" : " it"} ready again.
              </p>
            </div>
          </div>
        )}

        <section className="mt-7 rounded-2xl border border-slate-200 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Preparation summary</h3>
              <p className="mt-1 text-sm text-slate-500">
                {completedItems} of {session.items.length} tasks completed
              </p>
            </div>
            <StatusBadge status={status} />
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                progress === 100 ? "bg-emerald-500" : "bg-violet-600"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-500">Overall readiness</span>
            <span className="font-bold text-slate-800">{progress}%</span>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            {latestReview
              ? `Latest recorded review: ${latestReview}`
              : "No preparation items have been reviewed yet."}
          </p>
        </section>

        <section className="mt-7">
          <div className="mb-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Preparation checklist</h3>
              <p className="mt-1 text-sm text-slate-500">
                Review each resource before the session begins.
              </p>
            </div>
            <p className="text-xs font-semibold text-slate-500">
              {session.items.length} required items
            </p>
          </div>

          <div className="space-y-3">
            {session.items.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 transition sm:p-5 ${
                  item.updated
                    ? "border-rose-200 bg-rose-50/70"
                    : item.done
                      ? "border-emerald-100 bg-emerald-50/40"
                      : "border-amber-200 bg-amber-50/50"
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base font-bold ${
                        item.updated
                          ? "bg-rose-100 text-rose-700"
                          : item.done
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {item.updated ? "↻" : item.done ? "✓" : "!"}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-base font-bold text-slate-900">{item.name}</p>
                        {item.updated && (
                          <span className="rounded-full bg-rose-100 px-2.5 py-1 text-[10px] font-bold tracking-wide text-rose-700">
                            UPDATED
                          </span>
                        )}
                        {!item.updated && item.done && (
                          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold tracking-wide text-emerald-700">
                            READY
                          </span>
                        )}
                        {!item.updated && !item.done && (
                          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold tracking-wide text-amber-800">
                            PENDING
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm leading-5 text-slate-600">{item.detail}</p>
                      {item.updated && (
                        <p className="mt-2 text-sm font-medium leading-5 text-rose-800">
                          This resource changed after your last review. Revisit the
                          material before marking it ready.
                        </p>
                      )}
                      <p className="mt-2 text-xs font-medium text-slate-500">
                        {item.reviewedAt
                          ? `Last reviewed: ${item.reviewedAt}`
                          : "Not reviewed yet"}
                        {item.updatedAt ? ` · Content updated: ${item.updatedAt}` : ""}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => onToggle(session.id, item.id)}
                    className={`w-full shrink-0 rounded-xl px-4 py-3 text-sm font-bold transition sm:w-auto ${
                      item.done
                        ? "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                        : item.updated
                          ? "bg-rose-600 text-white hover:bg-rose-700"
                          : "bg-violet-600 text-white hover:bg-violet-700"
                    }`}
                  >
                    {item.done
                      ? "Undo"
                      : item.updated
                        ? "Review & mark ready"
                        : "Mark ready"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-slate-500">
            Preparation status is saved automatically on this device.
          </p>
          <button
            onClick={onClose}
            className="rounded-xl bg-slate-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [sessions, setSessions] = useState(() => {
    try {
      const saved = localStorage.getItem("prepflow-sessions");
      return saved ? JSON.parse(saved) : initialSessions;
    } catch {
      return initialSessions;
    }
  });
  const [activePage, setActivePage] = useState("Overview");
  const [search, setSearch] = useState("");
  const [selectedSession, setSelectedSession] = useState(null);
  const [toast, setToast] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [sessionFilter, setSessionFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("prepflow-sessions", JSON.stringify(sessions));
  }, [sessions]);

  const readyCount = sessions.filter((s) => getProgress(s) === 100).length;
  const actionCount = sessions.reduce(
    (total, session) => total + session.items.filter((item) => !item.done).length,
    0
  );

  const filteredSessions = useMemo(() => {
    return sessions.filter((session) =>
      `${session.subject} ${session.topic}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [sessions, search]);

  const actionSessions = filteredSessions.filter(
    (s) => s.items.some((item) => !item.done)
  );

  const sessionsByFilter = filteredSessions.filter((session) => {
    const hasUpdate = session.items.some((item) => item.updated);
    const progress = getProgress(session);
    if (sessionFilter === "Ready") return progress === 100;
    if (sessionFilter === "Needs Attention") return hasUpdate;
    if (sessionFilter === "In Progress") return progress < 100 && !hasUpdate;
    return true;
  });

  const sessionFilterOptions = [
    { label: "All", count: filteredSessions.length },
    { label: "Ready", count: filteredSessions.filter((s) => getProgress(s) === 100).length },
    { label: "In Progress", count: filteredSessions.filter((s) => getProgress(s) < 100 && !s.items.some((item) => item.updated)).length },
    { label: "Needs Attention", count: filteredSessions.filter((s) => s.items.some((item) => item.updated)).length },
  ];

  const updateToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };

  const openSession = (session) => {
    setSelectedSession(session);
  };

  const reviewSessionById = (sessionId) => {
    const session = sessions.find((item) => item.id === sessionId);
    if (session) {
      setSelectedSession(session);
      setNotificationsOpen(false);
    }
  };

  const toggleItem = (sessionId, itemId) => {
    setSessions((previous) =>
      previous.map((session) =>
        session.id === sessionId
          ? {
              ...session,
              items: session.items.map((item) =>
                item.id === itemId
                  ? {
                      ...item,
                      done: !item.done,
                      updated: item.done ? item.updated : false,
                      reviewedAt: item.done ? item.reviewedAt : new Date().toLocaleString(),
                      updatedAt: item.done ? item.updatedAt : null,
                    }
                  : item
              ),
            }
          : session
      )
    );

    setSelectedSession((previous) => {
      if (!previous || previous.id !== sessionId) return previous;
      return {
        ...previous,
        items: previous.items.map((item) =>
          item.id === itemId
            ? {
                      ...item,
                      done: !item.done,
                      updated: item.done ? item.updated : false,
                      reviewedAt: item.done ? item.reviewedAt : new Date().toLocaleString(),
                      updatedAt: item.done ? item.updatedAt : null,
                    }
            : item
        ),
      };
    });
  };

  const simulateUpdate = () => {
    const target = sessions.find((s) =>
      s.items.every((item) => item.done)
    );

    if (!target) {
      updateToast("No fully prepared session available to update.");
      return;
    }

    setSessions((previous) =>
      previous.map((session) =>
        session.id === target.id
          ? {
              ...session,
              items: session.items.map((item) =>
                item.id === 2 ? { ...item, done: false, updated: true, updatedAt: new Date().toLocaleString() } : item
              ),
            }
          : session
      )
    );

    updateToast(`Content changed! ${target.topic} needs another review.`);
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-slate-900">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        sessions={sessions}
      />

      <div className="min-h-screen lg:pl-64">
        <Header
          activePage={activePage}
          search={search}
          setSearch={setSearch}
          sessions={sessions}
          notificationsOpen={notificationsOpen}
          setNotificationsOpen={setNotificationsOpen}
          onReviewSession={reviewSessionById}
        />

        <nav className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-5 py-3 lg:hidden">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => setActivePage(item.name)}
              className={`shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                activePage === item.name
                  ? "bg-violet-100 text-violet-700"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              {item.name}
              {item.name === "Action Required" && actionCount > 0 && (
                <span className="ml-2 rounded-full bg-rose-100 px-1.5 py-0.5 text-rose-600">
                  {actionCount}
                </span>
              )}
            </button>
          ))}
        </nav>

        <main className="w-full max-w-none px-5 py-8 sm:px-8 lg:px-10 xl:px-12 sm:py-10">
          {activePage === "Overview" && (
            <>
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                <div>
                  <p className="text-sm font-medium text-violet-600">
                    Saturday, December 5, 2026
                  </p>
                  <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    Good morning, Alex <span>✦</span>
                  </h1>
                  <p className="mt-2 text-sm text-slate-600">
                    Here's your preparation overview. Let's get you session-ready.
                  </p>
                </div>

                <button
                  onClick={simulateUpdate}
                  className="rounded-xl border border-violet-200 bg-white px-5 py-3 text-sm font-semibold text-violet-700 shadow-sm transition hover:bg-violet-50"
                >
                  ↻ Simulate content update
                </button>
              </div>

              <div className="mt-9 grid gap-5 sm:grid-cols-2 2xl:grid-cols-4 xl:grid-cols-4">
                <StatCard
                  label="Upcoming sessions"
                  value={sessions.length}
                  description="Across all subjects"
                  icon="▦"
                  iconStyle="bg-blue-50 text-blue-600"
                />
                <StatCard
                  label="Fully prepared"
                  value={readyCount}
                  description="All tasks completed"
                  icon="✓"
                  iconStyle="bg-emerald-50 text-emerald-600"
                />
                <StatCard
                  label="Needs attention"
                  value={actionCount}
                  description="Tasks waiting for review"
                  icon="!"
                  iconStyle="bg-amber-50 text-amber-600"
                />
                <StatCard
                  label="Preparation rate"
                  value={`${Math.round(
                    sessions.reduce((sum, s) => sum + getProgress(s), 0) /
                      sessions.length
                  )}%`}
                  description="Overall session readiness"
                  icon="↗"
                  iconStyle="bg-violet-50 text-violet-600"
                />
              </div>

              <section className="mt-12">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Upcoming sessions
                    </h2>
                    <p className="mt-1 text-sm text-slate-400">
                      Keep track of everything before your next class.
                    </p>
                  </div>
                  <button
                    onClick={() => setActivePage("My Sessions")}
                    className="text-sm font-semibold text-violet-700 hover:text-violet-900"
                  >
                    View all →
                  </button>
                </div>

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {filteredSessions.slice(0, 3).map((session) => (
                    <SessionCard
                      key={session.id}
                      session={session}
                      onOpen={openSession}
                    />
                  ))}
                </div>
              </section>

              <section className="mt-9 rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-bold text-slate-900">
                      Preparation overview
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Your overall readiness across all upcoming sessions
                    </p>
                  </div>
                  <span className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-bold text-violet-700">
                    {readyCount} of {sessions.length} sessions ready
                  </span>
                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-violet-600 transition-all duration-500"
                    style={{ width: `${(readyCount / sessions.length) * 100}%` }}
                  />
                </div>
              </section>
            </>
          )}

          {activePage === "My Sessions" && (
            <>
              <div className="mb-7">
                <h1 className="text-3xl font-bold">My Sessions</h1>
                <p className="mt-2 text-sm text-slate-600">
                  Manage your upcoming classes and preparation checklists.
                </p>
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {sessionFilterOptions.map((option) => (
                  <button
                    key={option.label}
                    onClick={() => setSessionFilter(option.label)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      sessionFilter === option.label
                        ? "bg-violet-600 text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
                    }`}
                  >
                    {option.label}
                    <span className={`rounded-full px-2 py-0.5 text-xs ${
                      sessionFilter === option.label
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}>
                      {option.count}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  Showing {sessionsByFilter.length} of {filteredSessions.length} sessions
                </p>
                {sessionFilter !== "All" && (
                  <button
                    onClick={() => setSessionFilter("All")}
                    className="text-sm font-semibold text-violet-700 hover:text-violet-900"
                  >
                    Clear filter
                  </button>
                )}
              </div>

              {sessionsByFilter.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {sessionsByFilter.map((session) => (
                    <SessionCard
                      key={session.id}
                      session={session}
                      onOpen={openSession}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                  <div className="text-3xl text-slate-300">⌕</div>
                  <h3 className="mt-3 text-lg font-bold text-slate-800">
                    No sessions found
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {filteredSessions.length === 0
                      ? "No sessions match your search."
                      : `There are no sessions in the ${sessionFilter.toLowerCase()} category.`}
                  </p>
                  <button
                    onClick={() => setSessionFilter("All")}
                    className="mt-4 rounded-lg px-4 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50"
                  >
                    Show all sessions
                  </button>
                </div>
              )}
            </>
          )}

          {activePage === "Action Required" && (
            <>
              <div className="mb-7">
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-bold">Action Required</h1>
                  <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-600">
                    {actionCount} tasks pending
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  These preparation tasks are incomplete or have changed since your last review.
                </p>
              </div>

              <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <span className="text-xl text-amber-600">!</span>
                <div>
                  <p className="text-sm font-bold text-amber-900">
                    Don't miss an update
                  </p>
                  <p className="mt-1 text-xs leading-5 text-amber-800">
                    Incomplete or changed learning materials can affect your session readiness. Review each pending item before class.
                  </p>
                </div>
              </div>

              {actionSessions.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {actionSessions.map((session) => (
                    <SessionCard
                      key={session.id}
                      session={session}
                      onOpen={openSession}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-emerald-200 bg-white p-12 text-center">
                  <div className="text-4xl text-emerald-500">✓</div>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    All caught up!
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    There are no pending preparation tasks.
                  </p>
                </div>
              )}
            </>
          )}
        </main>

        <footer className="border-t border-slate-200 px-8 py-6 text-center text-xs text-slate-500">
          PrepFlow · Mentor Workspace · Stay prepared, teach better.
        </footer>
      </div>

      {selectedSession && (
        <SessionModal
          session={sessions.find((s) => s.id === selectedSession.id)}
          onClose={() => setSelectedSession(null)}
          onToggle={toggleItem}
        />
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[60] w-[90%] max-w-md -translate-x-1/2 rounded-xl bg-slate-900 px-5 py-4 text-sm font-medium text-white shadow-2xl">
          <span className="mr-2 text-emerald-400">✓</span>
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
