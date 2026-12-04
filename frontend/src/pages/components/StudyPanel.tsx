import { useState } from "react";
import { Cards, Chevron, Sparkle } from "./Icons";

const tabs = ["Summary", "Flashcards", "Tutor"] as const;
type Tab = (typeof tabs)[number];

const emptyText: Record<Exclude<Tab, "Summary">, string> = {
    Flashcards: "Flashcards made from your note will show up here.",
    Tutor: "Ask questions about your note and get help studying it.",
};

export function StudyPanel(){
    const [tab, setTab] = useState<Tab>("Summary");

    return <aside className="study-panel panel">
        <div className="panel-tabs" role="tablist">
            {tabs.map((t) => (
                <button
                    key={t}
                    role="tab"
                    aria-selected={tab === t}
                    className={tab === t ? "panel-tab active" : "panel-tab"}
                    onClick={() => setTab(t)}
                >
                    {t}
                </button>
            ))}
        </div>

        {tab === "Summary" ? (
            <div className="panel-body">
                <div className="panel-heading">
                    <span className="panel-icon"><Sparkle size={20} /></span>
                    <div>
                        <p className="eyebrow">Quick overview</p>
                        <h3>Key takeaways</h3>
                    </div>
                </div>
                {/* TODO: replace with the real generated summary */}
                <p className="panel-text">
                    Write a few lines in your note, then tap “Study this” and your summary will show up here.
                </p>

                <hr className="panel-rule" />

                <p className="eyebrow">Remember this</p>
                <ol className="remember-list">
                    {[1, 2, 3].map((n) => (
                        <li key={n}>
                            <span className="remember-num">{n}</span>
                            <span className="skeleton" style={{ width: `${95 - n * 15}%` }} />
                        </li>
                    ))}
                </ol>

                <button className="practice-btn" onClick={() => setTab("Flashcards")}>
                    <Cards size={18} />
                    <span>Practice with flashcards</span>
                    <Chevron />
                </button>
            </div>
        ) : (
            <div className="panel-body panel-empty">
                <span className="panel-icon"><Sparkle size={20} /></span>
                <h3>{tab}</h3>
                <p className="panel-text">{emptyText[tab]}</p>
            </div>
        )}
    </aside>
}