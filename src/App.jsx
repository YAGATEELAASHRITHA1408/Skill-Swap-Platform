import { useState, useMemo } from "react";
import {
  ArrowLeftRight, Search, Sparkles, Pencil, Repeat, ArrowRight, Trash2, X, Check,
} from "lucide-react";

import { SEED_MEMBERS, DEFAULT_ME, AVATARS, CATEGORIES } from "./data.js";
import { matchOf, RANK, memberCategories, teachNames, initials } from "./utils.js";

import { Stat, Step } from "./components/Pieces.jsx";
import { FeaturedSwap } from "./components/FeaturedSwap.jsx";
import { MemberCard } from "./components/MemberCard.jsx";
import { SwapModal } from "./components/SwapModal.jsx";
import { ProfileModal } from "./components/ProfileModal.jsx";

export default function App() {
  const [members] = useState(SEED_MEMBERS);
  const [me, setMe] = useState(DEFAULT_ME);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [onlyMatches, setOnlyMatches] = useState(false);
  const [requests, setRequests] = useState([]);      // { id, memberId, offer, want }
  const [swapTarget, setSwapTarget] = useState(null); // member object
  const [editing, setEditing] = useState(false);
  const [toast, setToast] = useState(null);

  const requestedIds = useMemo(() => new Set(requests.map((r) => r.memberId)), [requests]);

  function flash(msg) {
    setToast(msg);
    window.clearTimeout(flash._t);
    flash._t = window.setTimeout(() => setToast(null), 2600);
  }

  // attach a live match result to every member
  const decorated = useMemo(
    () => members.map((m) => ({ ...m, match: matchOf(m, me) })),
    [members, me]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return decorated
      .filter((m) => category === "All" || memberCategories(m).has(category))
      .filter((m) => {
        if (!q) return true;
        const hay = (m.name + " " + m.location + " " + teachNames(m).join(" ") + " " + m.wants.join(" ")).toLowerCase();
        return hay.includes(q);
      })
      .filter((m) => (onlyMatches ? m.match.kind !== "none" : true))
      .sort((a, b) => (RANK[a.match.kind] - RANK[b.match.kind]) || (b.rating - a.rating));
  }, [decorated, query, category, onlyMatches]);

  const stats = useMemo(() => {
    const offered = members.reduce((n, m) => n + m.teaches.length, 0);
    const swaps = members.reduce((n, m) => n + m.swaps, 0);
    const perfect = decorated.filter((m) => m.match.kind === "perfect").length;
    return { people: members.length, offered, swaps, perfect };
  }, [members, decorated]);

  const featured = useMemo(
    () => decorated.filter((m) => m.match.kind === "perfect").sort((a, b) => b.rating - a.rating)[0] || null,
    [decorated]
  );

  function sendSwap({ memberId, offer, want }) {
    setRequests((rs) => [
      ...rs.filter((r) => r.memberId !== memberId),
      { id: "r" + Date.now(), memberId, offer, want },
    ]);
    const m = members.find((x) => x.id === memberId);
    flash(`Swap request sent to ${m.name.split(" ")[0]}`);
    setSwapTarget(null);
  }
  const cancelRequest = (id) => setRequests((rs) => rs.filter((r) => r.id !== id));

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="app">
      {/* NAV */}
      <header className="nav">
        <div className="nav-inner">
          <button className="brand" onClick={() => scrollTo("top")} aria-label="Mutual home">
            <span className="brand-mark"><ArrowLeftRight size={17} strokeWidth={2.6} /></span>
            <span className="brand-name">Mutual</span>
          </button>
          <nav className="nav-links">
            <button className="nav-link" onClick={() => scrollTo("how")}>How it works</button>
            <button className="nav-link" onClick={() => scrollTo("browse")}>Browse</button>
            <button className="nav-link" onClick={() => scrollTo("requests")}>
              Requests{requests.length ? <span className="dot">{requests.length}</span> : null}
            </button>
          </nav>
          <button className="btn btn-primary" onClick={() => setEditing(true)}>
            <Pencil size={15} /> Your skills
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><Sparkles size={13} /> No money. No subscriptions. Just trades.</p>
              <h1 className="h1">
                Teach one thing.<br />Learn <span className="u-learn">another</span>.
              </h1>
              <p className="lead">
                Mutual pairs people whose skills fit like puzzle pieces. You give an hour of
                what you're good at, you get an hour of what you've always wanted to try.
              </p>
              <div className="hero-cta">
                <button className="btn btn-primary btn-lg" onClick={() => scrollTo("browse")}>
                  Find a match <ArrowRight size={17} />
                </button>
                <button className="btn btn-ghost btn-lg" onClick={() => setEditing(true)}>
                  List your skills
                </button>
              </div>
            </div>

            <FeaturedSwap me={me} member={featured} onEdit={() => setEditing(true)} onSwap={setSwapTarget} />
          </div>
        </section>

        {/* STATS */}
        <section className="stats">
          <Stat n={stats.people + 1} label="members trading" />
          <Stat n={stats.offered} label="skills on offer" />
          <Stat n={stats.swaps} label="swaps completed" />
          <Stat n={stats.perfect} label="perfect matches for you" accent />
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="how">
          <h2 className="section-title">How a swap happens</h2>
          <div className="steps">
            <Step n="01" title="List both sides"
              body="Add what you can teach and what you'd love to learn. Both halves matter — the wants are how people find you." />
            <Step n="02" title="Find the overlap"
              body="We surface people who want what you offer and offer what you want. A double overlap is a perfect swap." />
            <Step n="03" title="Set the terms"
              body="Send a request naming your trade. Agree a time, meet up or hop on a call, and teach each other." />
          </div>
        </section>

        {/* BROWSE */}
        <section id="browse" className="browse">
          <div className="browse-head">
            <h2 className="section-title">Browse the exchange</h2>
            <p className="section-sub">
              {onlyMatches
                ? "Showing people who can swap with you."
                : "Everyone teaching right now. Your matches float to the top."}
            </p>
          </div>

          <div className="toolbar">
            <div className="search">
              <Search size={17} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a skill, name, or city…"
                aria-label="Search"
              />
              {query && (
                <button className="search-clear" onClick={() => setQuery("")} aria-label="Clear search">
                  <X size={15} />
                </button>
              )}
            </div>
            <button
              className={"match-toggle" + (onlyMatches ? " on" : "")}
              onClick={() => setOnlyMatches((v) => !v)}
              aria-pressed={onlyMatches}
            >
              <Repeat size={15} /> My matches only
            </button>
          </div>

          <div className="chips" role="tablist" aria-label="Categories">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                className={"chip" + (category === c ? " active" : "")}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <p className="empty-title">No one here yet for that.</p>
              <p className="empty-body">
                Try a broader search, switch off the match filter, or add the skill to your
                wishlist so people teaching it can find you.
              </p>
              <button className="btn btn-primary" onClick={() => { setQuery(""); setCategory("All"); setOnlyMatches(false); }}>
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid">
              {filtered.map((m, i) => (
                <MemberCard
                  key={m.id}
                  member={m}
                  index={i}
                  requested={requestedIds.has(m.id)}
                  onSwap={() => setSwapTarget(m)}
                />
              ))}
            </div>
          )}
        </section>

        {/* REQUESTS */}
        <section id="requests" className="requests">
          <h2 className="section-title">Your swap requests</h2>
          {requests.length === 0 ? (
            <p className="section-sub">
              Nothing sent yet. When you request a swap it shows up here so you can track it.
            </p>
          ) : (
            <ul className="req-list">
              {requests.map((r) => {
                const m = members.find((x) => x.id === r.memberId);
                if (!m) return null;
                return (
                  <li key={r.id} className="req-row">
                    <span className="req-avatar" style={{ background: AVATARS[members.indexOf(m) % AVATARS.length] }}>
                      {initials(m.name)}
                    </span>
                    <div className="req-body">
                      <p className="req-name">{m.name} <span className="req-status">· pending</span></p>
                      <p className="req-trade">
                        <span className="mono tag-teach">You teach {r.offer}</span>
                        <ArrowLeftRight size={13} className="req-arrow" />
                        <span className="mono tag-learn">They teach {r.want}</span>
                      </p>
                    </div>
                    <button className="req-cancel" onClick={() => cancelRequest(r.id)} aria-label="Cancel request">
                      <Trash2 size={16} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span className="brand">
            <span className="brand-mark sm"><ArrowLeftRight size={14} strokeWidth={2.6} /></span>
            <span className="brand-name">Mutual</span>
          </span>
          <span className="footer-note">A fairer way to learn — one trade at a time.</span>
        </div>
      </footer>

      {/* MODALS + TOAST */}
      {swapTarget && (
        <SwapModal me={me} member={swapTarget} onClose={() => setSwapTarget(null)} onSend={sendSwap} />
      )}
      {editing && (
        <ProfileModal
          me={me}
          onClose={() => setEditing(false)}
          onSave={(next) => { setMe(next); setEditing(false); flash("Your skills are updated"); }}
        />
      )}
      {toast && (
        <div className="toast" role="status"><Check size={15} /> {toast}</div>
      )}
    </div>
  );
}
