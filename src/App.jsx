import { useState, useEffect } from "react";

const skills = [
  {
    id: "touch",
    icon: "🎯",
    title: "First Touch & Control",
    subtitle: "The skill that separates good from elite",
    color: "#1A0A2E",
    accent: "#C084FC",
    why: "Your speed is already a weapon — but if your first touch isn't clean, you're wasting it. A perfect first touch ADDS to your pace because you're already moving while others are still controlling. Messi's first touch is what makes his dribbling look effortless — the ball is always exactly where he needs it. For a left-footed player, getting your touch sharp on BOTH sides of your body opens up the entire field.",
    keyConcepts: [
      "Your first touch should move the ball INTO space, away from the defender — never dead at your feet",
      "Practice receiving across your body: balls to your right should be swept across to your left foot in one motion",
      "Use EVERY surface: inside of left foot, outside of left foot, sole, thigh, chest — each sets up a different next move",
      "Under pressure, cushion the ball with a soft touch; in space, push it forward into your stride",
      "The ball-wall drill is king: 50 reps each side, varying height and speed, every single day",
    ],
    proExamples: [
      { name: "Lionel Messi", note: "Left-footed — first touch is like velcro, always sets up his next move" },
      { name: "Son Heung-min", note: "Left-footed, quick — incredible touch at full speed" },
      { name: "Marta", note: "Left-footed legend — silky control in tight spaces" },
    ],
    videos: [
      { title: "5 Essential First Touch Drills Every Player Should Master", search: "5 essential first touch drills soccer Become Elite", channel: "Search YouTube" },
      { title: "Messi First Touch Compilation — Why It's the Best", search: "Messi first touch compilation analysis why best", channel: "Search YouTube" },
      { title: "First Touch Training You Can Do Alone (Wall Work)", search: "first touch training alone wall drills soccer", channel: "Search YouTube" },
      { title: "How to Control the Ball at Speed", search: "how to control ball at speed running soccer tutorial", channel: "Search YouTube" },
    ],
    drill: "Wall drill: stand 5 yards from a wall. Pass with your left foot, control the rebound with your right (inside, outside, sole). Then reverse. 3 sets of 20 each side. Progress to one-touch only — pass and redirect in a single motion."
  },
  {
    id: "finishing",
    icon: "🔥",
    title: "Finishing Technique",
    subtitle: "Turn half-chances into goals",
    color: "#2D0A0A",
    accent: "#F87171",
    why: "You've got the speed to create chances — now you need the composure and variety to put them away. The best left-footed strikers don't just blast it; they have 4-5 different finishes they can pull out depending on what the keeper and defense give them. Messi scores 80% of his goals with his left foot because he has mastered finesse, power, chips, curlers, and placement from every angle.",
    keyConcepts: [
      "Side-foot placement (inside of left foot): most reliable finish — aim for far post, low and hard",
      "Driven laces shot: for power — strike through the center of the ball, keep it low",
      "Curled finish (far post): open your body, wrap your left foot around the ball, aim inside the far post",
      "The chip: when the keeper rushes out — use a scooping motion under the ball with your left instep",
      "One-touch finish: DON'T take an extra touch — shoot first-time off crosses and cutbacks",
    ],
    proExamples: [
      { name: "Robin van Persie", note: "Left-footed — master of the volley and first-time finish" },
      { name: "Messi", note: "Left-footed — finesse & placement from every angle imaginable" },
      { name: "Mohamed Salah", note: "Left-footed, quick — deadly curling finish cutting in from the right" },
    ],
    videos: [
      { title: "3 Finishing Techniques Every Striker Must Master", search: "3 finishing techniques striker must master soccer", channel: "Search YouTube" },
      { title: "How to Finish Like Salah — Curling Left Foot Finish", search: "how to finish like Salah curling left foot tutorial", channel: "Search YouTube" },
      { title: "Van Persie Best Left Foot Goals — Technique Breakdown", search: "Robin van Persie best left foot goals technique", channel: "Search YouTube" },
      { title: "Finishing Drills You Can Do With a Partner", search: "finishing drills striker partner soccer training", channel: "Search YouTube" },
    ],
    drill: "Set up 5 cones across the top of the box at different angles. A partner plays you a pass at each cone. Finish with: (1) side-foot placement, (2) driven laces, (3) curled far post, (4) first-time finish, (5) chip. Rotate through 3 times."
  },
  {
    id: "positioning",
    icon: "👻",
    title: "Movement & Positioning",
    subtitle: "Be invisible, then lethal",
    color: "#0A1A2E",
    accent: "#60A5FA",
    why: "Speed without smart movement is just running. The best strikers don't outrun defenders — they DISAPPEAR from them and reappear in deadly positions. This is about learning WHERE to be and WHEN to move: the shoulder of the last defender, the blindside run, checking to come short then spinning in behind. Your pace makes all of these runs 10x more dangerous.",
    keyConcepts: [
      "Live on the shoulder of the last defender — stay as close to offside as possible without crossing",
      "The blindside run: when the defender watches the ball, dart into the space behind them",
      "Check-to-go: come short toward the ball to draw the CB out, then spin and run in behind",
      "Diagonal runs are harder to track than straight runs — always angle your movement",
      "Create space for others: sometimes your run pulls a defender away to open space for a teammate",
    ],
    proExamples: [
      { name: "Messi", note: "Master of finding pockets of space between the lines" },
      { name: "Son Heung-min", note: "Left-footed — devastating runs behind the defense" },
      { name: "Thierry Henry", note: "Left-footed — drifted wide then curved runs into the box" },
    ],
    videos: [
      { title: "Striker Movement Off the Ball — How to Get Free", search: "striker movement off the ball get free soccer tutorial", channel: "Search YouTube" },
      { title: "Son Heung-min Movement Analysis — Runs & Positioning", search: "Son Heung-min movement analysis runs positioning", channel: "Search YouTube" },
      { title: "How to Make Runs as a Striker — Check to Go", search: "how to make runs striker check to go tutorial", channel: "Search YouTube" },
      { title: "Thierry Henry Positioning Masterclass", search: "Thierry Henry positioning movement analysis striker", channel: "Search YouTube" },
    ],
    drill: "In your next scrimmage, set a personal rule: before every pass comes into the final third, make a run. Even if you don't get the ball, practice the timing. Count how many runs you make in one half — aim for 15+."
  },
  {
    id: "weakfoot",
    icon: "🦶",
    title: "Weak Foot Development",
    subtitle: "Turn your right foot from liability to weapon",
    color: "#1A2E0A",
    accent: "#86EFAC",
    why: "Here's the truth: defenders know you're left-footed. At higher levels, they'll show you onto your right foot every time. If your right foot is reliable for passing, receiving, and basic finishing, you become nearly impossible to defend. You don't need a world-class right foot — you just need one that doesn't give the ball away.",
    keyConcepts: [
      "Start with passing: right-foot passes against a wall, 50/day until it feels natural",
      "Progress to receiving: take first touches with your right foot in warm-ups and rondos",
      "Then finishing: practice simple side-foot finishes with your right from 10-12 yards",
      "In training, challenge yourself to use only your right foot for one full drill per session",
      "The goal isn't 50/50 — it's making your right foot reliable enough that defenders respect it",
    ],
    proExamples: [
      { name: "Son Heung-min", note: "Left-footed but scores regularly with his right — makes him unpredictable" },
      { name: "Griezmann", note: "Left-footed — developed his right foot to elite level over his career" },
      { name: "Messi", note: "Left-dominant but his right-foot goals are more common than people think" },
    ],
    videos: [
      { title: "How to Improve Your Weak Foot in 30 Days", search: "how to improve weak foot 30 days soccer training", channel: "Search YouTube" },
      { title: "Weak Foot Training Routine — Solo Drills", search: "weak foot training routine solo drills soccer", channel: "Search YouTube" },
      { title: "Son Heung-min Both Feet Goals Compilation", search: "Son Heung-min both feet goals left right compilation", channel: "Search YouTube" },
    ],
    drill: "Daily routine (10 min): 30 right-foot wall passes (inside foot), 20 right-foot juggles, 10 right-foot shots on goal from inside the box. Track your accuracy week over week. In 30 days you'll notice a massive difference."
  },
  {
    id: "dribbling",
    icon: "💨",
    title: "Dribbling & 1v1 Moves",
    subtitle: "Combine your pace with technique to be unplayable",
    color: "#2E1A0A",
    accent: "#FBBF24",
    why: "You already have the speed to beat defenders — but the best dribblers don't just rely on pace. They use a change of direction or a skill move to freeze the defender, THEN explode past them. As a lefty, you have a natural advantage cutting inside from the left wing or turning onto your left from central areas. Master 2-3 go-to moves and you'll be devastating.",
    keyConcepts: [
      "The Salah cut: receive on the right wing, cut inside onto your left foot, curl to far post",
      "Stepover + explode: do 1-2 stepovers with your right foot, then push the ball left and accelerate",
      "Body feint: drop your shoulder one way, push the ball the other — simple but deadly at speed",
      "Know when to dribble vs. pass — 1v1 in the box? Take them on. 3 defenders nearby? Find the pass",
      "Keep the ball close: quick small touches when a defender is tight, bigger touches to push into space",
    ],
    proExamples: [
      { name: "Messi", note: "Close control at speed — uses body feints more than flashy skills" },
      { name: "Arjen Robben", note: "Left-footed — his signature cut inside from the right was unstoppable" },
      { name: "Salah", note: "Left-footed — uses pace + the inside cut to devastating effect" },
    ],
    videos: [
      { title: "Arjen Robben Signature Move — Cut Inside Tutorial", search: "Arjen Robben cut inside left foot tutorial how to", channel: "Search YouTube" },
      { title: "5 Easy Skill Moves That Actually Work in Games", search: "5 easy skill moves that work in games soccer", channel: "Search YouTube" },
      { title: "How to Beat a Defender 1v1 — Dribbling at Speed", search: "how to beat defender 1v1 dribbling speed soccer", channel: "Search YouTube" },
      { title: "Salah Dribbling Analysis — Why He's So Hard to Stop", search: "Salah dribbling analysis why hard to stop cutting inside", channel: "Search YouTube" },
    ],
    drill: "Set up 5 cones in a line (2 yards apart). Dribble through with: (1) inside-left only, (2) outside-left only, (3) alternating feet. At the last cone, do your go-to move and sprint to a mini goal. Time yourself and track improvement."
  },
  {
    id: "linkup",
    icon: "🔗",
    title: "Link-Up & Combination Play",
    subtitle: "Make everyone around you better",
    color: "#0A2E1A",
    accent: "#34D399",
    why: "Modern strikers can't just wait for the ball in the box. You need to drop into midfield, play quick one-twos, lay the ball off, and spin into space. Good link-up play means your midfielders love playing with you because you make them look good — and the ball keeps coming your way.",
    keyConcepts: [
      "The give-and-go (wall pass): play it and immediately sprint past the defender for the return",
      "Hold-up play: receive with your back to goal, shield with your body, lay it off or turn",
      "Third-man runs: play the ball to a teammate and run — they play it to a THIRD player who finds you",
      "One-touch passing in tight spaces: keep the ball moving fast so defenders can't set",
      "Show for the ball: check toward midfield with a sharp movement to give your team an outlet",
    ],
    proExamples: [
      { name: "Messi", note: "Best combination player ever — one-touch passing is elite" },
      { name: "Thierry Henry", note: "Left-footed — dropped deep, linked play, then burst forward" },
      { name: "Griezmann", note: "Left-footed — exceptional at combining in tight spaces" },
    ],
    videos: [
      { title: "How to Play as a Lone Striker — Link Up Play", search: "how to play lone striker link up play combining soccer", channel: "Search YouTube" },
      { title: "Give and Go / Wall Pass Tutorial", search: "give and go wall pass tutorial soccer striker", channel: "Search YouTube" },
      { title: "Thierry Henry — Complete Striker Analysis (Link-Up)", search: "Thierry Henry complete striker analysis link up play", channel: "Search YouTube" },
    ],
    drill: "3-player drill: Player A (you) checks short, receives from Player B, lays it off one-touch to Player C, then spins and runs. Player C plays you through on goal. Repeat 10x, rotate roles. Focus on the quality of your layoff and the sharpness of your spin."
  },
  {
    id: "study",
    icon: "📺",
    title: "Film Study & Game IQ",
    subtitle: "Watch the best — become the best",
    color: "#1E1E1E",
    accent: "#FCD34D",
    why: "The fastest way to improve your positioning and decision-making is to study pros who play like you. You're quick and left-footed — so watch Son, Salah, Messi, Marta, Henry. Pause, predict, and compare. Understanding WHY they move where they do will make you smarter on the pitch without any physical effort.",
    keyConcepts: [
      "Watch with purpose: pick ONE thing to focus on (runs, first touch, where they are when the ball is wide)",
      "Pause and predict: when a cross or through ball is about to come, where would YOU position?",
      "Study your own film: where did you stand when your team had the ball? Were you offering a passing lane?",
      "Before matches, learn the opposing CB's weaknesses: slow turning? Weak in the air? Exploit it.",
      "Watch USWNT and NWSL games — the women's game has incredible tactical examples for strikers",
    ],
    proExamples: [
      { name: "Son Heung-min", note: "Your closest pro comparison: left-footed, lightning quick, great finisher" },
      { name: "Marta", note: "Best female player ever — left-footed creativity and technique" },
      { name: "Thierry Henry", note: "Left-footed striker who combined speed, intelligence, and technique" },
    ],
    videos: [
      { title: "Son Heung-min Tactical Analysis — Movement & Goals", search: "Son Heung-min tactical analysis movement goals 2024", channel: "Search YouTube" },
      { title: "Marta Skills & Goals — Best Women's Player Ever", search: "Marta skills goals best women's player compilation", channel: "Search YouTube" },
      { title: "How to Analyze Your Own Game Film as a Striker", search: "how to analyze own game film striker soccer", channel: "Search YouTube" },
      { title: "Thierry Henry All Goals Arsenal — Left Foot Mastery", search: "Thierry Henry best goals Arsenal left foot analysis", channel: "Search YouTube" },
    ],
    drill: "Pick one match per week featuring Son or Salah. Watch only the first half, tracking ONLY their off-ball movement. Note: how many runs do they make? How many times do they check their shoulder? Where do they stand when the ball is on the opposite wing?"
  },
];

const skillTags = [
  { id: "touch", label: "🎯 Touch", color: "#C084FC" },
  { id: "finishing", label: "🔥 Finishing", color: "#F87171" },
  { id: "positioning", label: "👻 Movement", color: "#60A5FA" },
  { id: "weakfoot", label: "🦶 Weak Foot", color: "#86EFAC" },
  { id: "dribbling", label: "💨 Dribbling", color: "#FBBF24" },
  { id: "linkup", label: "🔗 Link-Up", color: "#34D399" },
  { id: "study", label: "📺 Film Study", color: "#FCD34D" },
  { id: "general", label: "⚽ General", color: "#999" },
];

const weeklyPlan = [
  { day: "Monday", focus: "Wall Work: 50 first-touch reps each foot + 20 right-foot finishes", category: "touch, weakfoot" },
  { day: "Tuesday", focus: "Film Study: Watch 1 half focused on Son or Salah's movement", category: "study" },
  { day: "Wednesday", focus: "Finishing Circuit: 5 cones, 5 types of finish, 3 rounds + dribbling cones", category: "finishing, dribbling" },
  { day: "Thursday", focus: "Combination Play: Give-and-go drills + hold-up practice with a partner", category: "linkup" },
  { day: "Friday", focus: "Pre-match: Study opposing CB for 10 min + visualize your runs", category: "study, positioning" },
  { day: "Weekend", focus: "MATCH DAY → Post-match: How many runs did I make? How many shots? 1 thing to improve.", category: "all" },
];

export default function StrikerGuide() {
  const [activeSkill, setActiveSkill] = useState(null);
  const [showPlan, setShowPlan] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [checkedDrills, setCheckedDrills] = useState({});

  const [playlist, setPlaylist] = useState([]);
  const [newUrl, setNewUrl] = useState("");
  const [newNote, setNewNote] = useState("");
  const [newTag, setNewTag] = useState("general");
  const [playlistLoaded, setPlaylistLoaded] = useState(false);
  const [filterTag, setFilterTag] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editNote, setEditNote] = useState("");

  const [showSharePanel, setShowSharePanel] = useState(false);
  const [showImportPanel, setShowImportPanel] = useState(false);
  const [shareCode, setShareCode] = useState("");
  const [importCode, setImportCode] = useState("");
  const [importPreview, setImportPreview] = useState(null);
  const [importStatus, setImportStatus] = useState("");
  const [copiedShare, setCopiedShare] = useState(false);

  const storageGet = async (key) => {
    try { if (window.storage && window.storage.get) { const r = await window.storage.get(key); return r ? r.value : null; } } catch {}
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const storageSet = async (key, value) => {
    try { if (window.storage && window.storage.set) { await window.storage.set(key, value); return; } } catch {}
    try { localStorage.setItem(key, value); } catch {}
  };

  useEffect(() => { (async () => { const d = await storageGet("striker-playlist"); if (d) try { setPlaylist(JSON.parse(d)); } catch {} setPlaylistLoaded(true); })(); }, []);
  useEffect(() => { if (playlistLoaded) storageSet("striker-playlist", JSON.stringify(playlist)); }, [playlist, playlistLoaded]);

  const extractTitle = (url) => { try { const u = new URL(url); if (u.hostname.includes("youtube") || u.hostname.includes("youtu.be")) return "YouTube Video"; if (u.hostname.includes("tiktok")) return "TikTok Video"; if (u.hostname.includes("instagram")) return "Instagram Reel"; if (u.hostname.includes("vimeo")) return "Vimeo Video"; return u.hostname.replace("www.", ""); } catch { return "Video Link"; } };
  const getPlatformEmoji = (url) => { try { const u = new URL(url); if (u.hostname.includes("youtube") || u.hostname.includes("youtu.be")) return "🔴"; if (u.hostname.includes("tiktok")) return "🎵"; if (u.hostname.includes("instagram")) return "📷"; if (u.hostname.includes("vimeo")) return "🔵"; return "🔗"; } catch { return "🔗"; } };

  const addToPlaylist = () => { const t = newUrl.trim(); if (!t) return; const url = t.includes(".") && !t.startsWith("http") ? "https://" + t : t; setPlaylist(prev => [{ id: Date.now().toString(), url, note: newNote.trim(), tag: newTag, addedAt: new Date().toLocaleDateString() }, ...prev]); setNewUrl(""); setNewNote(""); setNewTag("general"); };
  const removeFromPlaylist = (id) => setPlaylist(prev => prev.filter(p => p.id !== id));
  const startEdit = (item) => { setEditingId(item.id); setEditNote(item.note); };
  const saveEdit = (id) => { setPlaylist(prev => prev.map(p => p.id === id ? { ...p, note: editNote } : p)); setEditingId(null); setEditNote(""); };
  const filteredPlaylist = filterTag === "all" ? playlist : playlist.filter(p => p.tag === filterTag);
  const toggleDrill = (day) => setCheckedDrills(prev => ({ ...prev, [day]: !prev[day] }));

  const generateShareCode = () => { const c = playlist.map(p => ({ u: p.url, n: p.note || "", t: p.tag, d: p.addedAt || "" })); setShareCode("STP1:" + btoa(unescape(encodeURIComponent(JSON.stringify(c))))); setShowSharePanel(true); setShowImportPanel(false); setCopiedShare(false); };
  const copyShareCode = () => { navigator.clipboard.writeText(shareCode).then(() => { setCopiedShare(true); setTimeout(() => setCopiedShare(false), 3000); }).catch(() => { const el = document.getElementById("share-code-field"); if (el) { el.select(); document.execCommand("copy"); setCopiedShare(true); } }); };
  const previewImport = () => { setImportStatus(""); try { const c = importCode.trim(); if (!c.startsWith("STP1:")) throw new Error(); const j = decodeURIComponent(escape(atob(c.slice(5)))); const items = JSON.parse(j).map((p, i) => ({ id: "imp_" + Date.now() + "_" + i, url: p.u, note: p.n || "", tag: p.t || "general", addedAt: p.d || new Date().toLocaleDateString() })); setImportPreview(items); } catch { setImportStatus("error"); setImportPreview(null); } };
  const confirmImport = () => { if (!importPreview) return; const existing = new Set(playlist.map(p => p.url)); setPlaylist(prev => [...importPreview.filter(p => !existing.has(p.url)), ...prev]); setImportStatus("success"); setImportPreview(null); setImportCode(""); setTimeout(() => { setImportStatus(""); setShowImportPanel(false); }, 2500); };

  const activeData = skills.find(s => s.id === activeSkill);

  // Shared sub-components as inline render functions
  const renderVideoList = (videos, accent) => videos.map((v, i) => (
    <a key={i} href={`https://www.youtube.com/results?search_query=${encodeURIComponent(v.search)}`} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "12px", background: "#00000030", borderRadius: "8px", padding: "12px 14px", marginBottom: "6px", textDecoration: "none", border: "1px solid #ffffff10" }}>
      <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: "#FF000022", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", flexShrink: 0 }}>▶</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: "13px", color: "#eee", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v.title}</div>
        <div style={{ fontSize: "11px", color: "#888" }}>Click to search on YouTube →</div>
      </div>
    </a>
  ));

  const renderPlaylistItem = (item) => {
    const tag = skillTags.find(t => t.id === item.tag) || skillTags[skillTags.length - 1];
    const isEditing = editingId === item.id;
    return (
      <div key={item.id} style={{ display: "flex", gap: "12px", alignItems: "flex-start", padding: "12px 14px", background: "#00000030", borderRadius: "8px", marginBottom: "6px", border: "1px solid #ffffff08" }}>
        <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: tag.color + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", flexShrink: 0, marginTop: "2px" }}>{getPlatformEmoji(item.url)}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: "13px", color: "#ddd", fontWeight: 600, textDecoration: "none", display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{extractTitle(item.url)} <span style={{ color: "#555", fontWeight: 400, marginLeft: "6px", fontSize: "11px" }}>↗</span></a>
          <div style={{ fontSize: "11px", color: "#555", fontFamily: "monospace", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginBottom: "4px" }}>{item.url}</div>
          {isEditing ? (
            <div style={{ display: "flex", gap: "6px", marginTop: "4px" }}>
              <input type="text" value={editNote} onChange={e => setEditNote(e.target.value)} onKeyDown={e => e.key === "Enter" && saveEdit(item.id)} autoFocus style={{ flex: 1, background: "#0A0A0A", border: "1px solid #F4724544", borderRadius: "6px", padding: "6px 10px", color: "#ccc", fontSize: "12px", outline: "none" }} placeholder="Edit note..." />
              <button onClick={() => saveEdit(item.id)} style={{ background: "#F47245", border: "none", borderRadius: "6px", padding: "4px 10px", cursor: "pointer", fontSize: "11px", fontWeight: 700, color: "#0A0A0A" }}>Save</button>
              <button onClick={() => setEditingId(null)} style={{ background: "transparent", border: "1px solid #333", borderRadius: "6px", padding: "4px 8px", cursor: "pointer", fontSize: "11px", color: "#666" }}>✕</button>
            </div>
          ) : item.note && <div onClick={() => startEdit(item)} style={{ fontSize: "12px", color: "#999", lineHeight: 1.4, cursor: "pointer", fontStyle: "italic" }} title="Click to edit">"{item.note}"</div>}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
            <span style={{ fontSize: "10px", color: tag.color, fontFamily: "monospace", background: tag.color + "15", padding: "2px 8px", borderRadius: "10px" }}>{tag.label}</span>
            <span style={{ fontSize: "10px", color: "#444", fontFamily: "monospace" }}>{item.addedAt}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", flexShrink: 0 }}>
          {!item.note && !isEditing && <button onClick={() => startEdit(item)} style={{ background: "transparent", border: "1px solid #333", borderRadius: "6px", padding: "4px 8px", cursor: "pointer", fontSize: "10px", color: "#666", fontFamily: "monospace" }} title="Add note">✏️</button>}
          <button onClick={() => removeFromPlaylist(item.id)} style={{ background: "transparent", border: "1px solid #333", borderRadius: "6px", padding: "4px 8px", cursor: "pointer", fontSize: "10px", color: "#666", fontFamily: "monospace" }} title="Remove">🗑️</button>
        </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A0A", color: "#E8E8E8", fontFamily: "'Georgia', 'Times New Roman', serif" }}>
      {/* Hero */}
      <div style={{ background: "linear-gradient(145deg, #0A0A0A 0%, #2D0A1A 40%, #0A0A0A 100%)", padding: "48px 24px 40px", textAlign: "center", borderBottom: "1px solid #222" }}>
        <div style={{ fontSize: "14px", letterSpacing: "4px", color: "#F47245", textTransform: "uppercase", marginBottom: "12px", fontFamily: "monospace" }}>
          THE LEFT-FOOTED STRIKER'S PLAYBOOK
        </div>
        <h1 style={{ fontSize: "clamp(26px, 5vw, 40px)", fontWeight: 400, margin: "0 0 12px", lineHeight: 1.2, color: "#F0F0F0" }}>
          Speed Meets Skill
        </h1>
        <p style={{ fontSize: "15px", color: "#999", maxWidth: "520px", margin: "0 auto 24px", lineHeight: 1.6 }}>
          You've got the pace. Now sharpen the technique, touches, and movement to become unstoppable. Curated for left-footed strikers who want to level up.
        </p>
        <div style={{ display: "inline-block", background: "#2D0A1A", border: "1px solid #3D1A2A", borderRadius: "8px", padding: "12px 20px", fontSize: "13px", color: "#F47245", fontFamily: "monospace" }}>
          ⚽ Study: Messi · Son · Salah · Henry · Van Persie · Marta · Robben
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: "32px 20px", maxWidth: "720px", margin: "0 auto" }}>
        {/* Skill Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "12px", marginBottom: "24px" }}>
          {skills.map((skill) => (
            <button key={skill.id} onClick={() => { setActiveSkill(activeSkill === skill.id ? null : skill.id); setShowPlan(false); setShowPlaylist(false); }} style={{ background: activeSkill === skill.id ? skill.color : "#151515", border: activeSkill === skill.id ? `2px solid ${skill.accent}` : "1px solid #2a2a2a", borderRadius: "10px", padding: "16px 14px", cursor: "pointer", textAlign: "left", transition: "all 0.2s ease", transform: activeSkill === skill.id ? "scale(1.02)" : "scale(1)" }}>
              <div style={{ fontSize: "24px", marginBottom: "6px" }}>{skill.icon}</div>
              <div style={{ fontSize: "14px", fontWeight: 700, color: activeSkill === skill.id ? skill.accent : "#ccc", fontFamily: "monospace", marginBottom: "2px" }}>{skill.title}</div>
              <div style={{ fontSize: "11px", color: activeSkill === skill.id ? "#ddd" : "#666", lineHeight: 1.4 }}>{skill.subtitle}</div>
            </button>
          ))}
        </div>

        {/* Toggle Buttons */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
          <button onClick={() => { setShowPlan(!showPlan); setActiveSkill(null); setShowPlaylist(false); }} style={{ flex: 1, background: showPlan ? "#1a1a2e" : "#151515", border: showPlan ? "2px solid #F47245" : "1px solid #2a2a2a", borderRadius: "10px", padding: "14px", cursor: "pointer", textAlign: "center" }}>
            <span style={{ fontSize: "13px", fontFamily: "monospace", color: showPlan ? "#F47245" : "#999", letterSpacing: "2px", textTransform: "uppercase" }}>📋 Weekly Plan</span>
          </button>
          <button onClick={() => { setShowPlaylist(!showPlaylist); setActiveSkill(null); setShowPlan(false); }} style={{ flex: 1, background: showPlaylist ? "#1a2016" : "#151515", border: showPlaylist ? "2px solid #F47245" : "1px solid #2a2a2a", borderRadius: "10px", padding: "14px", cursor: "pointer", textAlign: "center" }}>
            <span style={{ fontSize: "13px", fontFamily: "monospace", color: showPlaylist ? "#F47245" : "#999", letterSpacing: "2px", textTransform: "uppercase" }}>🎬 My Playlist {playlist.length > 0 ? `(${playlist.length})` : ""}</span>
          </button>
        </div>

        {/* Expanded Skill */}
        {activeData && !showPlan && !showPlaylist && (
          <div style={{ background: activeData.color, border: `1px solid ${activeData.accent}33`, borderRadius: "14px", padding: "28px 24px", animation: "fadeIn 0.3s ease" }}>
            <div style={{ marginBottom: "28px" }}>
              <div style={{ fontSize: "11px", fontFamily: "monospace", color: activeData.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "8px" }}>WHY THIS MATTERS</div>
              <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#ddd", margin: 0 }}>{activeData.why}</p>
            </div>
            <div style={{ marginBottom: "28px" }}>
              <div style={{ fontSize: "11px", fontFamily: "monospace", color: activeData.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>KEY CONCEPTS</div>
              {activeData.keyConcepts.map((c, i) => (
                <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "8px", fontSize: "13px", lineHeight: 1.6, color: "#ccc" }}>
                  <span style={{ color: activeData.accent, fontFamily: "monospace", flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</span>
                  <span>{c}</span>
                </div>
              ))}
            </div>
            <div style={{ marginBottom: "28px" }}>
              <div style={{ fontSize: "11px", fontFamily: "monospace", color: activeData.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>PROS TO STUDY</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {activeData.proExamples.map((p, i) => (
                  <div key={i} style={{ background: "#00000040", borderRadius: "8px", padding: "10px 14px", flex: "1 1 200px" }}>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: activeData.accent, marginBottom: "2px" }}>{p.name}</div>
                    <div style={{ fontSize: "12px", color: "#aaa", lineHeight: 1.4 }}>{p.note}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: "28px" }}>
              <div style={{ fontSize: "11px", fontFamily: "monospace", color: activeData.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>🎬 VIDEO STUDY LIST</div>
              {renderVideoList(activeData.videos, activeData.accent)}
            </div>
            <div style={{ background: `${activeData.accent}15`, border: `1px solid ${activeData.accent}33`, borderRadius: "10px", padding: "16px" }}>
              <div style={{ fontSize: "11px", fontFamily: "monospace", color: activeData.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "8px" }}>🏋️ PRACTICE DRILL</div>
              <p style={{ fontSize: "13px", lineHeight: 1.7, color: "#ccc", margin: 0 }}>{activeData.drill}</p>
            </div>
          </div>
        )}

        {/* Weekly Plan */}
        {showPlan && (
          <div style={{ background: "#1a1a2e", border: "1px solid #F4724533", borderRadius: "14px", padding: "28px 24px" }}>
            <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#F47245", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "6px" }}>WEEKLY TRAINING PLAN</div>
            <p style={{ fontSize: "13px", color: "#999", marginBottom: "20px", lineHeight: 1.6 }}>Supplement your team training with this striker-specific schedule. Focus on touch and technique daily — these are the reps that compound over time.</p>
            {weeklyPlan.map((day, i) => (
              <div key={i} onClick={() => toggleDrill(day.day)} style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "14px", background: checkedDrills[day.day] ? "#F4724515" : "#00000030", borderRadius: "8px", marginBottom: "6px", cursor: "pointer", border: checkedDrills[day.day] ? "1px solid #F4724533" : "1px solid transparent", transition: "all 0.15s ease" }}>
                <div style={{ width: "22px", height: "22px", borderRadius: "6px", border: checkedDrills[day.day] ? "2px solid #F47245" : "2px solid #444", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", flexShrink: 0, marginTop: "1px", color: "#F47245" }}>{checkedDrills[day.day] ? "✓" : ""}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: checkedDrills[day.day] ? "#F47245" : "#ccc", fontFamily: "monospace", marginBottom: "2px" }}>{day.day}</div>
                  <div style={{ fontSize: "13px", color: checkedDrills[day.day] ? "#bbb" : "#888", lineHeight: 1.5, textDecoration: checkedDrills[day.day] ? "line-through" : "none" }}>{day.focus}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Playlist */}
        {showPlaylist && (
          <div style={{ background: "#0f1612", border: "1px solid #F4724533", borderRadius: "14px", padding: "28px 24px", animation: "fadeIn 0.3s ease" }}>
            <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#F47245", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "6px" }}>MY VIDEO PLAYLIST</div>
            <p style={{ fontSize: "13px", color: "#777", marginBottom: "20px", lineHeight: 1.6 }}>Paste links to videos you find helpful — YouTube, TikTok, Instagram, anything. Tag them by skill and build your personal study library.</p>

            {/* Add form */}
            <div style={{ background: "#00000040", borderRadius: "10px", padding: "16px", marginBottom: "20px", border: "1px solid #F4724520" }}>
              <input type="text" value={newUrl} onChange={e => setNewUrl(e.target.value)} onKeyDown={e => e.key === "Enter" && addToPlaylist()} placeholder="Paste a video URL here..." style={{ width: "100%", background: "#0A0A0A", border: "1px solid #333", borderRadius: "8px", padding: "12px 14px", color: "#eee", fontSize: "14px", fontFamily: "monospace", outline: "none", marginBottom: "10px", boxSizing: "border-box" }} />
              <input type="text" value={newNote} onChange={e => setNewNote(e.target.value)} onKeyDown={e => e.key === "Enter" && addToPlaylist()} placeholder="Add a note (optional) — e.g. 'Great first touch drill at 2:15'" style={{ width: "100%", background: "#0A0A0A", border: "1px solid #333", borderRadius: "8px", padding: "10px 14px", color: "#ccc", fontSize: "13px", outline: "none", marginBottom: "10px", boxSizing: "border-box" }} />
              <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap", marginBottom: "12px" }}>
                <div style={{ fontSize: "11px", color: "#888", fontFamily: "monospace", marginRight: "4px" }}>TAG:</div>
                {skillTags.map(tag => (
                  <button key={tag.id} onClick={() => setNewTag(tag.id)} style={{ background: newTag === tag.id ? tag.color + "25" : "transparent", border: newTag === tag.id ? `1px solid ${tag.color}` : "1px solid #333", borderRadius: "20px", padding: "4px 10px", cursor: "pointer", fontSize: "11px", color: newTag === tag.id ? tag.color : "#888", fontFamily: "monospace", whiteSpace: "nowrap" }}>{tag.label}</button>
                ))}
              </div>
              <button onClick={addToPlaylist} disabled={!newUrl.trim()} style={{ width: "100%", background: newUrl.trim() ? "#F47245" : "#333", border: "none", borderRadius: "8px", padding: "11px", cursor: newUrl.trim() ? "pointer" : "not-allowed", fontSize: "13px", fontWeight: 700, color: newUrl.trim() ? "#0A0A0A" : "#666", fontFamily: "monospace", letterSpacing: "1px" }}>+ ADD TO PLAYLIST</button>
            </div>

            {/* Filter */}
            {playlist.length > 0 && (
              <div style={{ display: "flex", gap: "6px", marginBottom: "16px", flexWrap: "wrap", alignItems: "center" }}>
                <div style={{ fontSize: "11px", color: "#555", fontFamily: "monospace", marginRight: "4px" }}>FILTER:</div>
                <button onClick={() => setFilterTag("all")} style={{ background: filterTag === "all" ? "#F4724520" : "transparent", border: filterTag === "all" ? "1px solid #F47245" : "1px solid #2a2a2a", borderRadius: "20px", padding: "3px 10px", cursor: "pointer", fontSize: "11px", color: filterTag === "all" ? "#F47245" : "#666", fontFamily: "monospace" }}>All ({playlist.length})</button>
                {skillTags.filter(tag => playlist.some(p => p.tag === tag.id)).map(tag => {
                  const count = playlist.filter(p => p.tag === tag.id).length;
                  return <button key={tag.id} onClick={() => setFilterTag(filterTag === tag.id ? "all" : tag.id)} style={{ background: filterTag === tag.id ? tag.color + "20" : "transparent", border: filterTag === tag.id ? `1px solid ${tag.color}` : "1px solid #2a2a2a", borderRadius: "20px", padding: "3px 10px", cursor: "pointer", fontSize: "11px", color: filterTag === tag.id ? tag.color : "#666", fontFamily: "monospace" }}>{tag.label} ({count})</button>;
                })}
              </div>
            )}

            {/* Items */}
            {filteredPlaylist.length === 0 && playlist.length === 0 && (
              <div style={{ textAlign: "center", padding: "32px 16px", color: "#444" }}>
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>🎬</div>
                <div style={{ fontSize: "13px", lineHeight: 1.6, color: "#555" }}>Your playlist is empty! Find videos from the skill sections above or paste any link you discover.</div>
              </div>
            )}
            {filteredPlaylist.map(renderPlaylistItem)}

            {/* Share/Import */}
            <div style={{ marginTop: "20px", paddingTop: "16px", borderTop: "1px solid #ffffff10" }}>
              <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
                <button onClick={() => { if (!showSharePanel) generateShareCode(); else setShowSharePanel(false); setShowImportPanel(false); }} disabled={playlist.length === 0} style={{ flex: 1, background: showSharePanel ? "#F4724515" : "#00000030", border: showSharePanel ? "1px solid #F4724544" : "1px solid #ffffff10", borderRadius: "8px", padding: "10px", cursor: playlist.length > 0 ? "pointer" : "not-allowed", fontSize: "12px", fontFamily: "monospace", color: showSharePanel ? "#F47245" : (playlist.length > 0 ? "#999" : "#444"), letterSpacing: "1px" }}>📤 SHARE MY PLAYLIST</button>
                <button onClick={() => { setShowImportPanel(!showImportPanel); setShowSharePanel(false); setImportCode(""); setImportPreview(null); setImportStatus(""); }} style={{ flex: 1, background: showImportPanel ? "#7C3AED15" : "#00000030", border: showImportPanel ? "1px solid #7C3AED44" : "1px solid #ffffff10", borderRadius: "8px", padding: "10px", cursor: "pointer", fontSize: "12px", fontFamily: "monospace", color: showImportPanel ? "#A78BFA" : "#999", letterSpacing: "1px" }}>📥 IMPORT VIDEOS</button>
              </div>
              {showSharePanel && (
                <div style={{ background: "#F4724508", border: "1px solid #F4724522", borderRadius: "10px", padding: "16px", marginBottom: "12px", animation: "fadeIn 0.2s ease" }}>
                  <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#F47245", letterSpacing: "2px", marginBottom: "8px" }}>SHARE CODE</div>
                  <p style={{ fontSize: "12px", color: "#888", lineHeight: 1.5, marginBottom: "10px" }}>Copy this code and text it. They paste it into "Import Videos" to get all your picks.</p>
                  <textarea id="share-code-field" readOnly value={shareCode} onClick={e => e.target.select()} style={{ width: "100%", background: "#0A0A0A", border: "1px solid #333", borderRadius: "8px", padding: "10px", color: "#777", fontSize: "11px", fontFamily: "monospace", resize: "none", height: "60px", outline: "none", wordBreak: "break-all", boxSizing: "border-box" }} />
                  <button onClick={copyShareCode} style={{ marginTop: "8px", width: "100%", background: copiedShare ? "#F4724530" : "#F47245", border: "none", borderRadius: "8px", padding: "10px", cursor: "pointer", fontSize: "12px", fontWeight: 700, color: copiedShare ? "#F47245" : "#0A0A0A", fontFamily: "monospace", letterSpacing: "1px" }}>{copiedShare ? "✓ COPIED!" : "COPY CODE"}</button>
                </div>
              )}
              {showImportPanel && (
                <div style={{ background: "#7C3AED08", border: "1px solid #7C3AED22", borderRadius: "10px", padding: "16px", marginBottom: "12px", animation: "fadeIn 0.2s ease" }}>
                  <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#A78BFA", letterSpacing: "2px", marginBottom: "8px" }}>IMPORT VIDEOS</div>
                  {importStatus === "success" ? (
                    <div style={{ textAlign: "center", padding: "20px" }}>
                      <div style={{ fontSize: "28px", marginBottom: "8px" }}>✅</div>
                      <div style={{ fontSize: "14px", color: "#F47245", fontWeight: 700, fontFamily: "monospace" }}>Videos imported!</div>
                    </div>
                  ) : (
                    <>
                      <p style={{ fontSize: "12px", color: "#888", lineHeight: 1.5, marginBottom: "10px" }}>Paste a share code to add someone's video picks to your playlist.</p>
                      <textarea value={importCode} onChange={e => { setImportCode(e.target.value); setImportPreview(null); setImportStatus(""); }} placeholder="Paste share code here (starts with STP1:)..." style={{ width: "100%", background: "#0A0A0A", border: importStatus === "error" ? "1px solid #F8717166" : "1px solid #333", borderRadius: "8px", padding: "10px", color: "#ccc", fontSize: "12px", fontFamily: "monospace", resize: "none", height: "60px", outline: "none", wordBreak: "break-all", boxSizing: "border-box" }} />
                      {importStatus === "error" && <div style={{ fontSize: "11px", color: "#F87171", marginTop: "6px", fontFamily: "monospace" }}>⚠ Invalid code — make sure you copied the full code including "STP1:"</div>}
                      {!importPreview && <button onClick={previewImport} disabled={!importCode.trim()} style={{ marginTop: "8px", width: "100%", background: importCode.trim() ? "#A78BFA" : "#333", border: "none", borderRadius: "8px", padding: "10px", cursor: importCode.trim() ? "pointer" : "not-allowed", fontSize: "12px", fontWeight: 700, color: importCode.trim() ? "#0A0A0A" : "#666", fontFamily: "monospace", letterSpacing: "1px" }}>PREVIEW IMPORT</button>}
                      {importPreview && (
                        <div style={{ marginTop: "12px" }}>
                          <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#A78BFA", marginBottom: "8px" }}>Found {importPreview.length} video{importPreview.length !== 1 ? "s" : ""}:</div>
                          <div style={{ maxHeight: "160px", overflowY: "auto", background: "#00000030", borderRadius: "8px", padding: "8px", marginBottom: "10px" }}>
                            {importPreview.map((item, i) => {
                              const tag = skillTags.find(t => t.id === item.tag) || skillTags[skillTags.length - 1];
                              return <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderBottom: i < importPreview.length - 1 ? "1px solid #ffffff08" : "none" }}><span style={{ fontSize: "14px" }}>{getPlatformEmoji(item.url)}</span><div style={{ flex: 1, minWidth: 0, fontSize: "12px", color: "#ccc", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{extractTitle(item.url)}{item.note && <span style={{ color: "#777", fontStyle: "italic" }}> — {item.note}</span>}</div><span style={{ fontSize: "9px", color: tag.color, fontFamily: "monospace", background: tag.color + "15", padding: "2px 6px", borderRadius: "8px", flexShrink: 0 }}>{tag.label}</span></div>;
                            })}
                          </div>
                          <div style={{ display: "flex", gap: "8px" }}>
                            <button onClick={confirmImport} style={{ flex: 1, background: "#F47245", border: "none", borderRadius: "8px", padding: "10px", cursor: "pointer", fontSize: "12px", fontWeight: 700, color: "#0A0A0A", fontFamily: "monospace", letterSpacing: "1px" }}>✓ ADD ALL TO MY PLAYLIST</button>
                            <button onClick={() => { setImportPreview(null); setImportCode(""); }} style={{ background: "transparent", border: "1px solid #333", borderRadius: "8px", padding: "10px 14px", cursor: "pointer", fontSize: "12px", color: "#666", fontFamily: "monospace" }}>Cancel</button>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
            {playlist.length > 0 && (
              <div style={{ marginTop: "12px", paddingTop: "12px", borderTop: "1px solid #ffffff08", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "11px", color: "#444", fontFamily: "monospace" }}>{playlist.length} video{playlist.length !== 1 ? "s" : ""} saved · Auto-saved</span>
                <button onClick={() => { if (confirm("Clear your entire playlist?")) setPlaylist([]); }} style={{ background: "transparent", border: "1px solid #333", borderRadius: "6px", padding: "5px 12px", cursor: "pointer", fontSize: "11px", color: "#555", fontFamily: "monospace" }}>Clear All</button>
              </div>
            )}
          </div>
        )}

        {/* Bottom Quote */}
        {!activeData && !showPlan && !showPlaylist && (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "#555" }}>
            <div style={{ fontSize: "18px", fontStyle: "italic", color: "#777", marginBottom: "12px", lineHeight: 1.6 }}>
              "I always have the ball in my mind. Always. Even when I was sleeping."
            </div>
            <div style={{ fontSize: "13px", fontFamily: "monospace", color: "#555" }}>— Marta</div>
            <div style={{ marginTop: "24px", fontSize: "12px", color: "#444" }}>↑ Tap a skill above to explore ↑</div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        button:hover { opacity: 0.92; }
      `}</style>
    </div>
  );
}
