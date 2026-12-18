(function () {
  "use strict";

  const STORAGE_KEY = "TARA_2_0_YASWANTH_STATE_V8";
  const DEFAULT_WALLET = 10000;

  // Localhost demo only: paste your Google AI Studio key here OR enter it in Senior & Settings UI
  const DEFAULT_GEMINI_API_KEY = "";
  const GEMINI_MODEL = "gemini-3.1-flash-lite";

  const I18N = {
    en: {
      slogan: "LEARN TODAY • SECURE TOMORROW",
      tagline: "Your Money, Your Security, Your Smart Assistant.",
      nav_dashboard: "Dashboard",
      nav_transactions: "Transactions",
      nav_transfer: "Demo Money Transfer",
      nav_emi: "EMI & Loans",
      nav_investments: "Investment Centre",
      nav_guardian: "Financial Guardian",
      nav_quiz: "50-Level Quiz",
      nav_certificate: "Certificate",
      nav_assistant: "TARA Assistant",
      nav_settings: "Senior & Settings",
      senior_mode: "Senior Mode",
      voice_cmd: "Voice Command",
      dash_title: "Smart Financial Dashboard",
      add_tx: "Add Transaction",
      demo_transfer: "Demo Transfer",
      scan_scam: "Scan Message",
      total_income: "Total Income",
      total_expenses: "Total Expenses",
      available_balance: "Available Balance",
      monthly_savings: "Monthly Savings"
    },
    te: {
      slogan: "ఈరోజే నేర్చుకోండి • రేపటిని సురక్షితం చేసుకోండి",
      tagline: "మీ డబ్బు, మీ భద్రత, మీ స్మార్ట్ సహాయకురాలు.",
      nav_dashboard: "డాష్‌బోర్డ్",
      nav_transactions: "లావాదేవీలు",
      nav_transfer: "డెమో మనీ ట్రాన్స్‌ఫర్",
      nav_emi: "EMI & లోన్లు",
      nav_investments: "పెట్టుబడి కేంద్రం",
      nav_guardian: "ఫైనాన్షియల్ గార్డియన్",
      nav_quiz: "50-లెవెల్ క్విజ్",
      nav_certificate: "సర్టిఫికేట్",
      nav_assistant: "తారా సహాయకురాలు",
      nav_settings: "సీనియర్ & సెట్టింగ్స్",
      senior_mode: "సీనియర్ మోడ్",
      voice_cmd: "వాయిస్ కమాండ్",
      dash_title: "స్మార్ట్ ఫైనాన్షియల్ డాష్‌బోర్డ్",
      add_tx: "లావాదేవీ చేర్చండి",
      demo_transfer: "డెమో బదిలీ",
      scan_scam: "మెసేజ్ తనిఖీ",
      total_income: "మొత్తం ఆదాయం",
      total_expenses: "మొత్తం ఖర్చులు",
      available_balance: "అందుబాటులో ఉన్న నిల్వ",
      monthly_savings: "నెలవారీ పొదుపు"
    }
  };

  const LOAN_PRESETS = {
    home: { title: "Home Loan EMI", amount: 1000000, rate: 8.5, months: 120 },
    car: { title: "Car Loan EMI", amount: 600000, rate: 9.0, months: 60 },
    education: { title: "Education Loan EMI", amount: 800000, rate: 8.8, months: 84 },
    personal: { title: "Personal Loan EMI", amount: 250000, rate: 12.0, months: 36 }
  };

  const QUIZ_BANK = [
    { topic: "Banking", q: "What is the main role of a bank?", opts: ["Safeguard deposits & provide banking services", "Print currency notes", "Collect income tax", "Set movie ticket prices"], ans: 0, exp: "Banks keep money safe, offer loans, and enable payments." },
    { topic: "UPI Safety", q: "When someone SENDS you money via UPI, what do you need to enter?", opts: ["Your UPI PIN", "Nothing—no PIN is required to receive money", "Your ATM PIN", "Your card CVV"], ans: 1, exp: "UPI PIN is only for sending/authorizing payments, never for receiving money." },
    { topic: "OTP Security", q: "What should you do if someone calls claiming to be bank staff and asks for your OTP?", opts: ["Share OTP immediately", "Never share OTP; hang up and call official bank number", "Send ₹1 to verify", "Install unknown app"], ans: 1, exp: "OTP is confidential—never share it with anyone." },
    { topic: "Budgeting", q: "In the 50/30/20 budgeting rule, what does 20% stand for?", opts: ["Savings & Investments", "Only snacks", "Only clothes", "Lottery tickets"], ans: 0, exp: "50% Needs, 30% Wants, 20% Savings & Investments." },
    { topic: "Phishing", q: "A message says 'Your account will be blocked in 1 hour, click this link'. What is it?", opts: ["Urgent scam / phishing attempt", "Official reward", "Free loan approval", "Safe tax refund"], ans: 0, exp: "False urgency + suspicious links are classic scam red flags." },
    { topic: "EMI", q: "What does EMI mean?", opts: ["Equated Monthly Installment", "Easy Money Interest", "Electronic Mail Index", "Extra Maturity Income"], ans: 0, exp: "EMI is a fixed monthly loan payment." },
    { topic: "Investments", q: "What does SIP stand for?", opts: ["Systematic Investment Plan", "Safe Interest Passbook", "Standard Income Policy", "Simple Insurance Plan"], ans: 0, exp: "SIP invests a regular sum over time; market returns vary." },
    { topic: "Compound Interest", q: "What is compound interest?", opts: ["Interest earned on principal plus past interest", "A one-time penalty", "Zero interest", "A bank fee"], ans: 0, exp: "Compounding helps money grow over longer periods." },
    { topic: "ATM Safety", q: "While entering your ATM PIN, what is good practice?", opts: ["Shield the keypad with your hand", "Write PIN on the card", "Ask strangers for help", "Leave receipt behind"], ans: 0, exp: "Always shield your PIN and keep your card details private." },
    { topic: "Digital Safety", q: "Before scanning a QR code to pay, what should you check?", opts: ["Payee name and amount", "Nothing at all", "Only the color", "Random link"], ans: 0, exp: "Always verify the recipient and amount before confirming." }
  ];

  const QUESTIONS_50 = Array.from({ length: 50 }, (_, idx) => {
    const item = QUIZ_BANK[idx % QUIZ_BANK.length];
    return { level: idx + 1, topic: item.topic, q: item.q, opts: item.opts, ans: item.ans, exp: item.exp };
  });

  function defaultState() {
    const today = new Date().toISOString().slice(0, 10);
    return {
      studentName: "Yaswanth B",
      language: "en",
      voiceGender: "female",
      geminiApiKey: DEFAULT_GEMINI_API_KEY,
      accessibility: { master: false, largeText: false, largeButtons: false, highContrast: false },
      transactions: [
        { id: "t-1", date: today, description: "Monthly Allowance", category: "Allowance / Salary", type: "income", amount: 5000 },
        { id: "t-2", date: today, description: "Study Books & Notes", category: "Education & Books", type: "expense", amount: 1200 },
        { id: "t-3", date: today, description: "Bus Pass", category: "Transport", type: "expense", amount: 400 }
      ],
      savingsGoal: { title: "Emergency & Study Fund", target: 20000 },
      walletBalance: DEFAULT_WALLET,
      walletHistory: [
        { txId: "SIM-1001", time: new Date().toLocaleTimeString(), action: "DEMO SEED", details: "Initial Demo Balance", amount: DEFAULT_WALLET, status: "SUCCESS" }
      ],
      quiz: { currentLevel: 1, completed: [], score: 0, certId: null, certDate: null },
      chat: [
        { sender: "tara", text: "Say 'TARA' anytime without clicking a button—I will say 'Cheppandi' and execute your commands with AI!" }
      ]
    };
  }

  let state = loadState();
  let pendingTx = null;
  let pendingTransfer = null;
  let ieChart = null, catChart = null, emiChart = null;

  let wakeActive = false;
  let wakeTimeout = null;
  let alwaysListenRecognizer = null;
  let alwaysListenEnabled = true;
  let isSpeakingNow = false;
  let lastProcessedPhrase = "";
  let lastProcessedTime = 0;

  const $ = (id) => document.getElementById(id);
  const inr = (n) => "₹" + Math.round(Number(n) || 0).toLocaleString("en-IN");
  const inr2 = (n) => "₹" + (Number(n) || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState(), ...JSON.parse(raw) } : defaultState();
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function getApiKey() {
    return (state.geminiApiKey || DEFAULT_GEMINI_API_KEY || "").trim();
  }

  function toast(msg, type = "info") {
    const box = $("toastContainer");
    if (!box) return;
    const div = document.createElement("div");
    div.className = `toast ${type}`;
    div.textContent = msg;
    box.appendChild(div);
    setTimeout(() => div.remove(), 4200);
  }

  function getActiveLangCode() {
    return state.language === "te" ? "te-IN" : "en-IN";
  }

  function pickVoice(langCode, gender) {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    const prefix = (langCode || "en-IN").slice(0, 2).toLowerCase();
    const langVoices = voices.filter((v) => (v.lang || "").toLowerCase().startsWith(prefix));
    const pool = langVoices.length ? langVoices : voices;

    const femaleHints = ["female", "woman", "girl", "zira", "samantha", "veena", "lekha", "shruti", "heera", "aria", "jenny", "sonia", "priya", "tara", "divya"];
    const maleHints = ["male", "man", "boy", "david", "mark", "ravi", "prabhat", "guy", "ryan", "arjun", "surya", "daniel", "alex"];

    const hints = gender === "male" ? maleHints : femaleHints;
    const antiHints = gender === "male" ? femaleHints : maleHints;

    const exact = pool.find((v) => {
      const name = (v.name || "").toLowerCase();
      return hints.some((h) => name.includes(h)) && !antiHints.some((a) => name.includes(a));
    });
    if (exact) return exact;

    const partial = pool.find((v) => hints.some((h) => (v.name || "").toLowerCase().includes(h)));
    if (partial) return partial;

    if (pool.length > 1) return gender === "male" ? pool[pool.length - 1] : pool[0];
    return pool[0] || null;
  }

  function speak(text) {
    if (!text || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    isSpeakingNow = true;

    const langCode = getActiveLangCode();
    const u = new SpeechSynthesisUtterance(String(text));
    u.lang = langCode;
    const chosen = pickVoice(langCode, state.voiceGender || "female");
    if (chosen) u.voice = chosen;
    u.pitch = state.voiceGender === "male" ? 0.88 : 1.12;
    u.rate = 0.98;

    u.onend = () => { isSpeakingNow = false; };
    u.onerror = () => { isSpeakingNow = false; };

    window.speechSynthesis.speak(u);
  }

  function narrateAction(enText, teText, showToast = false) {
    const msg = state.language === "te" ? (teText || enText) : (enText || teText);
    if (!msg) return;
    if (showToast) toast(msg, "info");
    speak(msg);
  }

  function ensureSettingsControlsUI() {
    const profileForm = $("profileSettingsForm");
    if (!profileForm) return;

    if (!$("settingsVoiceGender")) {
      const wrap = document.createElement("div");
      wrap.className = "form-group";
      wrap.innerHTML = `
        <label for="settingsVoiceGender">TARA Voice (Male / Female)</label>
        <select id="settingsVoiceGender">
          <option value="female">Female Voice</option>
          <option value="male">Male Voice</option>
        </select>
      `;
      const submitBtn = profileForm.querySelector('button[type="submit"]');
      profileForm.insertBefore(wrap, submitBtn || null);
      $("settingsVoiceGender").value = state.voiceGender || "female";

      $("settingsVoiceGender").addEventListener("change", (e) => {
        state.voiceGender = e.target.value === "male" ? "male" : "female";
        saveState();
        narrateAction(
          state.voiceGender === "male" ? "Switched TARA voice to male." : "Switched TARA voice to female.",
          state.voiceGender === "male" ? "తారా వాయిస్‌ను మగ వాయిస్‌కు మార్చాను." : "తారా వాయిస్‌ను ఆడ వాయిస్‌కు మార్చాను.",
          true
        );
      });
    }

    if (!$("settingsGeminiApiKey")) {
      const keyWrap = document.createElement("div");
      keyWrap.className = "form-group";
      keyWrap.innerHTML = `
        <label for="settingsGeminiApiKey">Gemini API Key (Localhost Demo Only)</label>
        <input type="password" id="settingsGeminiApiKey" placeholder="AIzaSy..." autocomplete="off" />
      `;
      const submitBtn = profileForm.querySelector('button[type="submit"]');
      profileForm.insertBefore(keyWrap, submitBtn || null);
      $("settingsGeminiApiKey").value = getApiKey();
    }

    updateApiBadge();
  }

  function updateApiBadge() {
    const chatPage = $("page-assistant");
    if (!chatPage) return;
    let badge = $("geminiApiStatusBadge");
    if (!badge) {
      badge = document.createElement("div");
      badge.id = "geminiApiStatusBadge";
      badge.style.cssText = "margin-bottom:10px;font-size:13px;font-weight:600;";
      chatPage.prepend(badge);
    }
    const connected = Boolean(getApiKey());
    badge.textContent = connected
      ? `Gemini AI API: Connected (${GEMINI_MODEL})`
      : "Gemini AI API: Not set (Fallback mode — add key in Senior & Settings)";
    badge.style.color = connected ? "#059669" : "#d97706";
  }

  function applyLanguage(lang) {
    state.language = lang === "te" ? "te" : "en";
    saveState();
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.language));
    const dict = I18N[state.language] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    if ($("settingsLanguage")) $("settingsLanguage").value = state.language;
  }

  function applyAccessibility() {
    const a = state.accessibility;
    document.body.classList.toggle("acc-large-text", !!(a.master || a.largeText));
    document.body.classList.toggle("acc-large-buttons", !!(a.master || a.largeButtons));
    document.body.classList.toggle("acc-high-contrast", !!(a.master || a.highContrast));
    if ($("seniorModeToggleBtn")) $("seniorModeToggleBtn").classList.toggle("active", !!a.master);
    if ($("accMasterToggle")) $("accMasterToggle").checked = !!a.master;
    if ($("accLargeTextToggle")) $("accLargeTextToggle").checked = !!a.largeText;
    if ($("accLargeButtonsToggle")) $("accLargeButtonsToggle").checked = !!a.largeButtons;
    if ($("accHighContrastToggle")) $("accHighContrastToggle").checked = !!a.highContrast;
  }

  function goToPage(page, shouldSpeak = false) {
    const sec = $("page-" + page);
    if (!sec) return false;
    document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
    sec.classList.add("active");
    document.querySelectorAll(".nav-item").forEach((n) => n.classList.toggle("active", n.dataset.page === page));
    if ($("sidebar")) $("sidebar").classList.remove("open");
    if (page === "dashboard") renderDashboard();
    if (page === "transactions") renderTransactions();
    if (page === "transfer") renderWallet();
    if (page === "emi") calcEmi();
    if (page === "investments") calcInvestments();
    if (page === "quiz") renderQuiz();
    if (page === "certificate") renderCertificate();
    if (page === "assistant") { renderChat(); updateApiBadge(); }

    if (shouldSpeak) narrateAction(`Opened ${page}.`, `${page} ఓపెన్ చేశాను.`);
    return true;
  }

  function getTotals() {
    let inc = 0, exp = 0;
    const cats = {};
    state.transactions.forEach((t) => {
      const amt = Number(t.amount) || 0;
      if (t.type === "income") inc += amt;
      else {
        exp += amt;
        cats[t.category] = (cats[t.category] || 0) + amt;
      }
    });
    const bal = inc - exp;
    const sav = Math.max(0, bal);
    const rate = inc > 0 ? Math.round((sav / inc) * 100) : 0;
    const score = inc > 0 ? Math.max(10, Math.min(100, Math.round(55 + (bal / inc) * 40))) : 50;
    return { inc, exp, bal, sav, rate, score, cats };
  }

  function parseNumberFromSpeech(text) {
    const cleaned = String(text || "").replace(/,/g, "");
    const digitMatch = cleaned.match(/(\d+(?:\.\d+)?)/);
    if (digitMatch) return parseFloat(digitMatch[1]);
    const wordMap = {
      one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
      twenty: 20, thirty: 30, forty: 40, fifty: 50, hundred: 100, thousand: 1000, lakh: 100000,
      ఒకటి: 1, రెండు: 2, మూడు: 3, నాలుగు: 4, ఐదు: 5, పది: 10, యాభై: 50, వంద: 100, వెయ్యి: 1000
    };
    const words = cleaned.toLowerCase().split(/\s+/);
    let total = 0, current = 0, found = false;
    for (const w of words) {
      if (Object.prototype.hasOwnProperty.call(wordMap, w)) {
        found = true;
        const val = wordMap[w];
        if (val === 100 || val === 1000 || val === 100000) current = (current || 1) * val;
        else current += val;
      }
    }
    total += current;
    return found && total > 0 ? total : null;
  }

  function extractRecipient(text) {
    const raw = String(text || "").trim();
    const m1 = raw.match(/\b(?:send|transfer|pay)\s+(?:rs\.?|rupees|inr|₹)?\s*\d+(?:\.\d+)?\s+(?:to|for)\s+([a-zA-Z\u0C00-\u0C7F\s]+?)(?:\s+(?:via|using|on|demo|please|now)|$)/i);
    if (m1 && m1[1]) return m1[1].trim();
    const m2 = raw.match(/([a-zA-Z\u0C00-\u0C7F]+)\s+(?:ki|ku|ki\s+send|send\s+cheyyi|pampu|పంపు|సెండ్)/i);
    if (m2 && m2[1]) return m2[1].trim();
    const common = ["daddy", "mom", "mother", "father", "amma", "nanna", "brother", "sister", "friend", "ramesh"];
    const lower = raw.toLowerCase();
    const hit = common.find((c) => lower.includes(c));
    return hit ? hit.charAt(0).toUpperCase() + hit.slice(1) : "Demo Contact";
  }

  function performDemoTransferByVoice(commandText, explicitAmount = null, explicitRecipient = null) {
    const amount = Number(explicitAmount) > 0 ? Number(explicitAmount) : (parseNumberFromSpeech(commandText) || 100);
    const recipient = (explicitRecipient && String(explicitRecipient).trim()) || extractRecipient(commandText);
    const upi = recipient.toLowerCase().replace(/[^a-z0-9]/g, "") + "@demoupi";

    if (amount > state.walletBalance) {
      logWallet("SEND DEMO", `${recipient} (${upi})`, amount, "FAILED");
      return state.language === "te"
        ? `డెమో వాలెట్‌లో ${inr2(amount)} సరిపోలేదు. ప్రస్తుత డెమో బ్యాలెన్స్ ${inr2(state.walletBalance)}.`
        : `Insufficient demo wallet balance to send ${inr2(amount)}. Current demo balance is ${inr2(state.walletBalance)}.`;
    }

    state.walletBalance -= amount;
    const entry = logWallet("SEND DEMO", `${recipient} (${upi})`, amount, "SUCCESS");

    if ($("recipientName")) $("recipientName").value = recipient;
    if ($("recipientUpi")) $("recipientUpi").value = upi;
    if ($("transferAmount")) $("transferAmount").value = String(amount);
    if ($("transferIdleState")) $("transferIdleState").classList.add("hidden");
    if ($("transferPreviewStage")) $("transferPreviewStage").classList.add("hidden");
    if ($("transferResultStage")) $("transferResultStage").classList.remove("hidden");
    if ($("receiptStatusBanner")) {
      $("receiptStatusBanner").className = "receipt-status success";
      $("receiptStatusBanner").textContent = "DEMO TRANSFER SUCCESSFUL (SIMULATION ONLY)";
    }
    if ($("receiptBody")) {
      $("receiptBody").innerHTML = `<p><strong>Receipt ID:</strong> ${entry.txId}</p><p><strong>Recipient:</strong> ${esc(recipient)}</p><p><strong>Amount:</strong> ${inr2(amount)}</p>`;
    }

    return state.language === "te"
      ? `డెమో సిమ్యులేషన్‌లో ${recipient} కు ${inr2(amount)} పంపాను. రసీదు ఐడి ${entry.txId}. ఇది కేవలం డెమో మాత్రమే.`
      : `Sent ${inr2(amount)} to ${recipient} in demo simulation. Receipt ID is ${entry.txId}. Simulation only, no real money moved.`;
  }

  // ==================== GEMINI AI API CALL ====================
  async function callGeminiAI(userPrompt) {
    const apiKey = getApiKey();
    if (!apiKey) return null;

    const totals = getTotals();
    const langInstruction = state.language === "te"
      ? "Reply in natural Telugu (or clear Telugu script)."
      : "Reply in clear, friendly English.";

    const systemPrompt = [
      "You are TARA, a financial literacy & digital safety assistant for Indian students and seniors (educational demo only).",
      langInstruction,
      `State: Income=${totals.inc}, Expenses=${totals.exp}, Balance=${totals.bal}, DemoWallet=${state.walletBalance}.`,
      "Return ONLY valid JSON with keys:",
      '{"reply":"short helpful answer","action":"none|transfer|emi|statement|open_page|language_en|language_te|voice_male|voice_female|senior_toggle","amount":number_or_null,"recipient":"string_or_null","page":"dashboard|transactions|transfer|emi|investments|guardian|quiz|certificate|assistant|settings|null"}'
    ].join("\n");

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const recent = state.chat.slice(-6).map((m) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: String(m.text) }]
    }));

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [...recent, { role: "user", parts: [{ text: String(userPrompt) }] }],
        generationConfig: { temperature: 0.4, maxOutputTokens: 300, responseMimeType: "application/json" }
      })
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`HTTP ${res.status}: ${errText.slice(0, 120)}`);
    }

    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const clean = rawText.replace(/^```json\s*|\s*```$/g, "").trim();
    return JSON.parse(clean);
  }

  function applyStructuredAction(aiObj, originalCommand) {
    if (!aiObj || typeof aiObj !== "object") return null;
    const act = String(aiObj.action || "none").toLowerCase();

    if (act === "transfer") {
      goToPage("transfer");
      return performDemoTransferByVoice(originalCommand, aiObj.amount, aiObj.recipient);
    }
    if (act === "emi") {
      if (Number(aiObj.amount) >= 1000 && $("emiPrincipal")) $("emiPrincipal").value = String(Number(aiObj.amount));
      goToPage("emi");
      calcEmi();
      const emiVal = $("emiMonthlyResult")?.textContent || "₹0";
      return aiObj.reply || (state.language === "te" ? `నెలవారీ EMI ${emiVal}.` : `Monthly EMI is ${emiVal}.`);
    }
    if (act === "statement") {
      goToPage("transactions");
      exportTransactionsPdf();
      return aiObj.reply || (state.language === "te" ? "స్టేట్‌మెంట్ డౌన్‌లోడ్ చేశాను." : "Downloaded your transaction statement PDF.");
    }
    if (act === "open_page" && aiObj.page) {
      goToPage(String(aiObj.page));
      return aiObj.reply || (state.language === "te" ? `${aiObj.page} ఓపెన్ చేశాను.` : `Opened ${aiObj.page}.`);
    }
    if (act === "language_te") { applyLanguage("te"); return aiObj.reply || "తెలుగు మోడ్‌లోకి మార్చాను."; }
    if (act === "language_en") { applyLanguage("en"); return aiObj.reply || "Switched to English mode."; }
    if (act === "voice_male") { state.voiceGender = "male"; if ($("settingsVoiceGender")) $("settingsVoiceGender").value = "male"; saveState(); return aiObj.reply || "Switched to male voice."; }
    if (act === "voice_female") { state.voiceGender = "female"; if ($("settingsVoiceGender")) $("settingsVoiceGender").value = "female"; saveState(); return aiObj.reply || "Switched to female voice."; }
    if (act === "senior_toggle") { state.accessibility.master = !state.accessibility.master; saveState(); applyAccessibility(); return aiObj.reply || "Toggled Senior Mode."; }
    return aiObj.reply || null;
  }

  function localFallbackCommand(rawCommand) {
    const cmd = String(rawCommand || "").trim();
    const c = cmd.toLowerCase();
    const isTe = state.language === "te";

    if (/\b(statement|download|pdf|స్టేట్‌మెంట్|డౌన్‌లోడ్|పిడిఎఫ్)\b/.test(c)) {
      goToPage("transactions");
      exportTransactionsPdf();
      return isTe ? "మీ ట్రాన్సాక్షన్ స్టేట్‌మెంట్ PDF డౌన్‌లోడ్ చేశాను." : "I have downloaded your demo transaction statement PDF.";
    }
    if (/\b(send|transfer|pay|pampu|పంపు|సెండ్|ట్రాన్స్‌ఫర్|బదిలీ)\b/.test(c) && !/\b(open|go to|show|ఓపెన్)\b/.test(c)) {
      goToPage("transfer");
      return performDemoTransferByVoice(cmd);
    }
    if (/\b(emi|loan|lekkinchu|calculate emi|ఈఎంఐ|లోన్)\b/.test(c) && !/\b(open|go to|show|ఓపెన్)\b/.test(c)) {
      const amt = parseNumberFromSpeech(cmd);
      if (amt && amt >= 1000 && $("emiPrincipal")) $("emiPrincipal").value = String(amt);
      goToPage("emi");
      calcEmi();
      const emiVal = $("emiMonthlyResult")?.textContent || "₹0";
      return isTe ? `EMI లెక్కించాను. నెలవారీ EMI ${emiVal}.` : `Calculated EMI. Estimated monthly EMI is ${emiVal}.`;
    }
    if (/\b(male voice|మగ వాయిస్)\b/.test(c)) { state.voiceGender = "male"; if ($("settingsVoiceGender")) $("settingsVoiceGender").value = "male"; saveState(); return isTe ? "మగ వాయిస్‌కు మార్చాను." : "Switched TARA voice to male."; }
    if (/\b(female voice|ఆడ వాయిస్)\b/.test(c)) { state.voiceGender = "female"; if ($("settingsVoiceGender")) $("settingsVoiceGender").value = "female"; saveState(); return isTe ? "ఆడ వాయిస్‌కు మార్చాను." : "Switched TARA voice to female."; }

    let page = null;
    if (/\b(dashboard|dash|home|డాష్‌బోర్డ్)\b/.test(c)) page = "dashboard";
    else if (/\b(transaction|transactions|tx|లావాదేవీ)\b/.test(c)) page = "transactions";
    else if (/\b(transfer|wallet|upi|బదిలీ|వాలెట్)\b/.test(c)) page = "transfer";
    else if (/\b(emi|loan|loans|లోన్|ఈఎంఐ)\b/.test(c)) page = "emi";
    else if (/\b(invest|investment|investments|పెట్టుబడి)\b/.test(c)) page = "investments";
    else if (/\b(guardian|scam|fraud|phishing|scan|స్కామ్)\b/.test(c)) page = "guardian";
    else if (/\b(quiz|50 level|50-level|క్విజ్)\b/.test(c)) page = "quiz";
    else if (/\b(certificate|cert|సర్టిఫికేట్)\b/.test(c)) page = "certificate";
    else if (/\b(assistant|chat|సహాయకురాలు)\b/.test(c)) page = "assistant";
    else if (/\b(setting|settings|senior|సెట్టింగ్స్|సీనియర్)\b/.test(c)) page = "settings";

    if (page && /\b(open|go to|show|switch|launch|ఓపెన్|చూపించు|తీసుకెళ్లు)\b/.test(c)) {
      goToPage(page);
      return isTe ? `${page} ఓపెన్ చేశాను.` : `Opening ${page}.`;
    }

    const t = getTotals();
    return isTe
      ? `మీ డెమో నిల్వ ${inr(t.bal)}. (Senior & Settings లో Gemini API Key ఇస్తే పూర్తి AI సమాధానాలు వస్తాయి.)`
      : `Demo Balance is ${inr(t.bal)}. (Add your Gemini API key in Senior & Settings for live AI answers.)`;
  }

  async function processAssistantPrompt(rawCommand) {
    const cmd = String(rawCommand || "").trim();
    if (!cmd) return;
    try {
      const aiObj = await callGeminiAI(cmd);
      if (aiObj) return applyStructuredAction(aiObj, cmd) || localFallbackCommand(cmd);
    } catch (err) {
      toast("API error: " + (err?.message || "check key"), "error");
    }
    return localFallbackCommand(cmd);
  }

  // ==================== HANDS-FREE "TARA" WAKE WORD ====================
  function hasTaraWake(text) {
    const norm = String(text || "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
    return /\b(tara|తారా)\b/i.test(norm);
  }

  function stripTaraWake(text) {
    return String(text || "").replace(/\b(hey|hi|hello|please)?\s*(tara|తారా)\b[,:\s-]*/gi, " ").replace(/\s+/g, " ").trim();
  }

  async function handleSpokenCommand(commandText) {
    state.chat.push({ sender: "user", text: commandText });
    renderChat();
    const reply = await processAssistantPrompt(commandText);
    state.chat.push({ sender: "tara", text: reply });
    saveState();
    renderChat();
    toast(reply, "success");
    speak(reply);
  }

  function onHeardPhrase(transcript) {
    const text = String(transcript || "").trim();
    if (!text || isSpeakingNow) return;
    const now = Date.now();
    const key = text.toLowerCase();
    if (key === lastProcessedPhrase && now - lastProcessedTime < 1500) return;
    lastProcessedPhrase = key;
    lastProcessedTime = now;

    const isTe = state.language === "te";
    if (hasTaraWake(text)) {
      const afterTara = stripTaraWake(text);
      if (!afterTara) {
        wakeActive = true;
        clearTimeout(wakeTimeout);
        wakeTimeout = setTimeout(() => { wakeActive = false; }, 12000);
        const promptReply = isTe ? "చెప్పండి" : "Cheppandi";
        toast(promptReply, "info");
        if ($("voiceStatusText")) $("voiceStatusText").textContent = `${promptReply}...`;
        $("voiceBanner")?.classList.remove("hidden");
        speak(promptReply);
        return;
      }
      wakeActive = false;
      clearTimeout(wakeTimeout);
      handleSpokenCommand(afterTara);
      return;
    }

    if (wakeActive) {
      wakeActive = false;
      clearTimeout(wakeTimeout);
      $("voiceBanner")?.classList.add("hidden");
      handleSpokenCommand(text);
    }
  }

  function startAlwaysOnListener() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    try { if (alwaysListenRecognizer) alwaysListenRecognizer.abort(); } catch {}
    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.lang = getActiveLangCode();
    rec.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) onHeardPhrase(event.results[i][0].transcript);
      }
    };
    rec.onerror = () => {};
    rec.onend = () => {
      if (alwaysListenEnabled && !isSpeakingNow) {
        setTimeout(() => { try { rec.lang = getActiveLangCode(); rec.start(); } catch {} }, 400);
      }
    };
    alwaysListenRecognizer = rec;
    try { rec.start(); } catch {}
  }

  // ==================== RENDERERS & EVENTS ====================
  function renderDashboard() {
    const t = getTotals();
    if ($("dashTotalIncome")) $("dashTotalIncome").textContent = inr(t.inc);
    if ($("dashTotalExpenses")) $("dashTotalExpenses").textContent = inr(t.exp);
    if ($("dashAvailableBalance")) $("dashAvailableBalance").textContent = inr(t.bal);
    if ($("dashMonthlySavings")) $("dashMonthlySavings").textContent = inr(t.sav);
    if ($("dashSavingsRate")) $("dashSavingsRate").textContent = `${t.rate}% savings rate`;
    if ($("healthScoreBadge")) $("healthScoreBadge").textContent = `${t.score} / 100`;
    if ($("healthScoreBar")) $("healthScoreBar").style.width = `${t.score}%`;
    if ($("healthScoreFeedback")) $("healthScoreFeedback").textContent = t.bal >= 0 ? "Good balance: your demo income covers expenses with room for savings." : "Warning: your demo expenses are higher than your income.";
    if ($("budgetNeedsVal")) $("budgetNeedsVal").textContent = inr(t.inc * 0.5);
    if ($("budgetWantsVal")) $("budgetWantsVal").textContent = inr(t.inc * 0.3);
    if ($("budgetSavingsVal")) $("budgetSavingsVal").textContent = inr(t.inc * 0.2);
    const target = Math.max(100, Number(state.savingsGoal.target) || 20000);
    const pct = Math.min(100, Math.max(0, Math.round((t.sav / target) * 100)));
    if ($("goalNameDisplay")) $("goalNameDisplay").textContent = state.savingsGoal.title;
    if ($("goalPercentDisplay")) $("goalPercentDisplay").textContent = `${pct}%`;
    if ($("goalProgressBar")) $("goalProgressBar").style.width = `${pct}%`;
    if ($("goalCurrentText")) $("goalCurrentText").textContent = inr(t.sav);
    if ($("goalTargetText")) $("goalTargetText").textContent = inr(target);
    if ($("recentTransactionsBody")) {
      $("recentTransactionsBody").innerHTML = state.transactions.slice(0, 5).map((tx) => `
        <tr><td>${esc(tx.date)}</td><td>${esc(tx.description)}</td><td>${esc(tx.category)}</td>
        <td class="${tx.type === "income" ? "text-green" : "text-red"}"><strong>${tx.type === "income" ? "+" : "-"}${inr(tx.amount)}</strong></td></tr>`).join("") || `<tr><td colspan="4">No transactions yet.</td></tr>`;
    }
    if (typeof Chart !== "undefined") {
      if ($("incomeExpenseChart")) {
        if (ieChart) ieChart.destroy();
        ieChart = new Chart($("incomeExpenseChart"), { type: "bar", data: { labels: ["Income", "Expenses", "Balance"], datasets: [{ data: [t.inc, t.exp, Math.max(0, t.bal)], backgroundColor: ["#10b981", "#ef4444", "#2563eb"], borderRadius: 8 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } } });
      }
      if ($("expenseCategoryChart")) {
        if (catChart) catChart.destroy();
        const labels = Object.keys(t.cats), vals = Object.values(t.cats);
        catChart = new Chart($("expenseCategoryChart"), { type: "doughnut", data: { labels: labels.length ? labels : ["No Expenses"], datasets: [{ data: vals.length ? vals : [1], backgroundColor: ["#2563eb", "#7c3aed", "#06b6d4", "#f59e0b", "#10b981"] }] }, options: { responsive: true, maintainAspectRatio: false } });
      }
    }
  }

  function renderTransactions() {
    const tbody = $("transactionsTableBody");
    if (!tbody) return;
    const q = ($("txSearchInput")?.value || "").toLowerCase();
    const f = $("txFilterType")?.value || "all";
    const list = state.transactions.filter((tx) => (f === "all" || tx.type === f) && (!q || tx.description.toLowerCase().includes(q) || tx.category.toLowerCase().includes(q)));
    tbody.innerHTML = list.map((tx) => `
      <tr><td>${esc(tx.date)}</td><td>${esc(tx.description)}</td><td>${esc(tx.category)}</td>
      <td><span class="badge-pill ${tx.type === "income" ? "pill-income" : "pill-expense"}">${tx.type}</span></td>
      <td class="${tx.type === "income" ? "text-green" : "text-red"}"><strong>${tx.type === "income" ? "+" : "-"}${inr(tx.amount)}</strong></td>
      <td><button type="button" class="btn btn-xs btn-danger del-tx" data-id="${esc(tx.id)}"><i class="fa-solid fa-trash"></i></button></td></tr>`).join("") || `<tr><td colspan="6">No transactions found.</td></tr>`;
    tbody.querySelectorAll(".del-tx").forEach((btn) => btn.addEventListener("click", () => {
      state.transactions = state.transactions.filter((x) => x.id !== btn.dataset.id);
      saveState(); renderTransactions(); renderDashboard();
      narrateAction("Transaction deleted.", "లావాదేవీ తొలగించాను.", true);
    }));
  }

  function exportTransactionsPdf() {
    if (!window.jspdf || !window.jspdf.jsPDF) return toast("PDF library unavailable offline.", "error");
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(16); doc.text("TARA 2.0 - Demo Transaction Statement", 14, 18);
    doc.setFontSize(10); doc.text("Student: " + state.studentName + " | Educational Demo Only", 14, 26);
    let y = 38;
    state.transactions.forEach((tx, i) => {
      if (y > 275) { doc.addPage(); y = 20; }
      doc.text(`${i + 1}. ${tx.date} | ${tx.description} | ${tx.category} | ${tx.type.toUpperCase()} | Rs.${tx.amount}`, 14, y);
      y += 8;
    });
    doc.save("TARA-2.0-Transactions.pdf");
    toast("PDF statement downloaded!", "success");
  }

  function renderWallet() {
    if ($("demoWalletBalanceDisplay")) $("demoWalletBalanceDisplay").textContent = inr2(state.walletBalance);
    if ($("walletHistoryBody")) {
      $("walletHistoryBody").innerHTML = state.walletHistory.map((h) => `
        <tr><td><code>${esc(h.txId)}</code></td><td>${esc(h.time)}</td><td>${esc(h.action)}</td><td>${esc(h.details)}</td>
        <td><strong>${inr2(h.amount)}</strong></td><td class="${h.status === "SUCCESS" ? "text-green" : "text-red"}"><strong>${esc(h.status)}</strong></td></tr>`).join("");
    }
  }

  function logWallet(action, details, amount, status) {
    const entry = { txId: "SIM-" + Date.now().toString().slice(-6), time: new Date().toLocaleTimeString(), action, details, amount: Number(amount), status };
    state.walletHistory.unshift(entry); saveState(); renderWallet(); return entry;
  }

  function calcEmi() {
    const P = parseFloat($("emiPrincipal")?.value) || 0, R = parseFloat($("emiRate")?.value) || 0, n = parseInt($("emiTenure")?.value, 10) || 1;
    if (P <= 0 || n <= 0) return;
    const r = R / 12 / 100;
    const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n, interest = Math.max(0, total - P);
    if ($("emiMonthlyResult")) $("emiMonthlyResult").textContent = inr(emi);
    if ($("emiInterestResult")) $("emiInterestResult").textContent = inr(interest);
    if ($("emiTotalResult")) $("emiTotalResult").textContent = inr(total);
    if (typeof Chart !== "undefined" && $("emiPieChart")) {
      if (emiChart) emiChart.destroy();
      emiChart = new Chart($("emiPieChart"), { type: "doughnut", data: { labels: ["Principal", "Interest"], datasets: [{ data: [Math.round(P), Math.round(interest)], backgroundColor: ["#2563eb", "#f59e0b"] }] }, options: { responsive: true, maintainAspectRatio: false } });
    }
  }

  function calcInvestments() {
    const fdP = +($("fdPrincipal")?.value || 0), fdR = +($("fdRate")?.value || 0) / 100, fdY = +($("fdYears")?.value || 1);
    const fdMat = fdP * Math.pow(1 + fdR / 4, 4 * fdY);
    if ($("fdInvestedOut")) $("fdInvestedOut").textContent = inr(fdP); if ($("fdInterestOut")) $("fdInterestOut").textContent = inr(fdMat - fdP); if ($("fdMaturityOut")) $("fdMaturityOut").textContent = inr(fdMat);
    const rdM = +($("rdMonthly")?.value || 0), rdR = +($("rdRate")?.value || 0) / 100, rdY = +($("rdYears")?.value || 1);
    let rdMat = 0; const rdN = rdY * 12; for (let k = 1; k <= rdN; k++) rdMat += rdM * Math.pow(1 + rdR / 4, 4 * ((rdN - k + 1) / 12));
    if ($("rdInvestedOut")) $("rdInvestedOut").textContent = inr(rdM * rdN); if ($("rdInterestOut")) $("rdInterestOut").textContent = inr(rdMat - rdM * rdN); if ($("rdMaturityOut")) $("rdMaturityOut").textContent = inr(rdMat);
    const sM = +($("sipMonthly")?.value || 0), sR = +($("sipRate")?.value || 0) / 12 / 100, sN = +($("sipYears")?.value || 1) * 12;
    const sMat = sR === 0 ? sM * sN : sM * ((Math.pow(1 + sR, sN) - 1) / sR) * (1 + sR);
    if ($("sipInvestedOut")) $("sipInvestedOut").textContent = inr(sM * sN); if ($("sipInterestOut")) $("sipInterestOut").textContent = inr(sMat - sM * sN); if ($("sipMaturityOut")) $("sipMaturityOut").textContent = inr(sMat);
    const cP = +($("ciPrincipal")?.value || 0), cR = +($("ciRate")?.value || 0) / 100, cY = +($("ciYears")?.value || 1);
    const cMat = cP * Math.pow(1 + cR, cY);
    if ($("ciInvestedOut")) $("ciInvestedOut").textContent = inr(cP); if ($("ciInterestOut")) $("ciInterestOut").textContent = inr(cMat - cP); if ($("ciMaturityOut")) $("ciMaturityOut").textContent = inr(cMat);
  }

  function analyzeScam(msg) {
    const checks = [
      ["OTP / PIN / Password Request", /\b(otp|pin|password|cvv)\b/i],
      ["Urgency / Threat (Account Blocked)", /\b(urgent|immediately|block|blocked|suspend|within\s*\d+\s*hour)\b/i],
      ["Suspicious Link", /(https?:\/\/|bit\.ly|tinyurl|click\s*here)/i],
      ["Lottery / Fake Reward", /\b(lottery|prize|won|jackpot|cashback)\b/i]
    ];
    const found = checks.filter((c) => c[1].test(msg)).map((c) => c[0]);
    const risk = found.length >= 2 ? "HIGH RISK – SCAM WARNING" : found.length === 1 ? "MODERATE RISK – BE CAREFUL" : "LOW RISK (NO KEYWORD RED FLAGS)";
    const cls = found.length >= 2 ? "risk-high" : found.length === 1 ? "risk-med" : "risk-low";
    if ($("scamResultContainer")) {
      $("scamResultContainer").innerHTML = `<div class="scam-verdict ${cls}">${risk}</div><ul class="scam-list mt-12">${found.length ? found.map((f) => `<li><i class="fa-solid fa-triangle-exclamation text-red"></i> ${esc(f)}</li>`).join("") : `<li><i class="fa-solid fa-check-circle text-green"></i> No obvious scam keywords found.</li>`}</ul>`;
    }
    return { foundCount: found.length };
  }

  function renderQuiz() {
    const lvl = Math.max(1, Math.min(50, state.quiz.currentLevel || 1)), q = QUESTIONS_50[lvl - 1], done = state.quiz.completed.length;
    if ($("quizLevelDisplay")) $("quizLevelDisplay").textContent = `${lvl} / 50`;
    if ($("quizTopicDisplay")) $("quizTopicDisplay").textContent = q.topic;
    if ($("quizScoreDisplay")) $("quizScoreDisplay").textContent = `${state.quiz.score} / 50`;
    if ($("quizCompletedDisplay")) $("quizCompletedDisplay").textContent = `${Math.round((done / 50) * 100)}%`;
    if ($("quizProgressBar")) $("quizProgressBar").style.width = `${Math.max(2, Math.round((done / 50) * 100))}%`;
    if ($("quizQuestionText")) $("quizQuestionText").textContent = `Level ${lvl}: ${q.q}`;
    const fb = $("quizFeedbackBox"), retry = $("retryQuestionBtn"), next = $("nextLevelBtn"), cert = $("goToCertBtn");
    if (fb) fb.className = "quiz-feedback hidden"; if (retry) retry.classList.add("hidden"); if (next) next.classList.add("hidden"); if (cert) cert.classList.add("hidden");
    const list = $("quizOptionsList"); if (!list) return; list.innerHTML = "";
    q.opts.forEach((opt, i) => {
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "quiz-option-btn"; btn.textContent = `${String.fromCharCode(65 + i)}. ${opt}`;
      btn.addEventListener("click", () => {
        list.querySelectorAll("button").forEach((b) => (b.disabled = true));
        if (fb) fb.classList.remove("hidden");
        if (i === q.ans) {
          btn.classList.add("opt-correct");
          if (fb) { fb.className = "quiz-feedback correct"; fb.innerHTML = `<strong>Correct!</strong> ${esc(q.exp)}`; }
          if (!state.quiz.completed.includes(lvl)) { state.quiz.completed.push(lvl); state.quiz.score = state.quiz.completed.length; }
          if (state.quiz.completed.length === 50 && !state.quiz.certId) { state.quiz.certId = "TARA2026-" + Math.floor(100000 + Math.random() * 900000); state.quiz.certDate = new Date().toLocaleDateString("en-IN"); }
          saveState();
          if ($("quizScoreDisplay")) $("quizScoreDisplay").textContent = `${state.quiz.score} / 50`;
          if ($("quizCompletedDisplay")) $("quizCompletedDisplay").textContent = `${Math.round((state.quiz.completed.length / 50) * 100)}%`;
          if (lvl < 50 && next) next.classList.remove("hidden");
          if (state.quiz.completed.length === 50 && cert) cert.classList.remove("hidden");
          narrateAction(`Correct answer! ${q.exp}`, `సరైన సమాధానం! ${q.exp}`);
        } else {
          btn.classList.add("opt-wrong");
          if (fb) { fb.className = "quiz-feedback wrong"; fb.innerHTML = `<strong>Not quite.</strong> ${esc(q.exp)}`; }
          if (retry) retry.classList.remove("hidden");
          narrateAction(`Not quite. ${q.exp}`, `సరికాదు. ${q.exp}`);
        }
      });
      list.appendChild(btn);
    });
  }

  function renderCertificate() {
    const unlocked = state.quiz.completed.length >= 50;
    if ($("certProgressCount")) $("certProgressCount").textContent = state.quiz.completed.length;
    $("certLockedView")?.classList.toggle("hidden", unlocked); $("certUnlockedView")?.classList.toggle("hidden", !unlocked); $("printCertBtn")?.classList.toggle("hidden", !unlocked);
    if (unlocked) {
      if ($("certStudentName")) $("certStudentName").textContent = state.studentName;
      if ($("certFinalScore")) $("certFinalScore").textContent = `${state.quiz.score} / 50`;
      if ($("certCompletionDate")) $("certCompletionDate").textContent = state.quiz.certDate || new Date().toLocaleDateString("en-IN");
      if ($("certUniqueId")) $("certUniqueId").textContent = state.quiz.certId || "TARA2026-COMPLETE";
    }
  }

  function renderChat() {
    const box = $("chatMessagesBox"); if (!box) return;
    box.innerHTML = state.chat.map((m) => `<div class="chat-bubble ${m.sender}">${esc(m.text)}</div>`).join("");
    box.scrollTop = box.scrollHeight;
  }

  function bindEvents() {
    document.querySelectorAll(".nav-item").forEach((b) => b.addEventListener("click", () => goToPage(b.dataset.page, true)));
    document.querySelectorAll("[data-goto]").forEach((b) => b.addEventListener("click", () => goToPage(b.dataset.goto, true)));
    $("menuToggleBtn")?.addEventListener("click", () => { $("sidebar")?.classList.toggle("open"); narrateAction("Menu toggled.", "మెనూ మార్చాను."); });
    $("closeSidebarBtn")?.addEventListener("click", () => { $("sidebar")?.classList.remove("open"); narrateAction("Menu closed.", "మెనూ మూశాను."); });
    $("langEnBtn")?.addEventListener("click", () => { applyLanguage("en"); startAlwaysOnListener(); narrateAction("Language switched to English.", "భాష ఇంగ్లీష్‌కు మార్చాను.", true); });
    $("langTeBtn")?.addEventListener("click", () => { applyLanguage("te"); startAlwaysOnListener(); narrateAction("Language switched to Telugu.", "భాష తెలుగులోకి మార్చాను.", true); });
    $("seniorModeToggleBtn")?.addEventListener("click", () => { state.accessibility.master = !state.accessibility.master; saveState(); applyAccessibility(); narrateAction(state.accessibility.master ? "Senior Mode enabled." : "Senior Mode disabled.", state.accessibility.master ? "సీనియర్ మోడ్ ఆన్ చేశాను." : "సీనియర్ మోడ్ ఆఫ్ చేశాను.", true); });

    const armTaraDirect = () => {
      wakeActive = true; clearTimeout(wakeTimeout); wakeTimeout = setTimeout(() => { wakeActive = false; }, 12000);
      const reply = state.language === "te" ? "చెప్పండి" : "Cheppandi";
      toast(reply, "info");
      if ($("voiceStatusText")) $("voiceStatusText").textContent = `${reply}...`;
      $("voiceBanner")?.classList.remove("hidden");
      speak(reply); startAlwaysOnListener();
    };
    $("voiceCommandBtn")?.addEventListener("click", armTaraDirect);
    $("mobileVoiceBtn")?.addEventListener("click", armTaraDirect);
    $("chatVoiceInputBtn")?.addEventListener("click", armTaraDirect);
    $("stopVoiceBtn")?.addEventListener("click", () => { wakeActive = false; $("voiceBanner")?.classList.add("hidden"); });

    $("goalUpdateForm")?.addEventListener("submit", (e) => { e.preventDefault(); const title = $("goalTitleInput").value.trim(), target = parseFloat($("goalTargetInput").value); if (title) state.savingsGoal.title = title; if (target >= 100) state.savingsGoal.target = target; saveState(); renderDashboard(); narrateAction("Savings goal updated.", "పొదుపు లక్ష్యం అప్‌డేట్ చేశాను.", true); });
    if ($("txDate")) $("txDate").value = new Date().toISOString().slice(0, 10);
    $("transactionForm")?.addEventListener("submit", (e) => { e.preventDefault(); const type = document.querySelector('input[name="txType"]:checked')?.value || "expense", description = $("txDescription").value.trim(), category = $("txCategory").value, amount = parseFloat($("txAmount").value), date = $("txDate").value; if (!description || !(amount > 0)) return narrateAction("Enter valid description and amount.", "సరైన వివరాలు ఇవ్వండి.", true); pendingTx = { id: "t-" + Date.now(), type, description, category, amount, date }; $("txReviewSummary").innerHTML = `<p><strong>${type.toUpperCase()}:</strong> ${esc(description)} (${esc(category)}) — ${inr(amount)} on ${esc(date)}</p>`; $("txReviewBox").classList.remove("hidden"); narrateAction("Confirm transaction.", "లావాదేవీ నిర్ధారించండి."); });
    $("confirmSaveTxBtn")?.addEventListener("click", () => { if (!pendingTx) return; const saved = pendingTx; state.transactions.unshift(saved); pendingTx = null; saveState(); $("txReviewBox").classList.add("hidden"); $("transactionForm").reset(); if ($("txDate")) $("txDate").value = new Date().toISOString().slice(0, 10); renderTransactions(); renderDashboard(); narrateAction(`Saved ${inr(saved.amount)}.`, `${inr(saved.amount)} సేవ్ చేశాను.`, true); });
    $("cancelReviewTxBtn")?.addEventListener("click", () => { pendingTx = null; $("txReviewBox").classList.add("hidden"); });
    $("txFilterType")?.addEventListener("change", (e) => { renderTransactions(); narrateAction(`Showing ${e.target.value}.`, `${e.target.value} చూపిస్తున్నాను.`); });
    $("exportTxPdfBtn")?.addEventListener("click", () => { exportTransactionsPdf(); narrateAction("Downloading statement PDF.", "స్టేట్‌మెంట్ PDF డౌన్‌లోడ్ చేస్తున్నాను."); });
    $("printTxBtn")?.addEventListener("click", () => { narrateAction("Printing statement.", "స్టేట్‌మెంట్ ప్రింట్ చేస్తున్నాను."); window.print(); });

    $("addWalletMoneyForm")?.addEventListener("submit", (e) => { e.preventDefault(); const amt = parseFloat($("addWalletAmount").value); if (amt > 0) { state.walletBalance += amt; logWallet("ADD DEMO", "Added Demo Funds", amt, "SUCCESS"); narrateAction(`Added ${inr2(amt)}.`, `${inr2(amt)} చేర్చాను.`, true); } });
    $("receiveDemoMoneyBtn")?.addEventListener("click", () => { const amt = parseFloat($("addWalletAmount").value) || 500; state.walletBalance += amt; logWallet("RECEIVE DEMO", "Simulated Peer Credit", amt, "SUCCESS"); narrateAction(`Received ${inr2(amt)}.`, `${inr2(amt)} అందుకున్నాను.`, true); });
    $("withdrawWalletMoneyForm")?.addEventListener("submit", (e) => { e.preventDefault(); const amt = parseFloat($("withdrawWalletAmount").value); if (amt > state.walletBalance) { logWallet("WITHDRAW DEMO", "Insufficient Demo Balance", amt, "FAILED"); return narrateAction("Insufficient balance.", "బ్యాలెన్స్ సరిపోలేదు.", true); } state.walletBalance -= amt; logWallet("WITHDRAW DEMO", "Simulated Withdrawal", amt, "SUCCESS"); narrateAction(`Withdrew ${inr2(amt)}.`, `${inr2(amt)} విత్‌డ్రా చేశాను.`, true); });

    $("demoTransferForm")?.addEventListener("submit", (e) => { e.preventDefault(); const name = $("recipientName").value.trim(), upi = $("recipientUpi").value.trim(), amount = parseFloat($("transferAmount").value); if (!name || !upi || !(amount > 0)) return narrateAction("Enter valid transfer details.", "సరైన వివరాలు ఇవ్వండి.", true); pendingTransfer = { name, upi, amount }; $("transferIdleState").classList.add("hidden"); $("transferResultStage").classList.add("hidden"); $("transferPreviewDetails").innerHTML = `<p><strong>To:</strong> ${esc(name)} (${esc(upi)})</p><p><strong>Amount:</strong> ${inr2(amount)}</p>`; $("transferPreviewStage").classList.remove("hidden"); narrateAction(`Confirm demo transfer of ${inr2(amount)} to ${name}.`, `${name} కు ${inr2(amount)} నిర్ధారించండి.`); });
    $("cancelDemoTransferBtn")?.addEventListener("click", () => { pendingTransfer = null; $("transferPreviewStage").classList.add("hidden"); $("transferIdleState").classList.remove("hidden"); });
    $("confirmDemoTransferBtn")?.addEventListener("click", () => { if (!pendingTransfer) return; const p = pendingTransfer; pendingTransfer = null; const ok = p.amount <= state.walletBalance; if (ok) state.walletBalance -= p.amount; const entry = logWallet("SEND DEMO", `${p.name} (${p.upi})`, p.amount, ok ? "SUCCESS" : "FAILED"); $("transferPreviewStage").classList.add("hidden"); $("transferResultStage").classList.remove("hidden"); $("receiptStatusBanner").className = `receipt-status ${ok ? "success" : "fail"}`; $("receiptStatusBanner").textContent = ok ? "DEMO TRANSFER SUCCESSFUL" : "DEMO TRANSFER FAILED"; $("receiptBody").innerHTML = `<p><strong>Receipt ID:</strong> ${entry.txId}</p><p><strong>Recipient:</strong> ${esc(p.name)}</p><p><strong>Amount:</strong> ${inr2(p.amount)}</p>`; narrateAction(ok ? `Demo transfer of ${inr2(p.amount)} completed.` : "Transfer failed.", ok ? `${inr2(p.amount)} పూర్తయింది.` : "విఫలమైంది.", true); });
    $("newDemoTransferBtn")?.addEventListener("click", () => { $("transferResultStage").classList.add("hidden"); $("transferIdleState").classList.remove("hidden"); });

    document.querySelectorAll(".loan-tab").forEach((tab) => tab.addEventListener("click", () => { document.querySelectorAll(".loan-tab").forEach((t) => t.classList.remove("active")); tab.classList.add("active"); const pr = LOAN_PRESETS[tab.dataset.loantype]; if (pr) { if ($("loanTypeHeading")) $("loanTypeHeading").textContent = pr.title; $("emiPrincipal").value = pr.amount; $("emiRate").value = pr.rate; $("emiTenure").value = pr.months; calcEmi(); narrateAction(`${pr.title} selected.`, `${pr.title} ఎంచుకున్నాను.`); } }));
    $("emiForm")?.addEventListener("submit", (e) => { e.preventDefault(); calcEmi(); narrateAction(`Monthly EMI is ${$("emiMonthlyResult")?.textContent || "₹0"}.`, `నెలవారీ EMI ${$("emiMonthlyResult")?.textContent || "₹0"}.`, true); });
    $("fdForm")?.addEventListener("submit", (e) => { e.preventDefault(); calcInvestments(); narrateAction(`FD maturity is ${$("fdMaturityOut")?.textContent || "₹0"}.`, `FD మెచ్యూరిటీ ${$("fdMaturityOut")?.textContent || "₹0"}.`, true); });
    $("rdForm")?.addEventListener("submit", (e) => { e.preventDefault(); calcInvestments(); narrateAction(`RD maturity is ${$("rdMaturityOut")?.textContent || "₹0"}.`, `RD మెచ్యూరిటీ ${$("rdMaturityOut")?.textContent || "₹0"}.`, true); });
    $("sipForm")?.addEventListener("submit", (e) => { e.preventDefault(); calcInvestments(); narrateAction(`SIP value is ${$("sipMaturityOut")?.textContent || "₹0"}.`, `SIP విలువ ${$("sipMaturityOut")?.textContent || "₹0"}.`, true); });
    $("ciForm")?.addEventListener("submit", (e) => { e.preventDefault(); calcInvestments(); narrateAction(`Compound value is ${$("ciMaturityOut")?.textContent || "₹0"}.`, `చక్రవడ్డీ విలువ ${$("ciMaturityOut")?.textContent || "₹0"}.`, true); });

    const samples = {
      kyc: "URGENT: Your KYC is pending. Account will be BLOCKED today. Click http://bit.ly/fake-kyc and share OTP.",
      upi: "Enter your UPI PIN to receive ₹2,000 cashback immediately.",
      safe: "Bank Alert: Your demo savings passbook statement is ready for viewing."
    };
    document.querySelectorAll("[data-sample]").forEach((b) => b.addEventListener("click", () => { $("scamMessageInput").value = samples[b.dataset.sample]; const res = analyzeScam(samples[b.dataset.sample]); narrateAction(`Found ${res.foundCount} warning signs.`, `${res.foundCount} హెచ్చరికలు ఉన్నాయి.`); }));
    $("scamAnalyzerForm")?.addEventListener("submit", (e) => { e.preventDefault(); const res = analyzeScam($("scamMessageInput").value); narrateAction(`Found ${res.foundCount} warning signs.`, `${res.foundCount} హెచ్చరికలు ఉన్నాయి.`, true); });
    $("clearScamBtn")?.addEventListener("click", () => { $("scamMessageInput").value = ""; $("scamResultContainer").innerHTML = `<div class="empty-stage"><p>Paste a message and click <strong>Analyze Message</strong>.</p></div>`; });

    $("retryQuestionBtn")?.addEventListener("click", () => { renderQuiz(); narrateAction("Retrying level.", "మళ్లీ ప్రయత్నిస్తున్నాను."); });
    $("nextLevelBtn")?.addEventListener("click", () => { state.quiz.currentLevel = Math.min(50, (state.quiz.currentLevel || 1) + 1); saveState(); renderQuiz(); narrateAction(`Level ${state.quiz.currentLevel}.`, `లెవెల్ ${state.quiz.currentLevel}.`); });
    $("restartQuizBtn")?.addEventListener("click", () => { state.quiz = { currentLevel: 1, completed: [], score: 0, certId: null, certDate: null }; saveState(); renderQuiz(); renderCertificate(); narrateAction("Quiz reset.", "క్విజ్ రీసెట్ చేశాను.", true); });
    $("printCertBtn")?.addEventListener("click", () => { narrateAction("Printing certificate.", "సర్టిఫికేట్ ప్రింట్ చేస్తున్నాను."); window.print(); });

    const sendChat = async (txt) => {
      if (!txt) return;
      state.chat.push({ sender: "user", text: txt });
      state.chat.push({ sender: "tara", text: state.language === "te" ? "ఆలోచిస్తున్నాను..." : "Thinking..." });
      renderChat();
      const reply = await processAssistantPrompt(txt);
      state.chat.pop();
      state.chat.push({ sender: "tara", text: reply });
      saveState(); renderChat(); speak(reply);
    };
    document.querySelectorAll(".chip-prompt").forEach((c) => c.addEventListener("click", () => sendChat(c.dataset.prompt)));
    $("assistantChatForm")?.addEventListener("submit", (e) => { e.preventDefault(); const inp = $("chatMessageInput"); const val = inp.value.trim(); inp.value = ""; sendChat(val); });

    $("profileSettingsForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("settingsStudentName").value.trim();
      if (name) { state.studentName = name; if ($("sidebarStudentName")) $("sidebarStudentName").textContent = name; }
      if ($("settingsVoiceGender")) state.voiceGender = $("settingsVoiceGender").value === "male" ? "male" : "female";
      if ($("settingsGeminiApiKey")) state.geminiApiKey = $("settingsGeminiApiKey").value.trim();
      applyLanguage($("settingsLanguage").value);
      saveState(); updateApiBadge(); renderCertificate(); startAlwaysOnListener();
      narrateAction("Settings and API key saved.", "సెట్టింగ్స్ మరియు API కీ సేవ్ చేశాను.", true);
    });

    ["accMasterToggle", "accLargeTextToggle", "accLargeButtonsToggle", "accHighContrastToggle"].forEach((id) => $(id)?.addEventListener("change", () => {
      state.accessibility = { master: $("accMasterToggle").checked, largeText: $("accLargeTextToggle").checked, largeButtons: $("accLargeButtonsToggle").checked, highContrast: $("accHighContrastToggle").checked };
      saveState(); applyAccessibility(); narrateAction("Accessibility updated.", "యాక్సెసిబిలిటీ మార్చాను.");
    }));

    $("testVoiceEnBtn")?.addEventListener("click", () => { applyLanguage("en"); speak("Welcome to TARA 2.0, Your Personal Financial Guardian."); });
    $("testVoiceTeBtn")?.addEventListener("click", () => { applyLanguage("te"); speak("తారా 2.0 కు స్వాగతం. ఆర్థిక భద్రత మరియు అవగాహన వేదిక."); });
    $("resetAllDataBtn")?.addEventListener("click", () => { const keepKey = state.geminiApiKey; localStorage.removeItem(STORAGE_KEY); state = defaultState(); state.geminiApiKey = keepKey; saveState(); init(); narrateAction("Demo data reset.", "డేటా రీసెట్ చేశాను.", true); });
  }

  function init() {
    ensureSettingsControlsUI();
    if ("speechSynthesis" in window) { window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices(); }
    if ($("sidebarStudentName")) $("sidebarStudentName").textContent = state.studentName;
    if ($("settingsStudentName")) $("settingsStudentName").value = state.studentName;
    if ($("settingsVoiceGender")) $("settingsVoiceGender").value = state.voiceGender || "female";
    if ($("settingsGeminiApiKey")) $("settingsGeminiApiKey").value = getApiKey();
    applyLanguage(state.language); applyAccessibility();
    renderDashboard(); renderTransactions(); renderWallet(); calcEmi(); calcInvestments(); renderQuiz(); renderCertificate(); renderChat();
    updateApiBadge();
    startAlwaysOnListener();
  }

  document.addEventListener("DOMContentLoaded", () => { bindEvents(); init(); });
})();