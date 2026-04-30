"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_PROMPTS = [
  "What is STM 1.0 and who is it for?",
  "How does STM 4.0 differ from the others?",
  "How do I enroll in the academy?",
  "What are Smart Money Concepts?",
];

const TICKERS = [
  { pair: "XAUUSD", dir: "▲", val: "2,341.50", chg: "+0.42%" },
  { pair: "EURUSD", dir: "▼", val: "1.0821", chg: "-0.18%" },
  { pair: "GBPUSD", dir: "▲", val: "1.2734", chg: "+0.31%" },
  { pair: "USDJPY", dir: "▼", val: "154.22", chg: "-0.09%" },
  { pair: "BTCUSD", dir: "▲", val: "62,450", chg: "+1.20%" },
  { pair: "NASDAQ", dir: "▲", val: "18,234", chg: "+0.55%" },
  { pair: "USDCHF", dir: "▼", val: "0.9012", chg: "-0.22%" },
  { pair: "AUDUSD", dir: "▲", val: "0.6543", chg: "+0.14%" },
];

function renderMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`(.*?)`/g, '<code class="inline-code">$1</code>')
    .replace(/^### (.*$)/gm, '<h3 class="md-h3">$1</h3>')
    .replace(/^## (.*$)/gm, '<h2 class="md-h2">$1</h2>')
    .replace(/^\* (.*$)/gm, '<li class="md-li">$1</li>')
    .replace(/^- (.*$)/gm, '<li class="md-li">$1</li>')
    .replace(/(<li.*<\/li>\n?)+/g, '<ul class="md-ul">$&</ul>')
    .replace(/\n\n/g, "<br/><br/>")
    .replace(/\n/g, "<br/>");
}

/* ── Particle Canvas ─────────────────────────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0, H = 0;
    type P = { x: number; y: number; vx: number; vy: number; r: number; o: number };
    let pts: P[] = [];

    function resize() {
      const par = canvas!.parentElement!;
      W = canvas!.width = par.offsetWidth;
      H = canvas!.height = par.offsetHeight;
      pts = Array.from({ length: 55 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.2 + 0.4, o: Math.random() * 0.4 + 0.15,
      }));
    }

    function drawGrid() {
      ctx!.strokeStyle = "rgba(0,245,212,0.03)";
      ctx!.lineWidth = 0.5;
      const gs = 45;
      for (let x = 0; x < W; x += gs) { ctx!.beginPath(); ctx!.moveTo(x, 0); ctx!.lineTo(x, H); ctx!.stroke(); }
      for (let y = 0; y < H; y += gs) { ctx!.beginPath(); ctx!.moveTo(0, y); ctx!.lineTo(W, y); ctx!.stroke(); }
    }

    function drawChart() {
      const data = [0.25,0.4,0.3,0.5,0.38,0.6,0.45,0.65,0.55,0.75,0.6,0.7,0.82];
      const bx = W * 0.58, by = H * 0.08, bw = W * 0.36, bh = H * 0.28;
      const grad = ctx!.createLinearGradient(bx, by, bx, by + bh);
      grad.addColorStop(0, "rgba(0,245,212,0.1)");
      grad.addColorStop(1, "rgba(0,245,212,0)");
      ctx!.beginPath();
      data.forEach((p, i) => {
        const x = bx + (i / (data.length - 1)) * bw;
        const y = by + bh - p * bh;
        i === 0 ? ctx!.moveTo(x, y) : ctx!.lineTo(x, y);
      });
      ctx!.lineTo(bx + bw, by + bh); ctx!.lineTo(bx, by + bh); ctx!.closePath();
      ctx!.fillStyle = grad; ctx!.fill();
      ctx!.beginPath();
      data.forEach((p, i) => {
        const x = bx + (i / (data.length - 1)) * bw;
        const y = by + bh - p * bh;
        i === 0 ? ctx!.moveTo(x, y) : ctx!.lineTo(x, y);
      });
      ctx!.strokeStyle = "rgba(0,245,212,0.3)"; ctx!.lineWidth = 1.5; ctx!.stroke();
    }

    function animate() {
      ctx!.clearRect(0, 0, W, H);
      drawGrid(); drawChart();
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx!.beginPath(); ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(0,245,212,${p.o})`; ctx!.fill();
        pts.forEach(p2 => {
          const dx = p.x - p2.x, dy = p.y - p2.y, d = Math.sqrt(dx*dx+dy*dy);
          if (d < 90 && d > 0) {
            ctx!.beginPath(); ctx!.moveTo(p.x, p.y); ctx!.lineTo(p2.x, p2.y);
            ctx!.strokeStyle = `rgba(0,245,212,${0.07*(1-d/90)})`; ctx!.lineWidth=0.5; ctx!.stroke();
          }
        });
      });
      animId = requestAnimationFrame(animate);
    }

    resize(); animate();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas!.parentElement!);
    return () => { cancelAnimationFrame(animId); ro.disconnect(); };
  }, []);

  return <canvas ref={canvasRef} style={{ position:"absolute", inset:0, width:"100%", height:"100%", zIndex:0, pointerEvents:"none" }} />;
}

/* ── Loading Screen ──────────────────────────────────────────────────────── */
function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const phases = ["INITIALIZING SYSTEMS...", "LOADING STM PROTOCOLS...", "CONNECTING FX-10 AGENT...", "SYSTEMS READY"];

  useEffect(() => {
    const iv = setInterval(() => {
      setProgress(prev => {
        const next = prev + Math.random() * 3.5 + 1.2;
        if (next >= 100) {
          clearInterval(iv);
          setPhaseIdx(3);
          setTimeout(() => setFadeOut(true), 400);
          setTimeout(onDone, 1000);
          return 100;
        }
        setPhaseIdx(Math.min(2, Math.floor((next / 100) * 3)));
        return next;
      });
    }, 55);
    return () => clearInterval(iv);
  }, [onDone]);

  return (
    <div className={`loading-screen${fadeOut ? " fade-out" : ""}`}>
      <ParticleCanvas />
      <div className="loading-inner">
        <div className="loading-logo-wrap">
          <div className="loading-logo-ring" />
          <div className="loading-logo-img">
            <Image src="/logo.png" alt="10FX Trading Academy" fill className="object-contain" priority />
          </div>
        </div>
        <div className="loading-brand">10FX TRADING ACADEMY</div>
        <div className="loading-sub">AI SUPPORT AGENT // FX-10</div>
        <div className="loading-phase">{phases[phaseIdx]}</div>
        <div className="loading-bar-track">
          <div className="loading-bar-fill" style={{ width: `${progress}%` }} />
          <div className="loading-bar-glow" style={{ left: `${progress}%` }} />
        </div>
        <div className="loading-pct">{Math.floor(progress)}%</div>
        <span className="lc lc-tl" /><span className="lc lc-tr" />
        <span className="lc lc-bl" /><span className="lc lc-br" />
      </div>
    </div>
  );
}

/* ── Ticker Bar ──────────────────────────────────────────────────────────── */
function TickerBar() {
  const doubled = [...TICKERS, ...TICKERS];
  return (
    <div className="ticker-bar">
      <div className="ticker-track">
        {doubled.map((t, i) => (
          <span key={i} className={`ticker-item ${t.dir === "▲" ? "up" : "dn"}`}>
            <span className="t-pair">{t.pair}</span>
            <span className="t-dir">{t.dir}</span>
            <span className="t-val">{t.val}</span>
            <span className="t-chg">{t.chg}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Message Bubble ──────────────────────────────────────────────────────── */
function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <div className={`msg-row ${isUser ? "user" : "bot"}`}>
      <div className={`msg-avatar ${isUser ? "you" : "fx"}`}>{isUser ? "YOU" : <span>FX</span>}</div>
      <div className={`msg-bubble ${isUser ? "user" : "bot"}`}>
        <div dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }} />
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="msg-row bot">
      <div className="msg-avatar fx"><span>FX</span></div>
      <div className="msg-bubble bot">
        <div className="typing-dots"><span /><span /><span /></div>
      </div>
    </div>
  );
}

/* ── Main Page ───────────────────────────────────────────────────────────── */
export default function ChatPage() {
  const [loaded, setLoaded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{
    role: "assistant",
    content: "Welcome to **10FX Trading Academy**! I'm **FX-10**, your personal AI support agent. Whether you're curious about our **STM strategy suite** (1.0 through 4.0), enrollment, or trading concepts — I'm here to guide you.\n\nHow can I help you on your trading journey today?",
  }]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const handleDone = useCallback(() => setLoaded(true), []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;
    const userMsg: Message = { role: "user", content: content.trim() };
    const updated = [...messages, userMsg];
    setMessages(updated); setInput(""); setIsLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updated }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setMessages([...updated, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([...updated, { role: "assistant", content: "⚠️ Connection issue. Please try again." }]);
    } finally { setIsLoading(false); inputRef.current?.focus(); }
  };

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(input); }
  };

  if (!loaded) return <LoadingScreen onDone={handleDone} />;

  return (
    <div className="page-wrap">
      <ParticleCanvas />
      <div className="glow glow-tr" /><div className="glow glow-bl" />
      <div className="page-ui">

        {/* Header */}
        <header className="app-header">
          <div className="header-logo">
            <Image src="/logo.png" alt="10FX" fill className="object-contain" priority />
          </div>
          <div className="header-brand">
            <h1>10FX TRADING ACADEMY</h1>
            <p>AI SUPPORT AGENT // FX-10</p>
          </div>
          <div className="header-status">
            <span className="status-dot" /><span>ONLINE</span>
          </div>
        </header>

        <TickerBar />

        {/* Chat */}
        <main className="chat-main">
          <div className="chat-scroll">
            {messages.map((m, i) => <MessageBubble key={i} msg={m} />)}
            {isLoading && <TypingIndicator />}
            {messages.length === 1 && !isLoading && (
              <div className="suggestions">
                {SUGGESTED_PROMPTS.map(p => (
                  <button key={p} onClick={() => sendMessage(p)} className="sug-btn">
                    <span className="sug-arr">▸</span>{p}
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </main>

        {/* Input */}
        <footer className="chat-footer">
          <div className="input-box">
            <span className="corner c-tl" /><span className="corner c-br" />
            <div className="input-inner">
              <textarea
                ref={inputRef} value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask about STM strategies, enrollment, trading concepts..."
                rows={1} disabled={isLoading} className="chat-textarea"
              />
              <button onClick={() => sendMessage(input)} disabled={!input.trim() || isLoading} className="send-btn" aria-label="Send">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 2L11 13" /><path d="M22 2L15 22 11 13 2 9l20-7z" />
                </svg>
              </button>
            </div>
            <p className="input-hint">Press <kbd>Enter</kbd> to send · <kbd>Shift+Enter</kbd> for newline</p>
          </div>
        </footer>
      </div>
      <div className="page-footer">© 2024 10FX TRADING ACADEMY // POWERED BY GROQ AI</div>
    </div>
  );
}