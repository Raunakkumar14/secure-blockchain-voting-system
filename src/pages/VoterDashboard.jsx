import { useState } from "react";
import COLORS from "../constants/colors";
import Btn from "../components/ui/Btn";
import Modal from "../components/ui/Modal";
import CountdownTimer from "../components/ui/CountdownTimer";
import { MOCK_ELECTIONS } from "../data/mockData";

export default function VoterDashboard({ user, setPage, showToast }) {
  const [elections] = useState(MOCK_ELECTIONS.filter((e) => e.status === "active"));
  const [voted, setVoted] = useState({});
  const [selected, setSelected] = useState({});
  const [confirmModal, setConfirmModal] = useState(null);

  const castVote = (electionId) => {
    if (!selected[electionId]) {
      showToast("Please select a candidate first", "error");
      return;
    }
    setConfirmModal(electionId);
  };

  const confirmVote = () => {
    const id = confirmModal;
    setVoted((v) => ({ ...v, [id]: selected[id] }));
    setConfirmModal(null);
    showToast("✅ Vote recorded on blockchain!", "success");
  };

  return (
    <div style={{ minHeight: "100vh", background: COLORS.navy, padding: "84px 24px 40px", fontFamily: "'IBM Plex Sans', sans-serif" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 40, fontWeight: 900, color: COLORS.white, margin: 0 }}>
            Welcome, {user.name} 🗳️
          </h1>
          <p style={{ color: COLORS.gray, fontSize: 15, marginTop: 4 }}>Active elections available for your vote</p>
        </div>

        {/* Stats Bar */}
        <div style={{ display: "flex", gap: 16, marginBottom: 32, flexWrap: "wrap" }}>
          {[
            { label: "Active Elections", val: elections.length, icon: "🗳️" },
            { label: "Votes Cast", val: Object.keys(voted).length, icon: "✅" },
            { label: "Pending", val: elections.length - Object.keys(voted).length, icon: "⏳" },
          ].map((s) => (
            <div key={s.label} style={{
              flex: 1, minWidth: 150, background: COLORS.navyMid,
              border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14,
              padding: "18px 20px", display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{ fontSize: 28 }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: 26, fontWeight: 900, fontFamily: "'Rajdhani', sans-serif", color: COLORS.white }}>{s.val}</div>
                <div style={{ fontSize: 11, color: COLORS.gray, textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Election Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {elections.map((election) => (
            <div key={election.id} style={{
              background: COLORS.navyMid,
              border: `1px solid ${voted[election.id] ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.08)"}`,
              borderRadius: 18, padding: 28, transition: "all 0.3s",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
                <div>
                  <h3 style={{ margin: 0, fontFamily: "'Rajdhani', sans-serif", fontSize: 22, color: COLORS.white, fontWeight: 800 }}>
                    {election.name}
                  </h3>
                  <p style={{ margin: "4px 0 0", color: COLORS.gray, fontSize: 13 }}>{election.description}</p>
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: COLORS.gray }}>
                    ⏱ <CountdownTimer endTime={election.endTime} />
                  </span>
                  {voted[election.id] && (
                    <span style={{
                      fontSize: 12, padding: "4px 12px",
                      background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)",
                      borderRadius: 20, color: COLORS.green,
                    }}>
                      ✓ Voted
                    </span>
                  )}
                </div>
              </div>

              {voted[election.id] ? (
                <div style={{
                  background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)",
                  borderRadius: 12, padding: "14px 18px",
                }}>
                  <p style={{ margin: 0, color: COLORS.green, fontSize: 14 }}>
                    ✅ You voted for <strong>{voted[election.id]}</strong>. Your vote is sealed on the blockchain.
                  </p>
                  <p style={{ margin: "6px 0 0", color: COLORS.gray, fontSize: 11, fontFamily: "monospace" }}>
                    Hash: 0x{Math.random().toString(16).substr(2, 12)}...
                  </p>
                </div>
              ) : (
                <>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10, marginBottom: 18 }}>
                    {election.candidates.map((c) => (
                      <label key={c} style={{
                        display: "flex", alignItems: "center", gap: 10, padding: "12px 16px",
                        background: selected[election.id] === c ? "rgba(26,86,219,0.2)" : "rgba(255,255,255,0.03)",
                        border: `1px solid ${selected[election.id] === c ? COLORS.blue : "rgba(255,255,255,0.08)"}`,
                        borderRadius: 10, cursor: "pointer", transition: "all 0.2s",
                      }}>
                        <input
                          type="radio"
                          name={`election-${election.id}`}
                          value={c}
                          checked={selected[election.id] === c}
                          onChange={() => setSelected((s) => ({ ...s, [election.id]: c }))}
                          style={{ accentColor: COLORS.blue }}
                        />
                        <span style={{ color: COLORS.white, fontSize: 14 }}>{c}</span>
                      </label>
                    ))}
                  </div>
                  <Btn onClick={() => castVote(election.id)} variant="success" disabled={!selected[election.id]}>
                    Cast Vote →
                  </Btn>
                </>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 20 }}>
          <Btn onClick={() => setPage("ledger")} variant="secondary">📊 View Blockchain Ledger</Btn>
        </div>
      </div>

      {/* Confirm Vote Modal */}
      {confirmModal && (
        <Modal title="Confirm Your Vote" onClose={() => setConfirmModal(null)}>
          <p style={{ color: COLORS.gray, fontSize: 14, lineHeight: 1.6 }}>
            You are about to cast your vote for:
          </p>
          <div style={{
            background: "rgba(26,86,219,0.15)", border: "1px solid rgba(26,86,219,0.3)",
            borderRadius: 10, padding: "14px 18px", margin: "12px 0 20px",
          }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.white, fontFamily: "'Rajdhani', sans-serif" }}>
              {selected[confirmModal]}
            </div>
            <div style={{ fontSize: 12, color: COLORS.gray, marginTop: 2 }}>
              {MOCK_ELECTIONS.find((e) => e.id === confirmModal)?.name}
            </div>
          </div>
          <p style={{
            color: "#fbbf24", fontSize: 12, margin: "0 0 20px",
            background: "rgba(245,158,11,0.08)", padding: "8px 12px", borderRadius: 8,
          }}>
            ⚠️ This action is irreversible. Your vote will be permanently recorded on the blockchain.
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <Btn onClick={confirmVote} variant="success" style={{ flex: 1 }}>✓ Confirm Vote</Btn>
            <Btn onClick={() => setConfirmModal(null)} variant="secondary" style={{ flex: 1 }}>Cancel</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}
