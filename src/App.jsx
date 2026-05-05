import { useState } from "react";

// ─── Données ────────────────────────────────────────────────────────────────

const JOURS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const DATES = [16, 17, 18, 19, 20, 21, 22];

const AGENDA_ITEMS = [
  { time: "8h00",  title: "Yoga du matin",          categorie: "bien-être", color: "#a8c5a0", icon: "🧘‍♀️", duree: "45 min" },
  { time: "10h30", title: "Consultation Dr. Priya",  categorie: "santé",    color: "#f4a7b9", icon: "🩺",  duree: "1 h",   tag: "Rendez-vous" },
  { time: "12h00", title: "Déjeuner avec Amara",     categorie: "social",   color: "#f0c4a0", icon: "🍱",  duree: "1h30" },
  { time: "15h00", title: "Présentation au travail", categorie: "travail",  color: "#b8c9e8", icon: "💼",  duree: "2 h" },
  { time: "18h00", title: "Promenade du soir",       categorie: "bien-être",color: "#a8c5a0", icon: "🌸",  duree: "30 min" },
  { time: "20h00", title: "Dîner : Tom Kha",         categorie: "repas",    color: "#e8c5a0", icon: "🥘",  duree: "Dîner" },
];

const REPAS_SEMAINE = [
  { jour: "Lun", repas: "Crêpes",    emoji: "🥞", color: "#f4e4a0" },
  { jour: "Mar", repas: "Riz & Curry",emoji: "🍛", color: "#f0c4a0" },
  { jour: "Mer", repas: "Tom Kha",   emoji: "🥘", color: "#e8c5a0", actif: true },
  { jour: "Jeu", repas: "Sushis",    emoji: "🍱", color: "#d4e8c0" },
  { jour: "Ven", repas: "Pâtes",     emoji: "🍝", color: "#d0c8f0" },
];

const NAV_ITEMS = [
  { icon: "🏠", label: "Accueil" },
  { icon: "📅", label: "Agenda" },
  { icon: "🍽️", label: "Repas" },
  { icon: "🔔", label: "Rappels" },
  { icon: "⚙️", label: "Réglages" },
];

const ADD_OPTIONS = [
  { icon: "📅", label: "Nouveau rendez-vous" },
  { icon: "💊", label: "Rappel médicament" },
  { icon: "🍽️", label: "Planifier un repas" },
  { icon: "🎂", label: "Anniversaire" },
  { icon: "✏️", label: "Note rapide" },
];

// ─── Tokens de style partagés ────────────────────────────────────────────────

const glass = {
  background: "rgba(255,255,255,0.75)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.9)",
};

const cardRadius = "24px";
const sectionPadding = "20px 24px 0";

// ════════════════════════════════════════════════════════════════════════════
// 1. SakuraBackground
// ════════════════════════════════════════════════════════════════════════════

const PETALS = [
  { top: "5%",  left: "8%",  size: 40, opacity: 0.12, rotate: 15 },
  { top: "12%", right: "6%", size: 28, opacity: 0.10, rotate: -20 },
  { top: "30%", left: "3%",  size: 22, opacity: 0.08, rotate: 35 },
  { top: "45%", right: "4%", size: 32, opacity: 0.10, rotate: -10 },
  { top: "65%", left: "6%",  size: 20, opacity: 0.08, rotate: 50 },
  { top: "78%", right: "8%", size: 26, opacity: 0.10, rotate: -35 },
  { top: "88%", left: "15%", size: 18, opacity: 0.07, rotate: 20 },
  { top: "20%", left: "45%", size: 14, opacity: 0.06, rotate: 45 },
  { top: "55%", left: "40%", size: 16, opacity: 0.06, rotate: -25 },
];

function SakuraBackground() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {PETALS.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: p.top, left: p.left, right: p.right,
            width: p.size, height: p.size,
            opacity: p.opacity,
            transform: `rotate(${p.rotate}deg)`,
          }}
        >
          <svg viewBox="0 0 50 50" fill="none">
            <path d="M25 5C25 5 20 18 25 27C30 18 25 5 25 5Z"          fill="#b43b4a"/>
            <path d="M25 45C25 45 20 32 25 23C30 32 25 45 25 45Z"       fill="#b43b4a"/>
            <path d="M5 25C5 25 18 20 27 25C18 30 5 25 5 25Z"           fill="#b43b4a"/>
            <path d="M45 25C45 25 32 20 23 25C32 30 45 25 45 25Z"       fill="#b43b4a"/>
            <path d="M10 10C10 10 18 20 20 27C13 25 7 17 10 10Z"        fill="#b43b4a"/>
            <path d="M40 40C40 40 32 30 30 23C37 25 43 33 40 40Z"       fill="#b43b4a"/>
            <path d="M40 10C40 10 32 20 30 27C37 25 43 17 40 10Z"       fill="#b43b4a"/>
            <path d="M10 40C10 40 18 30 20 23C13 25 7 33 10 40Z"        fill="#b43b4a"/>
            <circle cx="25" cy="25" r="5" fill="#e8849a"/>
          </svg>
        </div>
      ))}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// 2. HeaderCard
// ════════════════════════════════════════════════════════════════════════════

function HeaderCard({ dateFormatee }) {
  return (
    <div style={{ padding: "18px 24px 0" }}>
      <div style={{
        ...glass,
        background: "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(255,240,248,0.9) 100%)",
        borderRadius: "28px",
        padding: "24px 24px 20px",
        boxShadow: "0 8px 32px rgba(180,59,74,0.08), 0 2px 8px rgba(0,0,0,0.04)",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Décoration fond */}
        <div style={{
          position: "absolute", top: -20, right: -20,
          width: 100, height: 100,
          background: "radial-gradient(circle, rgba(244,167,185,0.3) 0%, transparent 70%)",
          borderRadius: "50%",
        }}/>
        <div style={{
          position: "absolute", bottom: -15, left: 10,
          width: 70, height: 70,
          background: "radial-gradient(circle, rgba(168,197,160,0.25) 0%, transparent 70%)",
          borderRadius: "50%",
        }}/>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <h1 style={{
                fontSize: "32px", fontWeight: "700",
                background: "linear-gradient(135deg, #b43b4a 0%, #e8849a 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                margin: 0, letterSpacing: "-0.5px",
              }}>
                Liyana
              </h1>
              <span style={{ fontSize: "26px" }}>🌸</span>
            </div>
            <p style={{ margin: 0, fontSize: "15px", color: "#9b6b7a", fontWeight: "400", lineHeight: 1.4 }}>
              Bonjour, belle journée à toi ✨
            </p>
            <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#c4a0aa", fontWeight: "400" }}>
              {dateFormatee}
            </p>
          </div>

          <div style={{
            width: 48, height: 48,
            background: "linear-gradient(135deg, #f4a7b9, #b43b4a)",
            borderRadius: "16px",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "22px",
            boxShadow: "0 4px 16px rgba(180,59,74,0.3)",
          }}>
            👤
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// 3. TodaySummaryCard
// ════════════════════════════════════════════════════════════════════════════

function PiluleRow({ piluleVerifiee, onToggle }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.15)",
      backdropFilter: "blur(10px)",
      borderRadius: "16px",
      padding: "14px 16px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      border: "1px solid rgba(255,255,255,0.2)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: 36, height: 36,
          background: piluleVerifiee ? "rgba(168,197,160,0.8)" : "rgba(255,255,255,0.3)",
          borderRadius: "12px",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "18px",
          transition: "all 0.3s ease",
        }}>💊</div>
        <div>
          <p style={{ margin: 0, color: "white", fontSize: "14px", fontWeight: "600" }}>
            Pilule quotidienne
          </p>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.7)", fontSize: "12px" }}>
            8h00 · Rappel à 7h45
          </p>
        </div>
      </div>
      <button
        onClick={onToggle}
        style={{
          width: 32, height: 32,
          background: piluleVerifiee ? "rgba(168,197,160,0.9)" : "rgba(255,255,255,0.25)",
          border: "2px solid rgba(255,255,255,0.4)",
          borderRadius: "50%",
          cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "14px", color: "white",
          transition: "all 0.3s ease",
          transform: piluleVerifiee ? "scale(1.1)" : "scale(1)",
        }}
      >
        {piluleVerifiee ? "✓" : ""}
      </button>
    </div>
  );
}

function MiniCard({ label, icon, titre, sous }) {
  return (
    <div style={{
      flex: 1,
      background: "rgba(255,255,255,0.15)",
      backdropFilter: "blur(10px)",
      borderRadius: "16px",
      padding: "14px",
      border: "1px solid rgba(255,255,255,0.2)",
    }}>
      <p style={{
        margin: "0 0 6px",
        color: "rgba(255,255,255,0.7)",
        fontSize: "11px", fontWeight: "500",
        textTransform: "uppercase", letterSpacing: "0.5px",
      }}>
        {label}
      </p>
      <div style={{ fontSize: "20px", marginBottom: "4px" }}>{icon}</div>
      <p style={{ margin: 0, color: "white", fontSize: "13px", fontWeight: "600", lineHeight: 1.3 }}>
        {titre}
      </p>
      <p style={{ margin: "2px 0 0", color: "rgba(255,255,255,0.7)", fontSize: "11px" }}>
        {sous}
      </p>
    </div>
  );
}

function TodaySummaryCard({ piluleVerifiee, onTogglePilule }) {
  return (
    <div style={{ padding: "16px 24px 0" }}>
      <div style={{
        background: "linear-gradient(135deg, #b43b4a 0%, #d4667a 50%, #e8849a 100%)",
        borderRadius: "28px",
        padding: "22px",
        boxShadow: "0 12px 40px rgba(180,59,74,0.35)",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Cercles décoratifs */}
        <div style={{
          position: "absolute", top: -30, right: -30,
          width: 130, height: 130,
          background: "rgba(255,255,255,0.08)", borderRadius: "50%",
        }}/>
        <div style={{
          position: "absolute", bottom: -20, left: -20,
          width: 90, height: 90,
          background: "rgba(255,255,255,0.06)", borderRadius: "50%",
        }}/>
        <div style={{
          position: "absolute", top: 15, right: 15,
          opacity: 0.2, fontSize: "60px", lineHeight: 1,
        }}>🌸</div>

        {/* En-tête */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
          <h3 style={{
            margin: 0, color: "rgba(255,255,255,0.9)",
            fontSize: "13px", fontWeight: "500",
            letterSpacing: "0.5px", textTransform: "uppercase",
          }}>
            Résumé du jour
          </h3>
          <div style={{
            background: "rgba(255,255,255,0.2)",
            backdropFilter: "blur(8px)",
            borderRadius: "12px",
            padding: "6px 10px",
            fontSize: "12px", color: "white", fontWeight: "600",
          }}>
            Mer. 18 jan.
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <PiluleRow piluleVerifiee={piluleVerifiee} onToggle={onTogglePilule} />
          <div style={{ display: "flex", gap: "10px" }}>
            <MiniCard label="Prochain RDV" icon="🩺" titre="Dr. Priya"   sous="10h30" />
            <MiniCard label="Ce soir"      icon="🥘" titre="Tom Kha"     sous="20h00" />
            <MiniCard label="Anniv."       icon="🎂" titre="Amara"       sous="Dans 3 j." />
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// 4. WeeklyCalendar
// ════════════════════════════════════════════════════════════════════════════

function WeeklyCalendar({ jourSelectionne, onSelectJour }) {
  return (
    <div style={{ padding: sectionPadding }}>
      <div style={{
        ...glass,
        borderRadius: cardRadius,
        padding: "20px",
        boxShadow: "0 4px 24px rgba(180,59,74,0.06)",
      }}>
        {/* Titre mois + flèches */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <h3 style={{ margin: 0, fontSize: "17px", fontWeight: "700", color: "#4a2d35", letterSpacing: "-0.3px" }}>
            Janvier 2025
          </h3>
          <div style={{ display: "flex", gap: "8px" }}>
            {["‹", "›"].map((arrow, i) => (
              <button key={i} style={{
                width: 30, height: 30,
                background: "rgba(180,59,74,0.08)",
                border: "none", borderRadius: "10px",
                cursor: "pointer", fontSize: "14px", color: "#b43b4a",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {arrow}
              </button>
            ))}
          </div>
        </div>

        {/* Jours */}
        <div style={{ display: "flex", justifyContent: "space-between", gap: "6px" }}>
          {JOURS.map((jour, i) => {
            const isActive  = jourSelectionne === i;
            const isToday   = i === 2;
            return (
              <button
                key={i}
                onClick={() => onSelectJour(i)}
                style={{
                  flex: 1, padding: "10px 0",
                  border: "none", borderRadius: "18px", cursor: "pointer",
                  transition: "all 0.25s ease",
                  background: isActive
                    ? "linear-gradient(135deg, #b43b4a, #e8849a)"
                    : isToday ? "rgba(180,59,74,0.06)" : "transparent",
                  boxShadow: isActive ? "0 6px 20px rgba(180,59,74,0.35)" : "none",
                  transform: isActive ? "scale(1.05)" : "scale(1)",
                }}
              >
                <p style={{
                  margin: "0 0 6px", fontSize: "11px", fontWeight: "500",
                  color: isActive ? "rgba(255,255,255,0.8)" : "#c4a0aa",
                  textTransform: "uppercase", letterSpacing: "0.3px",
                }}>{jour}</p>
                <p style={{
                  margin: 0, fontSize: "17px",
                  fontWeight: isActive ? "700" : "600",
                  color: isActive ? "white" : isToday ? "#b43b4a" : "#5a3a42",
                }}>{DATES[i]}</p>
                {[0, 2, 4].includes(i) && (
                  <div style={{
                    width: 4, height: 4,
                    background: isActive ? "rgba(255,255,255,0.7)" : "#e8849a",
                    borderRadius: "50%", margin: "5px auto 0",
                  }}/>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// 5. DailyTimeline
// ════════════════════════════════════════════════════════════════════════════

function TimelineItem({ item }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
      {/* Heure */}
      <div style={{ minWidth: "38px", textAlign: "right" }}>
        <p style={{ margin: 0, fontSize: "11px", fontWeight: "500", color: "#c4a0aa", lineHeight: 1.2 }}>
          {item.time}
        </p>
      </div>

      {/* Point de timeline */}
      <div style={{
        width: 10, height: 10, borderRadius: "50%",
        background: item.color,
        border: "2px solid white",
        boxShadow: `0 0 0 2px ${item.color}40`,
        zIndex: 1, flexShrink: 0,
      }}/>

      {/* Carte activité */}
      <div style={{
        flex: 1,
        background: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(15px)",
        WebkitBackdropFilter: "blur(15px)",
        borderRadius: "18px",
        padding: "14px 16px",
        boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
        border: `1px solid ${item.color}30`,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: 38, height: 38,
            background: `${item.color}25`,
            borderRadius: "14px",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "18px",
          }}>
            {item.icon}
          </div>
          <div>
            <p style={{ margin: 0, fontSize: "14px", fontWeight: "600", color: "#4a2d35", letterSpacing: "-0.2px" }}>
              {item.title}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "3px" }}>
              <p style={{ margin: 0, fontSize: "12px", color: "#b09aa0" }}>{item.duree}</p>
              {item.tag && (
                <span style={{
                  background: `${item.color}30`, color: "#7a4a5a",
                  fontSize: "10px", fontWeight: "600",
                  padding: "2px 8px", borderRadius: "8px", letterSpacing: "0.3px",
                }}>
                  {item.tag}
                </span>
              )}
            </div>
          </div>
        </div>
        <div style={{
          width: 28, height: 28,
          background: `${item.color}20`,
          borderRadius: "10px",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "12px", color: "#9b6b7a",
        }}>›</div>
      </div>
    </div>
  );
}

function DailyTimeline({ items }) {
  return (
    <div style={{ padding: sectionPadding }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
        <h3 style={{ margin: 0, fontSize: "20px", fontWeight: "700", color: "#4a2d35", letterSpacing: "-0.5px" }}>
          Ma journée
        </h3>
        <span style={{ fontSize: "18px" }}>🌿</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px", position: "relative" }}>
        {/* Ligne verticale */}
        <div style={{
          position: "absolute",
          left: "52px", top: "24px", bottom: "24px",
          width: "1px",
          background: "linear-gradient(to bottom, rgba(180,59,74,0.15), rgba(168,197,160,0.15))",
        }}/>
        {items.map((item, i) => (
          <TimelineItem key={i} item={item} />
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// 6. BirthdayBanner
// ════════════════════════════════════════════════════════════════════════════

function BirthdayBanner({ nom, jours, date }) {
  return (
    <div style={{ padding: sectionPadding }}>
      <div style={{
        background: "linear-gradient(135deg, rgba(168,197,160,0.2) 0%, rgba(255,240,248,0.6) 100%)",
        backdropFilter: "blur(15px)",
        borderRadius: "20px",
        padding: "16px 18px",
        border: "1px solid rgba(168,197,160,0.3)",
        display: "flex", alignItems: "center", gap: "14px",
      }}>
        <div style={{
          width: 44, height: 44,
          background: "linear-gradient(135deg, #a8c5a0, #7aab70)",
          borderRadius: "15px",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "22px",
        }}>🎂</div>
        <div style={{ flex: 1 }}>
          <p style={{ margin: 0, fontSize: "14px", fontWeight: "700", color: "#4a2d35" }}>
            Anniversaire de {nom} dans {jours} jours
          </p>
          <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#9b8a70" }}>
            {date} · N'oublie pas un cadeau 🎁
          </p>
        </div>
        <div style={{ width: 8, height: 8, background: "#a8c5a0", borderRadius: "50%" }}/>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// 7. WeeklyMeals
// ════════════════════════════════════════════════════════════════════════════

function MealChip({ item }) {
  return (
    <div style={{
      flexShrink: 0,
      width: "80px",
      background: item.actif
        ? "linear-gradient(135deg, #b43b4a, #e8849a)"
        : `${item.color}80`,
      borderRadius: "18px",
      padding: "14px 10px",
      textAlign: "center",
      border: item.actif ? "none" : "1px solid rgba(255,255,255,0.8)",
      boxShadow: item.actif ? "0 6px 20px rgba(180,59,74,0.3)" : "0 2px 8px rgba(0,0,0,0.04)",
    }}>
      <div style={{ fontSize: "24px", marginBottom: "6px" }}>{item.emoji}</div>
      <p style={{ margin: 0, fontSize: "11px", fontWeight: "700", color: item.actif ? "white" : "#7a4a5a" }}>
        {item.jour}
      </p>
      <p style={{ margin: "2px 0 0", fontSize: "10px", color: item.actif ? "rgba(255,255,255,0.8)" : "#b09aa0", lineHeight: 1.2 }}>
        {item.repas}
      </p>
    </div>
  );
}

function WeeklyMeals({ repas }) {
  return (
    <div style={{ padding: sectionPadding }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
        <h3 style={{ margin: 0, fontSize: "20px", fontWeight: "700", color: "#4a2d35", letterSpacing: "-0.5px" }}>
          Repas de la semaine
        </h3>
        <span style={{ fontSize: "13px", color: "#b43b4a", fontWeight: "600" }}>Voir tout →</span>
      </div>
      <div style={{ display: "flex", gap: "10px", overflowX: "auto", paddingBottom: "8px" }}>
        {repas.map((item, i) => (
          <MealChip key={i} item={item} />
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// 8. BottomNavigation
// ════════════════════════════════════════════════════════════════════════════

function BottomNavigation({ items, active, onSelect }) {
  return (
    <div style={{
      position: "fixed",
      bottom: 0, left: "50%",
      transform: "translateX(-50%)",
      width: "100%", maxWidth: "390px",
      padding: "0 16px 24px",
      zIndex: 100,
    }}>
      <div style={{
        background: "rgba(255,247,242,0.92)",
        backdropFilter: "blur(30px)",
        WebkitBackdropFilter: "blur(30px)",
        borderRadius: "30px",
        padding: "14px 20px",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        boxShadow: "0 -4px 30px rgba(180,59,74,0.12), 0 8px 32px rgba(0,0,0,0.08)",
        border: "1px solid rgba(255,255,255,0.9)",
      }}>
        {items.map((item, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            style={{
              background: active === i ? "rgba(180,59,74,0.08)" : "transparent",
              border: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: "4px",
              padding: "6px 10px", borderRadius: "16px",
              transition: "all 0.2s ease",
            }}
          >
            <span style={{
              fontSize: "22px",
              filter: active === i ? "none" : "grayscale(30%) opacity(0.6)",
              transform: active === i ? "scale(1.15)" : "scale(1)",
              transition: "all 0.2s ease",
              display: "block",
            }}>
              {item.icon}
            </span>
            <span style={{
              fontSize: "10px", fontWeight: "600",
              color: active === i ? "#b43b4a" : "#c4a0aa",
              letterSpacing: "0.2px", transition: "all 0.2s ease",
            }}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// 9. AddMenu
// ════════════════════════════════════════════════════════════════════════════

function AddMenu({ options, onClose, onSelect }) {
  return (
    <div style={{
      position: "fixed",
      bottom: "170px",
      right: "calc(50% - 220px)",
      zIndex: 102,
    }}>
      <div style={{
        background: "rgba(255,247,242,0.97)",
        backdropFilter: "blur(30px)",
        borderRadius: "24px",
        padding: "12px",
        boxShadow: "0 20px 60px rgba(180,59,74,0.2)",
        border: "1px solid rgba(255,255,255,0.9)",
        display: "flex", flexDirection: "column", gap: "4px",
        minWidth: "190px",
      }}>
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => {
            onSelect(opt.label);
            onClose();
            }}
            style={{
              background: "transparent",
              border: "none",
              padding: "11px 14px",
              cursor: "pointer",
              display: "flex", alignItems: "center", gap: "12px",
              borderRadius: "14px",
              transition: "background 0.15s ease",
              textAlign: "left",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(180,59,74,0.06)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            <span style={{ fontSize: "18px" }}>{opt.icon}</span>
            <span style={{ fontSize: "14px", fontWeight: "600", color: "#4a2d35" }}>{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// 10. FloatingAddButton
// ════════════════════════════════════════════════════════════════════════════

function FloatingAddButton({ isOpen, onToggle }) {
  return (
    <button
      onClick={onToggle}
      style={{
        position: "fixed",
        bottom: "105px",
        right: "calc(50% - 180px)",
        width: "56px", height: "56px",
        background: "linear-gradient(135deg, #b43b4a 0%, #e8849a 100%)",
        border: "none", borderRadius: "20px",
        cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 8px 28px rgba(180,59,74,0.45), 0 2px 8px rgba(0,0,0,0.1)",
        zIndex: 101,
        transition: "all 0.25s ease",
        transform: isOpen ? "rotate(45deg) scale(1.05)" : "rotate(0deg) scale(1)",
      }}
    >
      <span style={{ fontSize: "24px", color: "white", fontWeight: "300", lineHeight: 1 }}>+</span>
    </button>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// App — Composant racine
// ════════════════════════════════════════════════════════════════════════════

export default function LiyanaApp() {
  const [jourSelectionne, setJourSelectionne] = useState(2);
  const [navActive,       setNavActive]       = useState(0);
  const [piluleVerifiee,  setPiluleVerifiee]  = useState(false);
  const [afficherModal,   setAfficherModal]   = useState(false);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [titreRdv, setTitreRdv] = useState("");
  const [heureRdv, setHeureRdv] = useState("");


  const aujourdhui    = new Date();
  const dateFormatee  = (() => {
    const raw = aujourdhui.toLocaleDateString("fr-FR", {
      weekday: "long", year: "numeric", month: "long", day: "numeric",
    });
    return raw.charAt(0).toUpperCase() + raw.slice(1);
  })();

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #fff7f2 0%, #fef0f5 40%, #f9f0ff 100%)",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      paddingBottom: "100px",
    }}>
      <SakuraBackground />

      <div style={{
        width: "100%", maxWidth: "390px",
        minHeight: "100vh",
        position: "relative", zIndex: 1,
        overflowX: "hidden",
      }}>

        {/* Barre de statut iOS */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "14px 24px 0",
          fontSize: "13px", fontWeight: "600", color: "#6b4c56",
        }}>
          <span>9:41</span>
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <span>●●●</span><span>WiFi</span><span>🔋</span>
          </div>
        </div>

        {/* Sections */}
        <HeaderCard dateFormatee={dateFormatee} />

        <TodaySummaryCard
          piluleVerifiee={piluleVerifiee}
          onTogglePilule={() => setPiluleVerifiee(v => !v)}
        />

        <WeeklyCalendar
          jourSelectionne={jourSelectionne}
          onSelectJour={setJourSelectionne}
        />

        <DailyTimeline items={AGENDA_ITEMS} />

        <BirthdayBanner
          nom="Amara"
          jours={3}
          date="Vendredi 21 janvier"
        />

        <WeeklyMeals repas={REPAS_SEMAINE} />

        {/* Espacement avant nav */}
        <div style={{ height: "30px" }} />
      </div>

      {/* Overlays fixes */}
      <BottomNavigation
        items={NAV_ITEMS}
        active={navActive}
        onSelect={setNavActive}
      />

      <FloatingAddButton
        isOpen={afficherModal}
        onToggle={() => setAfficherModal(v => !v)}
      />

     {afficherModal && (
  <AddMenu
    options={ADD_OPTIONS}
    onClose={() => setAfficherModal(false)}
   onSelect={(label) => {
  if (label === "Nouveau rendez-vous") {
    setFormulaireOuvert(true);
  }
}}
  />
)}

{formulaireOuvert && (
  <div style={{
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.25)",
    zIndex: 200,
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
  }}>
    <div style={{
      width: "100%",
      maxWidth: "390px",
      background: "#fff7f2",
      borderRadius: "28px 28px 0 0",
      padding: "24px",
      boxShadow: "0 -20px 60px rgba(0,0,0,0.18)",
    }}>
      <h2 style={{
        margin: "0 0 18px",
        color: "#4a2d35",
        fontSize: "22px",
        fontWeight: "700",
        textAlign: "center",
      }}>
        Nouveau rendez-vous
      </h2>

      <input
        type="text"
        placeholder="Titre du rendez-vous"
        value={titreRdv}
        onChange={(e) => setTitreRdv(e.target.value)}
        style={{
          width: "100%",
          padding: "14px",
          borderRadius: "16px",
          border: "1px solid #e7c8d0",
          marginBottom: "12px",
          fontSize: "14px",
          boxSizing: "border-box",
          background: "white",
          color: "#4a2d35",
          outline: "none",
        }}
      />

      <input
        type="time"
        value={heureRdv}
        onChange={(e) => setHeureRdv(e.target.value)}
        style={{
          width: "100%",
          padding: "14px",
          borderRadius: "16px",
          border: "1px solid #e7c8d0",
          marginBottom: "18px",
          fontSize: "14px",
          boxSizing: "border-box",
          background: "white",
          color: "#4a2d35",
          outline: "none",
        }}
      />

      <div style={{
        display: "flex",
        gap: "12px",
        justifyContent: "center",
      }}>
        <button
          onClick={() => {
            alert("RDV ajouté : " + titreRdv + " à " + heureRdv);
            setFormulaireOuvert(false);
            setTitreRdv("");
            setHeureRdv("");
          }}
          style={{
            border: "none",
            background: "#b43b4a",
            color: "white",
            padding: "12px 18px",
            borderRadius: "14px",
            fontWeight: "700",
            minWidth: "120px",
          }}
        >
          Enregistrer
        </button>

        <button
          onClick={() => setFormulaireOuvert(false)}
          style={{
            border: "none",
            background: "rgba(180,59,74,0.12)",
            color: "#b43b4a",
            padding: "12px 18px",
            borderRadius: "14px",
            fontWeight: "700",
            minWidth: "100px",
          }}
        >
          Fermer
        </button>
      </div>
    </div>
  </div>
)}
      <style>{`
        * { -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
