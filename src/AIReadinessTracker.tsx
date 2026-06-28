import { useState, useEffect, useMemo } from "react";

/* ─── DATA ─────────────────────────────────────────────────────────────── */
const ROADMAP = [
  {
    id: "p0", phase: "PHASE 00", title: "AI Foundations",
    desc: "Just enough theory to understand everything that comes later.",
    weeks: "1-2 weeks",
    topics: [
      { id: "p0t1", title: "What is AI?", subtopics: ["AI vs Traditional Programming","Types of AI","Narrow AI","General AI (AGI)","Super AI (overview)"] },
      { id: "p0t2", title: "AI Hierarchy", subtopics: ["Artificial Intelligence overview","Machine Learning","Supervised Learning","Unsupervised Learning","Reinforcement Learning","Deep Learning","Generative AI","LLMs","Image Models","Audio Models","Video Models"] },
      { id: "p0t3", title: "Training vs Inference", subtopics: ["What is Training?","What is Inference?","Why Training is expensive","Why Inference is cheaper"] },
      { id: "p0t4", title: "Models & Parameters", subtopics: ["What is a model?","Model architecture","Parameters","Weights","Hyperparameters","Checkpoints"] },
    ],
  },
  {
    id: "p1", phase: "PHASE 01", title: "Deep Learning Basics",
    desc: "Only what an AI engineer needs. No mathematics beyond intuition.",
    weeks: "1-2 weeks",
    topics: [
      { id: "p1t1", title: "Neural Networks", subtopics: ["Neurons","Layers","Forward Pass","Loss","Backpropagation (intuition only)","Why Neural Networks work"] },
      { id: "p1t2", title: "Deep Learning", subtopics: ["What makes a network 'Deep'","CNN (high level)","RNN","Why Deep Learning changed AI"] },
      { id: "p1t3", title: "Why RNNs Failed", subtopics: ["Sequential computation","Vanishing gradients","Long-term memory problem","Slow training"] },
    ],
  },
  {
    id: "p2", phase: "PHASE 02", title: "Transformers",
    desc: "The architecture powering every modern LLM — built from first principles.",
    weeks: "2-3 weeks",
    topics: [
      { id: "p2t1", title: "The Big Idea Behind Transformers", subtopics: ["Parallelization","Attention","Sequence modeling","Why Transformers replaced RNNs"] },
      { id: "p2t2", title: "Tokens", subtopics: ["Tokenization","BPE","SentencePiece","Token IDs","Special Tokens"] },
      { id: "p2t3", title: "Embeddings", subtopics: ["Word embeddings","Token embeddings","Positional embeddings","Semantic meaning"] },
      { id: "p2t4", title: "Attention Mechanism", subtopics: ["Query","Key","Value","Similarity scores","Softmax"] },
      { id: "p2t5", title: "Self-Attention", subtopics: ["How one token attends to others","Context understanding"] },
      { id: "p2t6", title: "Multi-Head Attention", subtopics: ["Why multiple heads","Different relationships learned"] },
      { id: "p2t7", title: "Transformer Architecture", subtopics: ["Encoder","Decoder","Decoder-only models","Feed Forward Network","Residual Connections","Layer Normalization"] },
    ],
  },
  {
    id: "p3", phase: "PHASE 03", title: "Large Language Models",
    desc: "Understanding what LLMs are, how they differ, and how to use them effectively.",
    weeks: "2-3 weeks",
    topics: [
      { id: "p3t1", title: "What is an LLM?", subtopics: ["Next-token prediction","Language modeling","Scaling Laws","Emergent abilities"] },
      { id: "p3t2", title: "Foundation Models", subtopics: ["Definition","Examples","Fine-tuned models","Instruction models"] },
      { id: "p3t3", title: "Closed vs Open Models", subtopics: ["GPT","Claude","Gemini","Llama","Qwen","Mistral","DeepSeek"] },
      { id: "p3t4", title: "Context & Context Window", subtopics: ["Context","Prompt","Conversation history","Context Window","Token limits"] },
      { id: "p3t5", title: "Inference Parameters", subtopics: ["Temperature","Top-K","Top-P","Frequency Penalty","Presence Penalty","Seed","Max Tokens","Stop Sequences"] },
      { id: "p3t6", title: "Hallucinations", subtopics: ["Why they happen","Detection","Prevention"] },
    ],
  },
  {
    id: "p4", phase: "PHASE 04", title: "Prompt Engineering",
    desc: "The craft of communicating with models — from zero-shot to structured output.",
    weeks: "1-2 weeks",
    topics: [
      { id: "p4t1", title: "Prompt Engineering Fundamentals", subtopics: ["Zero Shot","One Shot","Few Shot","Chain of Thought","Self Consistency","Role Prompting","Persona Prompting"] },
      { id: "p4t2", title: "Prompt Engineering Best Practices", subtopics: ["Delimiters","Explicit instructions","Step-by-step reasoning","Output formatting","Constraints","Examples","Prompt templates"] },
      { id: "p4t3", title: "System Prompts", subtopics: ["System Prompt","User Prompt","Assistant Prompt","Prompt hierarchy"] },
      { id: "p4t4", title: "Structured Outputs", subtopics: ["JSON mode","JSON Schema","Function outputs","Validation"] },
      { id: "p4t5", title: "Streaming", subtopics: ["Streaming responses","Token streaming","UX considerations"] },
    ],
  },
  {
    id: "p5", phase: "PHASE 05", title: "Working with Models",
    desc: "APIs, tools, and multimodal capabilities — the practical layer.",
    weeks: "1-2 weeks",
    topics: [
      { id: "p5t1", title: "Model APIs", subtopics: ["Chat Completions","Responses API","Batch APIs","Embeddings API"] },
      { id: "p5t2", title: "Function Calling / Tool Calling", subtopics: ["Tool definitions","Tool selection","Tool execution","Multiple tools","Parallel tools"] },
      { id: "p5t3", title: "Multimodal Models", subtopics: ["Text","Images","Audio","Video","OCR","Vision models"] },
    ],
  },
  {
    id: "p6", phase: "PHASE 06", title: "Retrieval Augmented Generation (RAG)",
    desc: "Give LLMs access to your data without retraining them.",
    weeks: "2-3 weeks",
    topics: [
      { id: "p6t1", title: "Why RAG?", subtopics: ["Knowledge limitations","Hallucination reduction"] },
      { id: "p6t2", title: "Embeddings (Deep Dive)", subtopics: ["Vector representations","Similarity","Cosine similarity"] },
      { id: "p6t3", title: "Vector Databases", subtopics: ["Pinecone","Qdrant","Weaviate","Milvus","Chroma","pgvector"] },
      { id: "p6t4", title: "Vector Search", subtopics: ["ANN Search","kNN","Similarity search"] },
      { id: "p6t5", title: "Semantic Search", subtopics: ["Keyword Search","Hybrid Search","Semantic Search"] },
      { id: "p6t6", title: "Chunking", subtopics: ["Fixed","Recursive","Semantic","Parent-child","Sliding Window"] },
      { id: "p6t7", title: "RAG Architecture", subtopics: ["Document ingestion","Chunking step","Embedding step","Vector DB storage","Retrieval","Prompt assembly","LLM generation","Answer output"] },
      { id: "p6t8", title: "Advanced Retrieval", subtopics: ["Hybrid Search","Re-ranking","Metadata filtering","Query rewriting","Multi-query retrieval"] },
      { id: "p6t9", title: "Advanced RAG", subtopics: ["Agentic RAG","Corrective RAG","Self-RAG","Graph RAG","Adaptive RAG"] },
    ],
  },
  {
    id: "p7", phase: "PHASE 07", title: "AI Agents",
    desc: "Building systems that plan, reason, act, and remember across multiple steps.",
    weeks: "2-3 weeks",
    topics: [
      { id: "p7t1", title: "Agentic AI", subtopics: ["What makes an AI Agent","Agent vs Workflow"] },
      { id: "p7t2", title: "AI Agents", subtopics: ["Planning","Reasoning","Acting","Reflection"] },
      { id: "p7t3", title: "Memory", subtopics: ["Short-term memory","Long-term memory","Semantic memory","Episodic memory"] },
      { id: "p7t4", title: "Context Engineering", subtopics: ["Context assembly","Context compression","Context prioritization"] },
      { id: "p7t5", title: "ReAct Pattern", subtopics: ["Thought","Action","Observation"] },
      { id: "p7t6", title: "Agentic Patterns", subtopics: ["Reflection","Reflexion","Plan and Execute","Supervisor","Multi-Agent","Router","Evaluator","Debate","Critic"] },
      { id: "p7t7", title: "Human in the Loop", subtopics: ["Interrupts","Approval","Review","Checkpoints"] },
    ],
  },
  {
    id: "p8", phase: "PHASE 08", title: "LangGraph",
    desc: "Build stateful, multi-actor agent graphs with fine-grained control.",
    weeks: "2-3 weeks",
    topics: [
      { id: "p8t1", title: "LangChain Overview", subtopics: ["Components","Chains","Runnables"] },
      { id: "p8t2", title: "LangGraph Fundamentals", subtopics: ["Nodes","Edges","State","Reducers","Commands","Messages","Graph execution"] },
      { id: "p8t3", title: "Building Graphs", subtopics: ["START node","END node","Conditional edges","Parallel execution","Branching","Loops","State updates"] },
      { id: "p8t4", title: "Memory in LangGraph", subtopics: ["Checkpointers","Persistent memory","Conversation memory"] },
      { id: "p8t5", title: "Multi-Agent Systems", subtopics: ["Supervisor","Worker Agents","Shared state","Communication"] },
    ],
  },
  {
    id: "p9", phase: "PHASE 09", title: "Model Optimization",
    desc: "Adapt, compress, and tune models for your use case and constraints.",
    weeks: "2-3 weeks",
    topics: [
      { id: "p9t1", title: "Fine-Tuning", subtopics: ["Full Fine-Tuning","LoRA","QLoRA","PEFT","When to fine-tune vs RAG"] },
      { id: "p9t2", title: "RLHF", subtopics: ["Human feedback","Preference datasets","Reward model","PPO (high level)"] },
      { id: "p9t3", title: "Distillation", subtopics: ["Teacher model","Student model","Smaller models"] },
      { id: "p9t4", title: "Quantization", subtopics: ["FP16","INT8","INT4","GGUF","AWQ","GPTQ"] },
    ],
  },
  {
    id: "p10", phase: "PHASE 10", title: "Model Context Protocol (MCP)",
    desc: "The standard for connecting AI models to external tools and data sources.",
    weeks: "1-2 weeks",
    topics: [
      { id: "p10t1", title: "MCP Overview", subtopics: ["Why MCP exists","Architecture"] },
      { id: "p10t2", title: "Local MCP", subtopics: ["Local servers","Local tools"] },
      { id: "p10t3", title: "Remote MCP", subtopics: ["Hosted servers","Authentication","Security"] },
      { id: "p10t4", title: "MCP Clients", subtopics: ["IDE integrations","Desktop apps","Agent frameworks"] },
      { id: "p10t5", title: "Building MCP Servers", subtopics: ["Tools","Resources","Prompts","Transport","Authentication"] },
    ],
  },
  {
    id: "p11", phase: "PHASE 11", title: "Production AI Systems",
    desc: "Observability, evaluation, guardrails, cost control, and security at scale.",
    weeks: "2-3 weeks",
    topics: [
      { id: "p11t1", title: "AI Observability", subtopics: ["LangSmith","Langfuse","OpenTelemetry","Prompt tracing","Token tracing"] },
      { id: "p11t2", title: "AI Evaluation (Evals)", subtopics: ["LLM-as-a-Judge","Human evaluation","Golden datasets","Regression testing"] },
      { id: "p11t3", title: "AI Guardrails", subtopics: ["Input validation","Output validation","Prompt injection defense","Jailbreak prevention","PII detection","Content moderation"] },
      { id: "p11t4", title: "Cost Optimization", subtopics: ["Prompt optimization","Caching","Model routing","Batch inference","Token reduction","Smaller models"] },
      { id: "p11t5", title: "AI Security", subtopics: ["Prompt Injection","Data Leakage","Tool Abuse","Supply Chain Risks","Secret Management"] },
    ],
  },
  {
    id: "p12", phase: "PHASE 12", title: "Production Deployment",
    desc: "Ship AI systems that are reliable, scalable, and maintainable.",
    weeks: "2-3 weeks",
    topics: [
      { id: "p12t1", title: "Building AI Applications", subtopics: ["Chatbots","AI Search","AI Copilots","Document QA","Coding assistants"] },
      { id: "p12t2", title: "AI Architecture Patterns", subtopics: ["Stateless vs Stateful","Streaming","Background jobs","Queues","Caching","Rate limiting"] },
      { id: "p12t3", title: "Serving Models", subtopics: ["Cloud APIs","Self-hosted inference","Inference servers","GPUs","CPU inference"] },
      { id: "p12t4", title: "Production Best Practices", subtopics: ["Logging","Monitoring","Retry strategies","Fallback models","Versioning","A/B testing","Canary releases"] },
    ],
  },
  {
    id: "p13", phase: "PHASE 13", title: "Ecosystem Overview",
    desc: "Know what's available without needing to master everything.",
    weeks: "1 week",
    topics: [
      { id: "p13t1", title: "Frameworks", subtopics: ["LangChain","LangGraph","LlamaIndex","Haystack","DSPy","PydanticAI","AutoGen","CrewAI","Semantic Kernel","OpenAI Agents SDK"] },
      { id: "p13t2", title: "Models", subtopics: ["GPT","Claude","Gemini","Llama","Qwen","Mistral","DeepSeek","Phi"] },
      { id: "p13t3", title: "Vector Databases", subtopics: ["Pinecone","Weaviate","Qdrant","Chroma","Milvus","pgvector"] },
      { id: "p13t4", title: "Observability Tools", subtopics: ["LangSmith","Langfuse","Helicone","OpenLIT"] },
      { id: "p13t5", title: "Deployment Tools", subtopics: ["Docker","Kubernetes (basics)","vLLM","Ollama","LM Studio","Hugging Face Inference Endpoints"] },
    ],
  },
];

/* pre-compute all IDs */
const ALL_TOPIC_IDS = ROADMAP.flatMap(p => p.topics.map(t => t.id));
const ALL_SUB_IDS   = ROADMAP.flatMap(p => p.topics.flatMap(t => t.subtopics.map((_, i) => `${t.id}_s${i}`)));
const ALL_IDS       = [...ALL_TOPIC_IDS, ...ALL_SUB_IDS];
const TOTAL         = ALL_IDS.length; // 72 topics + 348 subtopics = 420

/* ─── STORAGE ───────────────────────────────────────────────────────────── */
const KEY = "ai_readiness_v2";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } };
const save = (s: Record<string, boolean>)  => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore storage errors */ } };

/* ─── HELPERS ───────────────────────────────────────────────────────────── */
const getStatus = (done: number, total: number): "queued" | "in-progress" | "operational" => {
  if (done === 0)     return "queued";
  if (done === total) return "operational";
  return "in-progress";
};
const STATUS_LABEL: Record<"queued" | "in-progress" | "operational", string>  = { queued: "QUEUED", "in-progress": "IN PROGRESS", operational: "OPERATIONAL" };
const STATUS_COLOR: Record<"queued" | "in-progress" | "operational", string>  = { queued: "#4a5568", "in-progress": "#f6ad55", operational: "#68d391" };
const STATUS_BG: Record<"queued" | "in-progress" | "operational", string>     = { queued: "#1a202c", "in-progress": "#2d2006", operational: "#0d2617" };

/* ─── APP ───────────────────────────────────────────────────────────────── */
export default function AIReadinessTracker() {
  const [checked, setChecked]   = useState(load);
  const [expanded, setExpanded] = useState(() => Object.fromEntries(ROADMAP.map(p => [p.id, false])));
  const [filter, setFilter]     = useState("all"); // all | in-progress | operational | queued

  useEffect(() => save(checked), [checked]);

  const totalChecked = useMemo(() => ALL_IDS.filter(id => checked[id]).length, [checked]);
  const pct = Math.round((totalChecked / TOTAL) * 100);

  const tick = (id: string) => setChecked((prev: Record<string, boolean>) => ({ ...prev, [id]: !prev[id] }));

  const markPhase = (phase: typeof ROADMAP[0], val: boolean) => {
    const ids = [
      ...phase.topics.map((t: typeof ROADMAP[0]["topics"][0]) => t.id),
      ...phase.topics.flatMap((t: typeof ROADMAP[0]["topics"][0]) => t.subtopics.map((_: string, i: number) => `${t.id}_s${i}`)),
    ];
    setChecked((prev: Record<string, boolean>) => { const n = {...prev}; ids.forEach(id => n[id] = val); return n; });
  };

  const markTopic = (topic: typeof ROADMAP[0]["topics"][0], val: boolean) => {
    const ids = [topic.id, ...topic.subtopics.map((_: string, i: number) => `${topic.id}_s${i}`)];
    setChecked((prev: Record<string, boolean>) => { const n = {...prev}; ids.forEach(id => n[id] = val); return n; });
  };

  const resetAll = () => { if (confirm("Reset all progress?")) setChecked({}); };

  /* per-phase stats */
  const phaseStats = useMemo(() => ROADMAP.map(phase => {
    const subIds = phase.topics.flatMap(t => t.subtopics.map((_, i) => `${t.id}_s${i}`));
    const allIds = [...phase.topics.map(t => t.id), ...subIds];
    const done   = allIds.filter(id => checked[id]).length;
    return { total: allIds.length, done, status: getStatus(done, allIds.length) };
  }), [checked]);

  /* segmented progress bar (14 phases) */
  const segments = phaseStats.map(s => ({
    pct: s.total / TOTAL * 100,
    filled: s.done / s.total,
    status: s.status,
  }));

  const visiblePhases = ROADMAP.filter((_p, i) =>
    filter === "all" ? true : phaseStats[i].status === filter
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0d1117", color: "#c9d1d9", fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace", fontSize: 16 }}>

      {/* ── STICKY HEADER ── */}
      <div style={{ position: "sticky", top: 0, zIndex: 200, background: "#0d1117", borderBottom: "1px solid #21262d", padding: "16px 24px 14px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>

          {/* top bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
            <span style={{ color: "#58a6ff", fontSize: 14, letterSpacing: "0.05em" }}>
              system://<span style={{ color: "#79c0ff" }}>ai-engineer-readiness</span>
            </span>
            <button onClick={resetAll} style={{ background: "none", border: "1px solid #30363d", color: "#8b949e", borderRadius: 4, padding: "4px 12px", cursor: "pointer", fontSize: 11, fontFamily: "inherit", letterSpacing: "0.05em" }}>
              Reset progress
            </button>
          </div>

          {/* big stat + label */}
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 52, fontWeight: 700, color: "#f0f6fc", lineHeight: 1 }}>{pct}%</span>
            <div>
              <div style={{ color: "#58a6ff", fontWeight: 700, fontSize: 13, letterSpacing: "0.08em" }}>
                BUILD IN PROGRESS
                <span style={{ color: "#8b949e", fontWeight: 400, marginLeft: 8 }}>— {totalChecked} / {TOTAL} items checked off</span>
              </div>
              <div style={{ marginTop: 4, fontSize: 11, color: "#8b949e" }}>
                72 topics · 348 subtopics · 14 phases
              </div>
            </div>
          </div>

          {/* segmented progress bar */}
          <div style={{ display: "flex", gap: 2, height: 8, borderRadius: 4, overflow: "hidden", marginBottom: 12 }}>
            {segments.map((seg, i) => (
              <div key={i} style={{ flex: seg.pct, background: "#21262d", borderRadius: 2, overflow: "hidden" }}>
                <div style={{
                  height: "100%",
                  width: `${seg.filled * 100}%`,
                  background: seg.status === "operational" ? "#238636" : seg.status === "in-progress" ? "#9e6a03" : "#21262d",
                  transition: "width 0.3s",
                }} />
              </div>
            ))}
          </div>

          {/* legend + filter */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <div style={{ display: "flex", gap: 16, fontSize: 11 }}>
              {[["queued","#4a5568"],["in-progress","#f6ad55"],["operational","#68d391"]].map(([s, c]) => (
                <span key={s} style={{ display: "flex", alignItems: "center", gap: 5, color: "#8b949e" }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: c, display: "inline-block" }} />
                  {s}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {["all","in-progress","operational","queued"].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  background: filter === f ? "#21262d" : "none",
                  border: filter === f ? "1px solid #388bfd" : "1px solid #30363d",
                  color: filter === f ? "#f0f6fc" : "#8b949e",
                  borderRadius: 4, padding: "3px 10px", cursor: "pointer",
                  fontSize: 11, fontFamily: "inherit", letterSpacing: "0.04em",
                  textTransform: filter === f && f !== "all" ? "capitalize" : undefined,
                }}>
                  {f === "all" ? "All" : f === "in-progress" ? "In progress" : f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 16px 80px" }}>

        {visiblePhases.map((phase) => {
          const idx  = ROADMAP.indexOf(phase);
          const stat = phaseStats[idx];
          const isOpen = expanded[phase.id];
          const allDone = stat.status === "operational";
          const borderCol = stat.status === "operational" ? "#238636" : stat.status === "in-progress" ? "#9e6a03" : "#21262d";

          return (
            <div key={phase.id} style={{ marginBottom: 12, border: `1px solid ${borderCol}`, borderRadius: 8, overflow: "hidden", background: "#161b22" }}>

              {/* Phase header row */}
              <div
                onClick={() => setExpanded(prev => ({ ...prev, [phase.id]: !prev[phase.id] }))}
                style={{ display: "flex", alignItems: "center", padding: "14px 18px", cursor: "pointer", gap: 12, userSelect: "none", background: isOpen ? "#1c2128" : "#161b22" }}
              >
                {/* chevron */}
                <span style={{ color: "#8b949e", fontSize: 14, transition: "transform 0.2s", display: "inline-block", transform: isOpen ? "rotate(90deg)" : "rotate(0deg)", minWidth: 14 }}>›</span>

                {/* phase label */}
                <span style={{ fontSize: 11, color: "#8b949e", letterSpacing: "0.1em", minWidth: 70 }}>{phase.phase}</span>

                {/* title */}
                <span style={{ fontWeight: 700, fontSize: 14, color: "#f0f6fc", flex: 1 }}>{phase.title}</span>

                {/* weeks */}
                <span style={{ fontSize: 11, color: "#8b949e", marginRight: 12 }}>{phase.weeks}</span>

                {/* status badge */}
                <span style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
                  padding: "3px 8px", borderRadius: 4,
                  background: STATUS_BG[stat.status],
                  color: STATUS_COLOR[stat.status],
                  border: `1px solid ${STATUS_COLOR[stat.status]}40`,
                  minWidth: 90, textAlign: "center",
                }}>
                  {STATUS_LABEL[stat.status]}
                </span>

                {/* count */}
                <span style={{ fontSize: 14, color: "#8b949e", minWidth: 40, textAlign: "right" }}>
                  {stat.done}/{stat.total}
                </span>
              </div>

              {/* Expanded body */}
              {isOpen && (
                <div style={{ borderTop: `1px solid ${borderCol}40` }}>
                  {/* desc + mark-all */}
                  <div style={{ padding: "12px 18px 10px 44px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, borderBottom: "1px solid #21262d", flexWrap: "wrap" }}>
                    <span style={{ color: "#8b949e", fontSize: 14, fontStyle: "italic" }}>{phase.desc}</span>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => markPhase(phase, true)} style={{ background: "#0d2617", border: "1px solid #238636", color: "#68d391", borderRadius: 4, padding: "4px 12px", cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>
                        ✓ mark entire phase complete
                      </button>
                      {allDone && (
                        <button onClick={() => markPhase(phase, false)} style={{ background: "#1a202c", border: "1px solid #30363d", color: "#8b949e", borderRadius: 4, padding: "4px 12px", cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>
                          ↩ unmark
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Topics */}
                  {phase.topics.map((topic) => {
                    const topicSubIds = topic.subtopics.map((_, i) => `${topic.id}_s${i}`);
                    const subDone = topicSubIds.filter(id => checked[id]).length;
                    const topicStatus = getStatus(
                      (checked[topic.id] ? 1 : 0) + subDone,
                      1 + topic.subtopics.length
                    );

                    return (
                      <div key={topic.id} style={{ borderBottom: "1px solid #21262d" }}>
                        {/* Topic row */}
                        <div style={{ display: "flex", alignItems: "center", padding: "10px 18px 10px 44px", gap: 10 }}>
                          {/* section header label */}
                          <div style={{ flex: 1 }}>
                            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: STATUS_COLOR[topicStatus], textTransform: "uppercase" }}>
                              {topic.title}
                            </span>
                          </div>
                          <button
                            onClick={() => markTopic(topic, !checked[topic.id] || subDone < topic.subtopics.length)}
                            style={{ background: "none", border: "none", color: "#8b949e", cursor: "pointer", fontSize: 11, fontFamily: "inherit", padding: "2px 0" }}
                          >
                            {subDone === topic.subtopics.length ? "✓ done" : `${subDone}/${topic.subtopics.length}`}
                          </button>
                        </div>

                        {/* Topic-level checkbox */}
                        <div style={{ padding: "4px 18px 4px 56px" }}>
                          <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", padding: "5px 0" }}>
                            <CheckBox checked={!!checked[topic.id]} onChange={() => tick(topic.id)} color={STATUS_COLOR[topicStatus]} />
                            <span style={{ color: checked[topic.id] ? "#68d391" : "#c9d1d9", fontSize: 14, textDecoration: checked[topic.id] ? "line-through" : "none", opacity: checked[topic.id] ? 0.7 : 1 }}>
                              {topic.title} — concept understood
                            </span>
                          </label>
                        </div>

                        {/* Subtopics */}
                        {topic.subtopics.map((sub, i) => {
                          const sid = `${topic.id}_s${i}`;
                          const done = !!checked[sid];
                          return (
                            <label key={sid} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 18px 5px 70px", cursor: "pointer" }}>
                              <CheckBox checked={done} onChange={() => tick(sid)} color="#58a6ff" />
                              <span style={{ color: done ? "#58a6ff" : "#8b949e", fontSize: 14, textDecoration: done ? "line-through" : "none", opacity: done ? 0.6 : 1 }}>
                                {sub}
                              </span>
                            </label>
                          );
                        })}

                        <div style={{ height: 6 }} />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {visiblePhases.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#8b949e" }}>
            No phases match this filter.
          </div>
        )}

        <div style={{ textAlign: "center", color: "#30363d", fontSize: 11, marginTop: 40, letterSpacing: "0.05em" }}>
          system://ai-engineer-readiness · Applied AI Engineering 2026
        </div>
      </div>
    </div>
  );
}

/* ─── CHECKBOX COMPONENT ────────────────────────────────────────────────── */
function CheckBox({ checked, onChange, color }: { checked: boolean; onChange: () => void; color: string }) {
  return (
    <div
      onClick={onChange}
      style={{
        width: 16, height: 16, borderRadius: 3, flexShrink: 0,
        border: `1.5px solid ${checked ? color : "#30363d"}`,
        background: checked ? color : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.15s", cursor: "pointer",
      }}
    >
      {checked && <span style={{ color: "#0d1117", fontSize: 10, fontWeight: 900, lineHeight: 1 }}>✓</span>}
    </div>
  );
}
