/* Mente Amiga · language toggle (Spanish default, English option) and mobile menu */
(function () {
  "use strict";

  var STORAGE_KEY = "menteamiga-lang";

  // Spanish lives in index.html; it is read from the page on load.
  var EN = {
    pageTitle: "Mente Amiga · Life skills at school",
    metaDescription: "Mente Amiga is a school programme by Consciente in which students learn to understand their emotions, handle everyday challenges and get along better with others.",

    skip: "Skip to content",
    brandAria: "Mente Amiga, home",
    menu: "Menu",
    navAria: "Main",
    langAria: "Language",
    navHow: "How it works",
    navWorkshops: "The workshops",
    navWho: "Who delivers it",
    navEval: "Does it work?",
    navAbout: "About us",
    navContact: "Contact",

    heroEyebrow: "Life skills at school",
    heroLead: "A school programme in which students in grades 3 to 5 learn to understand their emotions, handle everyday challenges and get along better with others.",
    heroSub: "An initiative of Consciente in public schools in eastern El Salvador.",
    heroBtnHow: "How it works",
    heroBtnContact: "Contact",
    altHero: "A facilitator supports two students who are sorting cards on a table during a workshop.",
    capHero: "Classroom workshop, Consciente, 2025.",

    whyTitle: "Why Mente Amiga?",
    whyIntro: "Emotions shape how each student learns, how they get along with classmates and what a school day is like for their teachers. Recognising what you feel, calming down and resolving a conflict are skills that can be learned, just like reading or adding.",
    whyText: "School is a good place to learn them: it reaches almost every child, every day. Mente Amiga brings practical tools into the classroom so that students feel safe, supported and ready to learn.",

    howTitle: "How it works",
    howIntro: "Mente Amiga combines workshops for the whole class with life skills coaching sessions, in small groups or one-to-one, so that every student gets the kind of support that helps them.",
    tier1Title: "Workshops for the whole class",
    tier1Text: "A weekly 45-minute workshop over two school years, during regular class time.",
    tier2Title: "Small-group coaching",
    tier2Text: "Small-group sessions to practise what is learned in class at a calmer pace, for example handling anger or worry, or getting along with others. Families give their consent.",
    tier3Title: "One-to-one coaching",
    tier3Text: "For some students, coaching is offered one-to-one and confidentially, in coordination with the family.",
    altCircle: "Students holding hands form a circle on the school's sports court during a game.",
    capCircle: "Social and emotional learning workshop in a school, Consciente, 2025.",

    wsTitle: "The workshops",
    wsFacts: "48 workshops · 45 minutes · 2 school years",
    wsIntro: "At the heart of Mente Amiga are 48 workshops, one a week, over two school years. Learning is progressive (each topic builds on the previous ones), active and participatory. Each workshop comes with a step-by-step guide: what to say, what to ask, which materials to use and how to look after the group. This means it can be delivered with confidence, even by someone without training in psychology.",
    axis1Title: "¡Yo Sí Puedo! (Yes, I can!)",
    axis1Kicker: "Personal development",
    axis1Motto: "I get to know myself and learn to manage my emotions.",
    axis1Text: "Students learn to understand their emotions, thoughts and actions, and build tools to face everyday challenges.",
    learnTitle1: "What do they learn?",
    axis1L1: "Recognise and understand their own emotions.",
    axis1L2: "Identify and question their thoughts.",
    axis1L3: "Regulate their emotions and control their impulses.",
    axis1L4: "Cope with difficulties and learn from mistakes.",
    axis1L5: "Tell apart what they can and cannot control.",
    toolsTitle1: "Tools for life",
    axis2Title: "¡Juntos Podemos Más! (Together we can do more!)",
    axis2Kicker: "Relationships and getting along",
    axis2Motto: "I connect with others and learn to get along with them.",
    axis2Text: "Students develop skills to build healthy relationships, put themselves in other people's shoes and contribute to living together respectfully.",
    learnTitle2: "What do they learn?",
    axis2L1: "Understand other people's feelings and perspectives.",
    axis2L2: "Make friends and work in a team.",
    axis2L3: "Communicate respectfully and resolve conflicts.",
    axis2L4: "Handle peer pressure and recognise risky situations, including on social media.",
    axis2L5: "Identify their support networks and learn to ask for help.",
    toolsTitle2: "Tools for life",
    axis1C1: "Thought detective",
    axis1C2: "Circles of control",
    axis1C3: "Not-yet flower",
    axis1C4: "Anger thermometer",
    axis1C5: "Self-control traffic light",
    axis2C1: "Feelings glasses",
    axis2C2: "My support network",
    axis2C3: "I-message",
    axis2C4: "4 brave steps",
    altWbDetectives: "Workbook page: thought detectives.",
    capWb: "Pages from the student workbook, year one.",
    wbTitle: "My workbook",
    wbKicker: "A workbook to learn, reflect and grow",
    wbText1: "Every student has their own workbook, which accompanies them throughout the workshops.",
    wbText2: "Through illustrations, activities and small challenges, students go deeper into what they have learned and practise their new skills in everyday life.",
    wbL1: "Remember the tools from each workshop.",
    wbL2: "Reflect on their own experiences.",
    wbL3: "Practise what they have learned in and out of the classroom.",
    altWbCover: "Cover of the Mente Amiga student workbook “Mi cuaderno”.",
    altWbSemaforo: "Workbook page: the traffic-light technique for calming down before acting.",
    altWbCirculo: "Workbook page: my circle of trust, the people who support me.",
    step1Motto: "We get ready to learn.",
    step2Motto: "We recognise, understand and practise.",
    step3Motto: "We take what we have learned into our lives.",
    sessionTitle: "What a workshop looks like",
    sessionIntro: "45 minutes, with a structure that repeats in every workshop and combines reflection, movement, play and practice.",
    step1Time: "10 min",
    step1Title: "Opening",
    step1Text: "Welcome, a recap of the previous workshop, an emotional check-in (what I feel, how strongly and where I notice it in my body) and a short breathing exercise.",
    step2Time: "30 min",
    step2Title: "Content",
    step2Text: "Starting from everyday situations, students practise a new tool through games, movement and role-play, in pairs or groups:",
    rca1: "Recognise",
    rca1q: "What is happening?",
    rca2: "Understand",
    rca2q: "Why is it happening?",
    rca3: "Act",
    rca3q: "What can I do?",
    step3Time: "5 min",
    step3Title: "Closing",
    step3Text: "Reflection (“What did I learn today? In which situations can I use it? Who can help me?”) and a short task for the week in the workbook, to apply what they have learned in and out of school.",
    wsBase: "The workshops build on cognitive-behavioural strategies, among the most studied approaches worldwide, and follow the international CASEL framework for social and emotional learning. Every fourth workshop is a “Let's practise!” session that reviews what was learned through a circuit of stations.",
    altLaugh: "A facilitator talks with students who are laughing as they work at their desks.",
    altMove: "Students play with balloons in the classroom during a movement activity.",
    altCard: "A facilitator smiles and holds up a card next to a presentation.",
    altBoard: "A facilitator explains next to a flip chart covered with colourful notes.",
    capGallery: "Social and emotional learning workshops in schools, Consciente.",

    whoTitle: "Who supports the students",
    whoIntro: "Mente Amiga is offered in two ways, with the same content:",
    altTraining: "A group of professionals takes part in a training session in a classroom.",
    who1Title: "School psychologists",
    who1Text: "Each psychologist works with four schools, spending one day a week in each. They run the workshops and the coaching sessions.",
    altTeachers: "A facilitator presents a topic to a group of teachers during a training session.",
    who2Title: "Trained and supported teachers",
    who2Text: "Class teachers receive training and ongoing support to run the workshops and hold short coaching conversations, backed by psychologists.",
    capWho: "Photos: training sessions, Consciente.",

    evalTitle: "Does it work?",
    evidTitle: "Built on the best available evidence",
    evidIntro: "Mente Amiga does not start from scratch. The sequence of workshops draws on social and emotional learning programmes that have been successfully evaluated, such as 4Rs, INSIGHTS, Caring School Community and Character Strong, and was developed with expert advice in psychology from the University of California, Berkeley. Each skill it teaches is backed by rigorous research:",
    ev1Title: "Thoughts, emotions and actions",
    ev1Text: "Cognitive-behavioural techniques are among the most researched approaches; a review of meta-analyses confirms their effectiveness, especially for dealing with worry and sadness.",
    ev2Title: "Social and emotional learning",
    ev2Text: "A meta-analysis of 213 school programmes found improvements in students' skills, behaviour and academic performance.",
    ev3Title: "Growth mindset",
    ev3Text: "A nationwide randomised trial improved the grades of lower-achieving students.",
    ev4Title: "Empathy",
    ev4Text: "The Roots of Empathy programme reduced aggression and increased prosocial behaviour in a controlled study.",
    ev5Title: "Preventing bullying",
    ev5Text: "School anti-bullying programmes reduce both bullying and victimisation.",
    ev6Title: "Lessons with a step-by-step guide",
    ev6Text: "In low- and middle-income countries, scripted lessons are among the most effective ways to improve learning.",
    evalSub: "And we are testing it in El Salvador",
    evalIntro: "What works in other countries does not always work the same way everywhere. That is why we want to know whether Mente Amiga improves the well-being and learning of Salvadoran students, and which form of support works best: psychologists or trained teachers.",
    figSchools: "public schools in La Unión, Morazán, San Miguel and Usulután",
    figLottery: "lottery",
    figArm1: "Mente Amiga with psychologists",
    figArm2: "Mente Amiga with trained teachers",
    figArm3: "continue with their usual activities",
    figT1When: "Feb–Mar 2027",
    figT1: "Baseline measurement",
    figT2When: "Apr–Sep 2027",
    figT2: "First year of Mente Amiga",
    figT3When: "Oct 2027",
    figT3: "Midline measurement",
    figT4When: "Apr–Sep 2028",
    figT4: "Second year of Mente Amiga",
    figT5When: "Oct 2028",
    figT5: "Endline measurement",
    figCap: "Evaluation design and planned timeline.",
    whyLotteryTitle: "Why a lottery?",
    whyLotteryText: "Assigning schools by lottery is the most reliable way to know whether a change is due to the programme and not to other circumstances: the three groups are similar from the start, and the only thing that sets them apart is Mente Amiga. It is the method used worldwide to evaluate education and social programmes.",
    measTitle: "What we measure",
    meas1: "Students' well-being and how they get along",
    meas2: "Learning in mathematics and language",
    meas3: "Friendships and relationships between classmates",
    meas4: "Classroom climate, through classroom observations",
    meas5: "Teachers' well-being",
    meas6: "Costs of each form of support",

    aboutTitle: "About us",
    aboutConsciente: "Mente Amiga is a programme of Consciente, a Salvadoran non-profit organisation based in Morazán. Consciente works with public schools in the east of the country to strengthen reading and writing, mathematics and social and emotional learning, with a focus on rural communities, in partnership with Consciente Switzerland. A research team from the universities of Zurich, Konstanz and Bern supports the design and evaluation.",
    linkSV: "Consciente El Salvador",
    linkCH: "Consciente Switzerland",
    footSV: "Consciente El Salvador",
    footCH: "Consciente Switzerland",
    linkSVAria: "Consciente El Salvador: consciente.ong",
    linkCHAria: "Consciente Switzerland: consciente.ch",
    teamTitle1: "Consciente team",
    roleSalvador: "Coordinator of the Educational Innovation Programme",
    roleJeremias: "Psychologist",
    roleKarla: "Psychotherapist",
    roleJeimy: "Psychologist",
    teamTitle2: "Research team",
    roleMartina: "University of Zurich",
    roleFanny: "University of Konstanz",
    roleMiriam: "University of Bern",
    roleCarlos: "University of California, Berkeley",
    fundTitle: "Funding",
    fundText: "Mente Amiga is supported by:",
    fund1Alt: "Fund for Innovation in Development (FID)",
    fund1Name: "Fund for Innovation in Development (FID)",
    fund1Text: "A public innovation fund chaired by Nobel laureate in economics Esther Duflo.",
    fund3Text: "A philanthropic foundation that promotes evidence-based projects and has supported Consciente's educational innovation programme since 2024.",
    fund2Alt: "University of Zurich",
    fund2Name: "FAN Academic Excellence Fellowship",
    fund2Text: "From UZH Alumni, the alumni association of the University of Zurich.",

    contactTitle: "Contact",
    contactIntro: "Do you have questions about Mente Amiga? Write to us.",
    formName: "Name",
    formEmail: "Email",
    formMsg: "Message",
    formSend: "Send",

    consentNote: "The photos show Consciente activities and are published with the consent of the families and of the people shown.",
    footerTag: "A programme of Consciente"
  };

  var ES = {};
  var textEls = document.querySelectorAll("[data-i18n]");
  var altEls = document.querySelectorAll("[data-i18n-alt]");
  var ariaEls = document.querySelectorAll("[data-i18n-aria]");
  var metaDesc = document.querySelector('meta[name="description"]');

  // Capture the Spanish originals from the page.
  textEls.forEach(function (el) { ES[el.getAttribute("data-i18n")] = el.textContent; });
  altEls.forEach(function (el) { ES[el.getAttribute("data-i18n-alt")] = el.getAttribute("alt"); });
  ariaEls.forEach(function (el) { ES[el.getAttribute("data-i18n-aria")] = el.getAttribute("aria-label"); });
  ES.pageTitle = document.title;
  ES.metaDescription = metaDesc ? metaDesc.getAttribute("content") : "";

  function applyLang(lang) {
    var dict = lang === "en" ? EN : ES;
    function t(key) { return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : ES[key]; }

    textEls.forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    altEls.forEach(function (el) { el.setAttribute("alt", t(el.getAttribute("data-i18n-alt"))); });
    ariaEls.forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    document.title = t("pageTitle");
    if (metaDesc) { metaDesc.setAttribute("content", t("metaDescription")); }
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  function savedLang() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function saveLang(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable */ }
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      applyLang(lang);
      saveLang(lang);
    });
  });

  if (savedLang() === "en") { applyLang("en"); }

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function closeNav() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { closeNav(); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { closeNav(); toggle.focus(); }
    });
  }

  // Contact form: opens the visitor's email program with the message filled in.
  var CONTACT = "martina.jakob@consciente.ch";
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) { return; }
      var name = form.elements["nombre"].value.trim();
      var email = form.elements["correo"].value.trim();
      var msg = form.elements["mensaje"].value.trim();
      var subject = "Mente Amiga · " + name;
      var body = msg + "\n\n" + name + "\n" + email;
      window.location.href = "mailto:" + CONTACT + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  var year = document.getElementById("year");
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
