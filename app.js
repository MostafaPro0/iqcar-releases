(() => {
  const REPO = "MostafaPro0/iqcar-releases";
  const API = `https://api.github.com/repos/${REPO}/releases?per_page=30`;
  const RELEASES_PAGE = `https://github.com/${REPO}/releases/latest`;
  const LANGUAGE_KEY = "iqcar-language";
  const THEME_KEY = "iqcar-theme";
  const BYTES_PER_MEGABYTE = 1024 * 1024;

  const TEXT = {
    ar: {
      brand: "آي كيو كار",
      title: "آي كيو كار · IQ Car — تحميل",
      featuresNav: "المزايا",
      installNav: "التسطيب",
      changelogNav: "الإصدارات",
      contactNav: "تواصل معانا",
      poweredBy: "تطوير وبرمجة",
      poweredByName: "BaytBit · بيت بت للبرمجيات",
      eyebrow: "لشاشات العربيات الأندرويد",
      headline: "عربيتك أذكى، من غير إنترنت",
      lead: "آي كيو كار بيحوّل شاشة العربية لمنظومة قيادة ذكية: بيسجّل رحلاتك بالـ GPS، وينبّهك لو نسيت النور أو فرامل اليد، ويتحكّم في موسيقى موبايلك، ويسجّل الرجوع والمواقف — كله أوفلاين.",
      downloadApk: "تحميل التطبيق (APK)",
      howToInstall: "إزاي أسطّبه؟",
      autoUpdateNote: "الموقع بيعرض آخر إصدار تلقائياً، والتطبيق نفسه بيحدّث نفسه من الإعدادات ← تحديث التطبيق.",
      spec1Title: "أوفلاين بالكامل",
      spec1Desc: "مفيش إنترنت في أي حاجة",
      spec2Title: "عربي وإنجليزي",
      spec2Desc: "فاتح وغامق، ومقاس شاشة 2000×1200",
      spec3Title: "بيقرا العربية",
      spec3Desc: "النور والكونتاكت والفتيس من الشاشة",
      featuresTitle: "كل اللي بيعمله",
      featuresSub: "مزايا معمولة مخصوص لشاشة عربيتك.",
      shotCluster: "عدّاد السرعة والتسجيل التلقائي للرحلات",
      shotBt: "كارت موسيقى البلوتوث: اسم الأغنية والتحكّم",
      shotLog: "سجل التشغيلات: الكونتاكت والنور والرجوع والمواقف",
      installTitle: "التسطيب على الشاشة",
      changelogTitle: "سجل الإصدارات",
      changelogSub: "كل إصدار اتنشر، الأحدث الأول.",
      contactTitle: "تواصل معانا",
      contactSub: "عندك سؤال أو فكرة أو مشكلة؟ كلّم فريق BaytBit على طول.",
      developerName: "BaytBit · بيت بت للبرمجيات",
      developerRole: "مطوّر آي كيو كار",
      contactEmail: "إيميل",
      switchTo: "English",
      version: (v) => `الإصدار ${v}`,
      whatsNew: (v) => `الجديد في ${v}`,
      megabytes: (v) => `${v} ميجا`,
      footer: (v, d) => `آي كيو كار ${v} · ${d}`,
      loadFailed: "مقدرناش نجيب آخر إصدار دلوقتي — الزرار هيفتح صفحة الإصدارات على GitHub.",
      latestTag: "الأحدث",
      download: "تحميل",
      carTitle: "إنت فاتح من شاشة العربية ✓",
      carBody: "ده المكان الصح. دوس «تحميل التطبيق» وسطّبه على الشاشة دي على طول.",
      phoneTitle: "التطبيق ده لشاشة العربية بس",
      phoneBody: "آي كيو كار لازم يتسطّب على شاشة العربية نفسها، مش على الموبايل. افتح متصفح الشاشة واكتب العنوان ده:",
      desktopTitle: "التسطيب بيكون على شاشة العربية",
      desktopBody: "افتح العنوان ده من متصفح شاشة العربية، أو نزّل الملف على فلاشة ووصّلها بالشاشة:",
      downloadForCar: "تحميل للنقل للعربية (APK)",
      switchToCar: "أنا فاتح من شاشة العربية",
      switchToOther: "مش شاشة عربية؟",
    },
    en: {
      brand: "IQ Car",
      title: "IQ Car — Smart cockpit for Android car head units",
      featuresNav: "Features",
      installNav: "Install",
      changelogNav: "Releases",
      contactNav: "Contact",
      poweredBy: "Developed by",
      poweredByName: "BaytBit Software",
      eyebrow: "For Android car head units",
      headline: "A smarter car, no internet needed",
      lead: "IQ Car turns the car's head unit into a smart cockpit: it records your trips by GPS, warns you about lights or the handbrake, controls your phone's music, and logs reversing and parking — all offline.",
      downloadApk: "Download the app (APK)",
      howToInstall: "How to install",
      autoUpdateNote: "This page always shows the latest release, and the app updates itself from Settings → Update app.",
      spec1Title: "Fully offline",
      spec1Desc: "No internet for anything",
      spec2Title: "Arabic & English",
      spec2Desc: "Light and dark, built for 2000×1200",
      spec3Title: "Reads the car",
      spec3Desc: "Lights, ignition and reverse gear",
      featuresTitle: "What it does",
      featuresSub: "Built specifically for your car's head unit.",
      shotCluster: "Speedometer and automatic trip recording",
      shotBt: "Bluetooth music card: track name and controls",
      shotLog: "Ignition log: ignition, lights, reverse and parking",
      installTitle: "Installing on the head unit",
      changelogTitle: "Release history",
      changelogSub: "Every published release, newest first.",
      contactTitle: "Contact us",
      contactSub: "Questions, ideas or a problem? Reach the BaytBit team directly.",
      developerName: "BaytBit Software",
      developerRole: "IQ Car developer",
      contactEmail: "Email",
      switchTo: "العربية",
      version: (v) => `Version ${v}`,
      whatsNew: (v) => `What's new in ${v}`,
      megabytes: (v) => `${v} MB`,
      footer: (v, d) => `IQ Car ${v} · ${d}`,
      loadFailed: "Couldn't load the latest release right now — the button opens the GitHub releases page.",
      latestTag: "Latest",
      download: "Download",
      carTitle: "You're on the car's head unit ✓",
      carBody: "This is the right place. Tap Download and install it right here on this screen.",
      phoneTitle: "This app is for the car's head unit only",
      phoneBody: "IQ Car must be installed on the car's screen itself, not on a phone. Open the head unit's browser and type this address:",
      desktopTitle: "Install it on the car's head unit",
      desktopBody: "Open this address in the head unit's browser, or copy the file to a USB stick and plug it into the screen:",
      downloadForCar: "Download to move to the car (APK)",
      switchToCar: "I'm on the car's screen",
      switchToOther: "Not a car screen?",
    },
  };

  const FEATURES = {
    ar: [
      ["🗺️", "تسجيل الرحلات بالـ GPS", "تسجيل تلقائي من غير ما تدوس حاجة: المسافة والمدة ومتوسط وأقصى سرعة ومسار كل رحلة، وتوقيت من الـ GPS نفسه."],
      ["💡", "تنبيهات العربية", "«نسيت النور منوّر» لما تقفل العربية، «الدنيا ليل والنور مطفي» بحساب المغرب من مكانك، وتنبيه فرامل اليد."],
      ["🎵", "موسيقى البلوتوث", "اسم الأغنية والفنان وشريط التقدّم، والسابق والتشغيل والتالي لموبايلك مباشرة من الرئيسية."],
      ["↩️", "كاميرا وتسجيل الرجوع", "تسجيل فيديو تلقائي لما تحط رجوع، من إشارة الفتيس الحقيقية، مع عدّاد مرات الرجوع."],
      ["🅿️", "ركنت فين؟", "لما تقفل العربية مكانك بيتسجّل، وتفتحه على الخريطة بضغطة."],
      ["📋", "سجل التشغيلات", "كل حدث لوحده: فتح وقفل الكونتاكت، النور، الرجوع، وتجاوز السرعة — بفلاتر."],
      ["🛡️", "وضع الصيانة / السايس", "حدّد نطاق وسرعة قصوى قبل ما تسيب العربية، والتطبيق يسجّل أي خروج أو تجاوز."],
      ["📊", "تقرير تقييم السائق", "تقرير لكل فترة: الرحلات والمسافة والمخالفات والتقييم."],
      ["🚨", "تنبيه السرعة القصوى", "صوت وتسجيل الحدث والمكان لو عدّيت الحد اللي تختاره."],
      ["🕒", "ساعة مضبوطة من الـ GPS", "الشاشة بتنسى الساعة كل ما تتقفل؛ التطبيق بيظبطها من الأقمار الصناعية."],
      ["🎨", "مظهر بيتبع النور", "ولّع النور يقلب غامق، طفّيه يرجع فاتح — اختياري."],
      ["⬇️", "تحديث تلقائي", "التطبيق بيشوف الإصدارات الجديدة ويحدّث نفسه، ويعرض الجديد في كل إصدار."],
    ],
    en: [
      ["🗺️", "GPS trip tracking", "Automatic recording with no taps: distance, duration, average and top speed and the route of every trip, timed by GPS."],
      ["💡", "Car alerts", "\"Lights left on\" when you switch off, \"dark with lights off\" using sunset from your position, and a handbrake warning."],
      ["🎵", "Bluetooth music", "Track title, artist and progress, with previous, play and next for your phone right on the home screen."],
      ["↩️", "Reverse camera & recording", "Automatic video recording when you shift into reverse, from the real gear signal, with a reverse counter."],
      ["🅿️", "Where did I park?", "Your location is saved when you switch off, and opens on the map in one tap."],
      ["📋", "Ignition log", "Every event on its own: ignition on/off, lights, reverse and speeding — with filters."],
      ["🛡️", "Valet mode", "Set a zone and a speed cap before handing over the car, and every exit or overspeed is logged."],
      ["📊", "Driver scorecard", "A report for any period: trips, distance, violations and a score."],
      ["🚨", "Speed limit alert", "A beep plus the event and location logged when you pass your chosen limit."],
      ["🕒", "Clock set from GPS", "The head unit forgets the time on every power-off; IQ Car sets it from the satellites."],
      ["🎨", "Theme follows the lights", "Lights on turns the app dark, lights off turns it light — optional."],
      ["⬇️", "Automatic updates", "The app finds new releases, updates itself and shows what changed."],
    ],
  };

  const STEPS = {
    ar: [
      ["التسطيب لازم يكون على شاشة العربية نفسها", "التطبيق بيقرا النور والكونتاكت والفتيس والبلوتوث من الشاشة، فمش هيشتغل على موبايل."],
      ["افتح الصفحة دي من متصفح الشاشة", "اكتب العنوان mostafapro0.github.io/iqcar-releases — أو نزّل ملف الـ APK على فلاشة ووصّلها بالشاشة."],
      ["دوس «تحميل التطبيق» وافتح الملف", "لو طلب إذن «تثبيت من مصادر غير معروفة» وافق للمتصفح أو مدير الملفات."],
      ["افتح آي كيو كار ووافق على الأذونات", "الموقع (GPS) والكاميرا والمايك والإشعارات — عشان التسجيل والتنبيهات تشتغل."],
      ["التحديثات بعد كده تلقائي", "من الإعدادات ← تحديث التطبيق جوه العربية، من غير ما ترجع للصفحة دي."],
    ],
    en: [
      ["It must be installed on the car's screen itself", "The app reads the lights, ignition, gear and Bluetooth from the head unit, so it won't work on a phone."],
      ["Open this page in the head unit's browser", "Type mostafapro0.github.io/iqcar-releases — or copy the APK to a USB stick and plug it into the screen."],
      ["Tap Download and open the file", "If it asks to allow installs from unknown sources, allow it for the browser or file manager."],
      ["Open IQ Car and grant the permissions", "Location (GPS), camera, microphone and notifications — so recording and alerts work."],
      ["Later updates are automatic", "From Settings → Update app inside the car, without coming back here."],
    ],
  };

  const DEVICE_KEY = "iqcar-device";
  const HEAD_UNIT_MODEL = new RegExp([
    "uis7862", "uis7870", "uis8141", "uis8581", "ums512", "ums9230", "sc9863", "sp9863", "sc9853", "sc7731",
    "ac8227", "ac8257", "8227l", "mt8259", "mt8666", "mt8667", "\\bpx[3456]\\b", "px30", "rk3188", "rk3399",
    "\\bt3l\\b", "\\bt507\\b", "\\bts10\\b", "\\bts18\\b", "\\bcc3\\b", "teyes", "fyt", "\\bsyu\\b", "natv",
    "joying", "atoto", "dasaita", "isudar", "eonon", "xtrons", "pumpkin", "seicane", "junsun", "ownice",
    "hizpo", "erisin", "mekede", "autoradio", "car ?radio", "car ?stereo", "car ?play", "head ?unit",
  ].join("|"), "i");

  const ICONS = {
    car: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M6 17v2M18 17v2M3 13l2-6a2 2 0 0 1 1.9-1.4h10.2A2 2 0 0 1 19 7l2 6v4H3z"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/></svg>',
    phone: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>',
    desktop: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  };

  let device = "desktop";
  let detectedModel = "";

  let releases = null;
  let language = chooseLanguage();
  let theme = chooseTheme();

  function chooseLanguage() {
    try {
      const saved = localStorage.getItem(LANGUAGE_KEY);
      if (saved && TEXT[saved]) return saved;
    } catch (_) {}
    return (navigator.language || "ar").toLowerCase().startsWith("ar") ? "ar" : "en";
  }

  function chooseTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function savedDevice() {
    try {
      const v = localStorage.getItem(DEVICE_KEY);
      if (v === "car" || v === "phone" || v === "desktop") return v;
    } catch (_) {}
    return null;
  }

  function guessDevice() {
    const saved = savedDevice();
    if (saved) return saved;
    const ua = navigator.userAgent || "";
    if (HEAD_UNIT_MODEL.test(ua) || HEAD_UNIT_MODEL.test(detectedModel)) return "car";
    if (/iPhone|iPad|iPod/i.test(ua)) return "phone";
    if (/Android/i.test(ua)) {
      const hinted = navigator.userAgentData && navigator.userAgentData.mobile;
      const mobile = hinted || /Mobile/i.test(ua);
      const long = Math.max(screen.width, screen.height);
      const short = Math.min(screen.width, screen.height) || 1;
      const landscape = window.matchMedia && window.matchMedia("(orientation: landscape)").matches;
      if (!mobile && landscape && long / short >= 1.65) return "car";
      return "phone";
    }
    return "desktop";
  }

  function applyDevice() {
    const text = TEXT[language];
    const banner = document.getElementById("device-banner");
    const link = document.getElementById("primary-link");
    const label = link.querySelector("[data-i18n='downloadApk']");
    const address = document.getElementById("site-address");
    const toggle = document.getElementById("device-switch");

    banner.classList.remove("is-car", "is-warn");
    banner.classList.add(device === "car" ? "is-car" : "is-warn");
    document.getElementById("device-icon").innerHTML = ICONS[device];
    document.getElementById("device-title").textContent =
      device === "car" ? text.carTitle : device === "phone" ? text.phoneTitle : text.desktopTitle;
    document.getElementById("device-body").textContent =
      device === "car" ? text.carBody : device === "phone" ? text.phoneBody : text.desktopBody;
    address.hidden = device === "car";
    banner.hidden = false;

    label.textContent = device === "car" ? text.downloadApk : text.downloadForCar;
    link.classList.toggle("btn-primary", device === "car");
    link.classList.toggle("btn-outline", device !== "car");

    toggle.textContent = device === "car" ? text.switchToOther : text.switchToCar;
    toggle.hidden = false;
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function inline(s) {
    return escapeHtml(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function renderMarkdown(md) {
    const out = [];
    let list = null;
    const closeList = () => {
      if (list) {
        out.push(`<ul>${list.join("")}</ul>`);
        list = null;
      }
    };
    for (const raw of (md || "").split(/\r?\n/)) {
      const line = raw.trim();
      if (!line) {
        closeList();
        continue;
      }
      if (/^##\s+IQ Car/i.test(line)) continue;
      const heading = line.match(/^#{2,4}\s+(.*)$/);
      const bullet = line.match(/^[-*•]\s+(.*)$/);
      if (heading) {
        closeList();
        out.push(`<h3>${inline(heading[1])}</h3>`);
      } else if (bullet) {
        list = list || [];
        list.push(`<li>${inline(bullet[1])}</li>`);
      } else {
        closeList();
        out.push(`<p>${inline(line)}</p>`);
      }
    }
    closeList();
    return out.join("");
  }

  function apkOf(release) {
    return (release.assets || []).find((a) => (a.name || "").toLowerCase().endsWith(".apk")) || null;
  }

  function versionOf(release) {
    return (release.tag_name || "").replace(/^v/i, "");
  }

  function dateOf(release) {
    const d = release.published_at ? new Date(release.published_at) : null;
    if (!d || isNaN(d)) return "";
    return d.toLocaleDateString(language === "ar" ? "ar-EG" : "en-GB", { year: "numeric", month: "long", day: "numeric" });
  }

  function sizeText(bytes) {
    return TEXT[language].megabytes(Math.round(bytes / BYTES_PER_MEGABYTE));
  }

  function applyText() {
    const text = TEXT[language];
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = text.title;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = text[el.dataset.i18n];
      if (typeof value === "string") el.textContent = value;
    });
    document.getElementById("language-toggle").textContent = text.switchTo;
  }

  function applyFeatures() {
    const grid = document.getElementById("feature-grid");
    grid.replaceChildren(...FEATURES[language].map(([icon, title, body]) => {
      const card = document.createElement("article");
      card.className = "feature-card";
      const i = document.createElement("span");
      i.className = "feature-icon";
      i.textContent = icon;
      const h = document.createElement("h3");
      h.textContent = title;
      const p = document.createElement("p");
      p.textContent = body;
      card.append(i, h, p);
      return card;
    }));
  }

  function applySteps() {
    const list = document.getElementById("step-list");
    list.replaceChildren(...STEPS[language].map(([title, body], index) => {
      const li = document.createElement("li");
      const num = document.createElement("span");
      num.className = "step-num";
      num.textContent = String(index + 1);
      const wrap = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = title;
      const p = document.createElement("p");
      p.textContent = body;
      wrap.append(strong, p);
      li.append(num, wrap);
      return li;
    }));
  }

  function applyLatest() {
    const text = TEXT[language];
    const latest = releases && releases[0];
    const apk = latest && apkOf(latest);
    const link = document.getElementById("primary-link");
    const meta = document.getElementById("primary-meta");
    const header = document.getElementById("header-version");
    const section = document.getElementById("whats-new");

    if (!latest || !apk) {
      link.href = RELEASES_PAGE;
      meta.textContent = "";
      header.hidden = true;
      section.hidden = true;
      return;
    }

    const version = versionOf(latest);
    link.href = apk.browser_download_url;
    meta.textContent = `${text.version(version)} · ${sizeText(apk.size)}`;
    header.textContent = `v${version}`;
    header.hidden = false;

    document.getElementById("whats-new-title").textContent = text.whatsNew(version);
    document.getElementById("whats-new-date").textContent = dateOf(latest);
    document.getElementById("whats-new-body").innerHTML = renderMarkdown(latest.body);
    document.getElementById("footer-version").textContent = text.footer(version, dateOf(latest));
    section.hidden = false;
  }

  function applyChangelog() {
    const text = TEXT[language];
    const list = document.getElementById("release-list");
    if (!releases || !releases.length) {
      list.replaceChildren();
      return;
    }
    list.replaceChildren(...releases.map((release, index) => {
      const item = document.createElement("details");
      item.className = "release-item";
      item.open = index === 0;
      const summary = document.createElement("summary");
      const name = document.createElement("span");
      name.className = "release-name";
      name.textContent = `v${versionOf(release)}`;
      const date = document.createElement("span");
      date.className = "release-date";
      date.textContent = dateOf(release);
      summary.append(name, date);
      if (index === 0) {
        const tag = document.createElement("span");
        tag.className = "latest-tag";
        tag.textContent = text.latestTag;
        summary.append(tag);
      }
      const body = document.createElement("div");
      body.className = "release-body";
      body.innerHTML = renderMarkdown(release.body);
      const apk = apkOf(release);
      if (apk) {
        const a = document.createElement("a");
        a.className = "btn btn-subtle btn-sm";
        a.href = apk.browser_download_url;
        a.textContent = `${text.download} · ${sizeText(apk.size)}`;
        body.append(a);
      }
      item.append(summary, body);
      return item;
    }));
  }

  function render() {
    document.documentElement.dataset.theme = theme;
    applyText();
    applyFeatures();
    applySteps();
    applyLatest();
    applyChangelog();
    applyDevice();
  }

  document.getElementById("language-toggle").addEventListener("click", () => {
    language = language === "ar" ? "en" : "ar";
    try { localStorage.setItem(LANGUAGE_KEY, language); } catch (_) {}
    render();
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
    document.documentElement.dataset.theme = theme;
  });

  document.getElementById("device-switch").addEventListener("click", () => {
    device = device === "car" ? (/Android|iPhone|iPad/i.test(navigator.userAgent) ? "phone" : "desktop") : "car";
    try { localStorage.setItem(DEVICE_KEY, device); } catch (_) {}
    applyDevice();
  });

  device = guessDevice();
  render();
  if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(["model"])
      .then((v) => {
        detectedModel = (v && v.model) || "";
        const next = guessDevice();
        if (next !== device) {
          device = next;
          applyDevice();
        }
      })
      .catch(() => {});
  }
  fetch(API, { headers: { Accept: "application/vnd.github+json" }, cache: "no-cache" })
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    })
    .then((list) => {
      releases = list
        .filter((r) => !r.draft && !r.prerelease)
        .sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
      render();
    })
    .catch(() => {
      const note = document.getElementById("status-note");
      note.textContent = TEXT[language].loadFailed;
    });
})();
