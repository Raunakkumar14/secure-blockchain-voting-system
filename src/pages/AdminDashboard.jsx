import { useState } from "react";
import COLORS from "../constants/colors";
import Btn from "../components/ui/Btn";
import Input from "../components/ui/Input";
import BarChart from "../components/ui/BarChart";
import LedgerView from "../components/layout/LedgerView";
import { MOCK_ELECTIONS } from "../data/mockData";

export default function AdminDashboard({ setPage, showToast }) {
  const [tab, setTab] = useState("elections");
  const [elections, setElections] = useState(MOCK_ELECTIONS);
  const [newElection, setNewElection] = useState({
    name: "",
    candidates: ["", ""],
    startTime: "",
    endTime: "",
  });

  const upd = (k) => (e) => setNewElection((f) => ({ ...f, [k]: e.target.value }));

  const addCandidate = () =>
    setNewElection((f) => ({ ...f, candidates: [...f.candidates, ""] }));

  const updCandidate = (i, v) =>
    setNewElection((f) => {
      const c = [...f.candidates];
      c[i] = v;
      return { ...f, candidates: c };
    });

  const createElection = () => {
    if (!newElection.name || newElection.candidates.filter(Boolean).length < 2) {
      showToast("Enter election name and at least 2 candidates", "error");
      return;
    }
    const el = {
      id: elections.length + 1,
      name: newElection.name,
      description: "New election",
      endTime: newElection.endTime || "2026-05-01T18:00:00",
      candidates: newElection.candidates.filter(Boolean),
      votes: Object.fromEntries(
        newElection.candidates.filter(Boolean).map((c) => [c, 0])
      ),
      status: "active",
    };
    setElections((e) => [el, ...e]);
    setNewElection({ name: "", candidates: ["", ""], startTime: "", endTime: "" });
    showToast("Election created successfully!", "success");
    setTab("elections");
  };

  const tabs = [
    ["elections", "📋 Elections"],
    ["create", "➕ Create Election"],
    ["ledger", "⛓️ Ledger"],
  ];

  return (
    <div style={{
      minHeight: "100vh", background: COLORS.navy,
      padding: "84px 24px 40px", fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)",
            borderRadius: 20, padding: "4px 14px", marginBottom: 12,
          }}>
            <span style={{ color: COLORS.gold, fontSize: 12, letterSpacing: 2 }}>ADMIN PANEL</span>
          </div>
          <h1 style={{
            fontFamily: "'Rajdhani', sans-serif", fontSize: 40,
            fontWeight: 900, color: COLORS.white, margin: 0,
          }}>
            Admin Dashboard
          </h1>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 16, marginBottom: 32, flexWrap: "wrap" }}>
          {[
            { label: "Total Elections", val: elections.length, icon: "🗳️" },
            { label: "Active", val: elections.filter((e) => e.status === "active").length, icon: "✅" },
            {
              label: "Total Votes",
              val: elections.reduce(
                (a, e) => a + Object.values(e.votes).reduce((x, y) => x + y, 0), 0
              ),
              icon: "📊",
            },
          ].map((s) => (
            <div key={s.label} style={{
              flex: 1, minWidth: 150, background: COLORS.navyMid,
              border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14,
              padding: "18px 20px", display: "flex", gap: 12, alignItems: "center",
            }}>
              <span style={{ fontSize: 28 }}>{s.icon}</span>
              <div>
                <div style={{
                  fontSize: 28, fontWeight: 900,
                  fontFamily: "'Rajdhani', sans-serif", color: COLORS.white,
                }}>
                  {s.val}
                </div>
                <div style={{ fontSize: 11, color: COLORS.gray, textTransform: "uppercase", letterSpacing: 1 }}>
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", background: "rgba(255,255,255,0.04)",
          borderRadius: 12, padding: 4, marginBottom: 28, width: "fit-content",
        }}>
          {tabs.map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              padding: "9px 20px", borderRadius: 9, border: "none", cursor: "pointer",
              background: tab === k
                ? `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.cyan})`
                : "transparent",
              color: tab === k ? "#fff" : COLORS.gray,
              fontWeight: 700, fontSize: 13,
              fontFamily: "'Rajdhani', sans-serif",
              transition: "all 0.2s", whiteSpace: "nowrap",
            }}>
              {l}
            </button>
          ))}
        </div>

        {/* ── Tab: Elections ── */}
        {tab === "elections" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {elections.map((el) => (
              <div key={el.id} style={{
                background: COLORS.navyMid,
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16, padding: 24,
              }}>
                <div style={{
                  display: "flex", justifyContent: "space-between",
                  alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 10,
                }}>
                  <div>
                    <h3 style={{
                      margin: 0, fontFamily: "'Rajdhani', sans-serif",
                      fontSize: 20, color: COLORS.white,
                    }}>
                      {el.name}
                    </h3>
                    <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                      <span style={{
                        fontSize: 11, padding: "3px 10px", borderRadius: 20,
                        background: el.status === "active"
                          ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)",
                        color: el.status === "active" ? COLORS.green : COLORS.red,
                        border: `1px solid ${el.status === "active"
                          ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}`,
                      }}>
                        {el.status === "active" ? "● Active" : "● Ended"}
                      </span>
                      <span style={{ fontSize: 11, color: COLORS.gray }}>
                        Total: {Object.values(el.votes).reduce((a, b) => a + b, 0)} votes
                      </span>
                    </div>
                  </div>
                  <Btn
                    onClick={() => setTab("ledger")}
                    variant="secondary"
                    style={{ fontSize: 12, padding: "7px 14px" }}
                  >
                    View Ledger →
                  </Btn>
                </div>
                <BarChart data={el.votes} />
              </div>
            ))}
          </div>
        )}

        {/* ── Tab: Create Election ── */}
        {tab === "create" && (
          <div style={{
            background: COLORS.navyMid,
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 18, padding: 32, maxWidth: 560,
          }}>
            <h3 style={{
              fontFamily: "'Rajdhani', sans-serif", fontSize: 24,
              color: COLORS.white, marginTop: 0,
            }}>
              Create New Election
            </h3>

            <Input
              label="Election Name"
              value={newElection.name}
              onChange={upd("name")}
              placeholder="Presidential Election 2026"
              icon="🗳️"
            />

            {/* Candidates */}
            <div style={{ marginBottom: 6 }}>
              <label style={{
                display: "block", fontSize: 12, fontWeight: 600, color: COLORS.gray,
                marginBottom: 8, textTransform: "uppercase", letterSpacing: 1,
              }}>
                Candidates
              </label>
              {newElection.candidates.map((c, i) => (
                <div key={i} style={{ marginBottom: 8 }}>
                  <input
                    value={c}
                    onChange={(e) => updCandidate(i, e.target.value)}
                    placeholder={`Candidate ${i + 1}`}
                    style={{
                      width: "100%", background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10,
                      padding: "10px 14px", color: COLORS.white, fontSize: 14,
                      outline: "none", boxSizing: "border-box",
                      fontFamily: "'IBM Plex Sans', sans-serif",
                    }}
                  />
                </div>
              ))}
              <button onClick={addCandidate} style={{
                background: "none", border: "1px dashed rgba(59,130,246,0.4)",
                borderRadius: 8, color: COLORS.blueLight,
                padding: "7px 14px", cursor: "pointer", fontSize: 12, fontWeight: 600,
              }}>
                + Add Candidate
              </button>
            </div>

            {/* Time pickers */}
            <div style={{ display: "flex", gap: 12, marginTop: 16, marginBottom: 20 }}>
              {[["startTime", "Start Time"], ["endTime", "End Time"]].map(([key, label]) => (
                <div key={key} style={{ flex: 1 }}>
                  <label style={{
                    display: "block", fontSize: 12, color: COLORS.gray,
                    marginBottom: 6, textTransform: "uppercase", letterSpacing: 1,
                  }}>
                    {label}
                  </label>
                  <input
                    type="datetime-local"
                    value={newElection[key]}
                    onChange={upd(key)}
                    style={{
                      width: "100%", background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10,
                      padding: "10px 12px", color: COLORS.white, fontSize: 13,
                      outline: "none", boxSizing: "border-box",
                    }}
                  />
                </div>
              ))}
            </div>

            <Btn onClick={createElection} variant="success">Create Election →</Btn>
          </div>
        )}

        {/* ── Tab: Ledger ── */}
        {tab === "ledger" && <LedgerView isAdmin />}
      </div>
    </div>
  );
}
