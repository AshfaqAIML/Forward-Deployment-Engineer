/* ============ FDE Academy — views part 25: the Schools section (2026 master curriculum) ============
   The official programme architecture, browsable end to end:
     #/schools        — the 18 schools at a glance, grouped by programme stage
     #/school/A       — a school landing page: description, courses, module map
     #/mcourse/A1      — a course's full structure: modules → chapters → lessons
   Data comes from app/24-data-schools.js (MCS), generated verbatim from the
   FDE_Programme_Master_Curriculum_Architecture.pdf. This section is the
   SYLLABUS — taught, interactive lessons live in the Courses section. */
"use strict";

/* The two master-curriculum courses that are already taught on the platform
   (the 2026 programme track). Maps course code → platform course id. */
const MCS_TAUGHT = { A1: "fde_a1", A2: "fde_a2", B1: "fde_b1" };

const fmtH = h => (h % 1 === 0 ? String(h) : h.toFixed(1)) + " h";

function mcs_firstSentence(d) {
  const m = String(d || "").match(/^[^.!?]*[.!?]/);
  return m ? m[0] : String(d || "");
}

/* ---------------- SCHOOLS OVERVIEW ---------------- */
route("schools", {
  title: () => "Programme schools",
  render() {
    const sc = MCS.scale;
    return `<div class="wrap">
    <div class="page-head"><h1>Programme schools</h1>
    <p class="lede">The official structure of the Forward Deployed Engineer programme: ${MCS.schools.length} schools organised into four stages, reproduced exactly as documented in the Master Curriculum Architecture (v1.0, issued ${MCS.meta.issued}). Browse any school for its courses, and any course for its complete module, chapter and lesson syllabus — ${sc.lessons} individually coded lessons in total, sequenced from absolute beginner to job-ready.</p></div>

    <div class="grid g6" style="margin:18px 0 8px">
      <div class="kpi"><div class="v">${sc.schools}</div><div class="l">Schools</div></div>
      <div class="kpi"><div class="v">${sc.courses}</div><div class="l">Courses</div></div>
      <div class="kpi"><div class="v">${sc.modules}</div><div class="l">Modules</div></div>
      <div class="kpi"><div class="v">${sc.chapters}</div><div class="l">Chapters</div></div>
      <div class="kpi"><div class="v">${sc.lessons}</div><div class="l">Lessons</div></div>
      <div class="kpi"><div class="v">${sc.hours.toLocaleString()}</div><div class="l">Guided hours</div></div>
    </div>

    <div class="statebox info" style="margin:16px 0 26px"><b>Schools and Courses are different sections.</b>
    The <b>Schools</b> section is the official academic and professional learning structure of the programme — the complete Schools → Courses → Modules → Chapters → Lessons hierarchy from the master curriculum document. The <b>Courses</b> section is where learning happens: the academy's standalone courses with interactive lessons, quizzes, books, labs and progress tracking. The two are deliberately kept separate.</div>

    ${MCS_STAGES.map(st => {
      const list = MCS.schools.filter(s => s.stage === st.code);
      return `<section class="section">
      <div class="row spread"><div class="h2" style="margin:0">Stage ${st.code} — ${esc(st.title)}</div>
      <span class="meta">${plural(st.weeks, "week")} · ${st.hours} guided hours · Schools ${esc(st.schools)}</span></div>
      <div class="grid g3" style="margin-top:12px">
        ${list.map(s => `<div class="card click" data-nav="school/${s.code}" role="link" tabindex="0">
          <h4>${I("grad")} School ${esc(s.code)} — ${esc(s.title)}</h4>
          <p>${esc(mcs_firstSentence(s.description))}</p>
          <div class="meta"><span class="chip">${esc(s.stage)} · ${esc(s.tag)}</span><span class="chip">${s.hours} guided hours</span><span class="chip">${s.counts.courses} courses</span><span class="chip">${s.counts.modules} modules</span><span class="chip">${s.counts.chapters} chapters</span><span class="chip">${s.counts.lessons} lessons</span></div>
        </div>`).join("")}
      </div>
    </section>`;
    }).join("")}

    <div class="card tint" style="margin:10px 0 40px"><h4>${I("book")} About this curriculum</h4>
    <p style="max-width:75ch">${esc(MCS.meta.programme)} — ${esc(MCS.meta.document)}, version ${esc(MCS.meta.version)}. Chapter numbers run continuously across the modules of a course, and lesson numbers run continuously within each chapter; every code (School A → Course A1 → Module A1-M01 → Chapter A1-C01 → Lesson A1-C01-L01) is a stable identifier used by all educational materials, repositories, assessments and progress records. The full programme runs ${sc.hours.toLocaleString()} guided hours over ${sc.weeks} weeks — about 24 hours per week.</p></div>
    </div>`;
  },
  mount() {},
});

/* ---------------- SCHOOL LANDING PAGE ---------------- */
route("school/:code", {
  title: p => (MCS_school(p.code) ? "School " + p.code + " — " + MCS_school(p.code).title : "School"),
  render(p) {
    const s = MCS_school(p.code);
    if (!s) return `<div class="wrap"><div class="empty"><b>No such school.</b><br>The programme's schools are A–R.<br><br><button class="btn primary" data-nav="schools">Browse all schools</button></div></div>`;
    const stg = MCS_stage(s.stage);
    return `<div class="wrap">
    <div class="breadcrumb"><button data-nav="schools">Schools</button> › School ${esc(s.code)}</div>
    <div class="page-head"><h1>School ${esc(s.code)} — ${esc(s.title)}</h1>
    <p class="lede">${esc(s.description)}</p>
    <div style="margin-top:10px"><span class="chip">${esc(s.stage)} · ${esc(s.tag)}</span><span class="chip">${s.hours} guided hours</span><span class="chip">${s.counts.courses} courses</span><span class="chip">${s.counts.modules} modules</span><span class="chip">${s.counts.chapters} chapters</span><span class="chip">${s.counts.lessons} lessons</span>${stg ? `<span class="chip">Stage ${esc(stg.code)} — ${esc(stg.title)}</span>` : ""}</div></div>

    ${s.code === "A" ? `<div class="statebox ok" style="margin:14px 0 0"><b>This school is open on the platform — and complete.</b> Its two courses (A1 and A2) are the 2026 programme's entry point — A1 is complete on the platform (25 lessons) and A2 is complete too (20 of 20 lessons, all six chapters). <button class="btn small" style="margin-left:6px" data-nav="courses">Open the course library</button></div>` : ""}

    <div class="split-r" style="margin:22px 0 40px">
      <div>
        <div class="h3">Courses at this school</div>
        ${s.courses.map(c => {
          const taught = MCS_TAUGHT[c.code];
          return `<div class="card click${taught ? "" : " planned"}" style="margin-bottom:14px" data-nav="mcourse/${c.code}" role="link" tabindex="0">
          <div class="row spread"><h4 style="margin:0">${esc(c.code)} · ${esc(c.title)}</h4>${taught ? `<span class="chip teal">Taught on the platform</span>` : `<span class="chip">Syllabus published</span>`}</div>
          <p>${esc(mcs_firstSentence(c.description))}</p>
          <div class="meta"><span class="chip">${esc(c.tag)}</span><span class="chip">${c.hours} guided hours</span><span class="chip">${c.counts.modules} modules</span><span class="chip">${c.counts.chapters} chapters</span><span class="chip">${c.counts.lessons} lessons</span></div>
        </div>`; }).join("")}

        <div class="h3" style="margin-top:24px">Module map — ${s.counts.modules} modules across ${s.counts.courses} courses</div>
        ${s.courses.map(c => `<div class="acc" style="margin-bottom:10px">
          <button class="q" aria-expanded="false">${esc(c.code)} — ${esc(c.title)} <span class="chip" style="margin-left:6px">${c.modules.length} modules</span><span class="chip">${c.counts.chapters} chapters</span><span class="chip">${c.counts.lessons} lessons</span><span aria-hidden="true">＋</span></button>
          <div class="a" hidden>
            ${c.modules.map(m => `<div class="qrow"><span class="chip">${esc(m.code)}</span><div style="min-width:0"><b>${esc(m.title)}</b><br><span style="font-size:11.5px;color:var(--slate-500)">${plural(m.chapters.length, "chapter")} · ${plural(m.chapters.reduce((n, ch) => n + ch.lessons.length, 0), "lesson")}</span></div><button class="btn small" style="margin-left:auto" data-nav="mcourse/${c.code}">Open ${esc(c.code)}</button></div>`).join("")}
          </div>
        </div>`).join("")}
      </div>
      <div>
        <div class="card" style="margin-bottom:16px"><h4>${I("target")} Stage ${esc(s.stage)} — ${esc(stg ? stg.title : "")}</h4>
          <p style="font-size:13.5px">${plural(stg ? stg.weeks : 0, "week")} · ${stg ? stg.hours : ""} guided hours across the stage.<br>Schools ${esc(stg ? stg.schools : "")}.</p>
          <div class="row" style="flex-wrap:wrap">${MCS.schools.filter(x => x.stage === s.stage && x.code !== s.code).map(x => `<button class="chip" data-nav="school/${x.code}">School ${esc(x.code)}</button>`).join("")}</div>
        </div>
        <div class="card" style="margin-bottom:16px"><h4>${I("check")} How to use this page</h4>
          <p style="font-size:13.5px">This is the school's official syllabus. Open a course to see its modules, chapters and every lesson; open the module map to survey the school at a glance. Taught, interactive lessons live in the Courses section.</p>
          <div class="row" style="flex-wrap:wrap"><button class="btn small" data-nav="courses">Go to Courses</button><button class="btn small" data-nav="roadmap">Roadmap</button></div>
        </div>
        <div class="card"><h4>${I("grad")} Adjacent schools</h4>
          <p style="font-size:13.5px">The programme runs A → R in order.</p>
          <div class="row" style="flex-wrap:wrap">
            ${MCS.schools.filter(x => Math.abs(x.code.charCodeAt(0) - s.code.charCodeAt(0)) === 1).map(x => `<button class="chip" data-nav="school/${x.code}">School ${esc(x.code)} — ${esc(mcs_firstSentence(x.title))}</button>`).join("") || `<button class="chip" data-nav="schools">All schools</button>`}
          </div>
        </div>
      </div>
    </div></div>`;
  },
  mount() {},
});

/* ---------------- MASTER COURSE PAGE (modules → chapters → lessons) ---------------- */
route("mcourse/:code", {
  title: p => (MCS_course(p.code) ? p.code + " — " + MCS_course(p.code).title : "Course"),
  render(p) {
    const c = MCS_course(p.code);
    if (!c) return `<div class="wrap"><div class="empty"><b>No such course in the programme structure.</b><br><br><button class="btn primary" data-nav="schools">Browse the schools</button></div></div>`;
    const s = MCS_schoolOfCourse(p.code);
    const taught = MCS_TAUGHT[c.code];
    return `<div class="wrap">
    <div class="breadcrumb"><button data-nav="schools">Schools</button> › <button data-nav="school/${esc(s.code)}">School ${esc(s.code)}</button> › ${esc(c.code)}</div>
    <div class="page-head"><h1>${esc(c.code)} — ${esc(c.title)}</h1>
    <p class="lede">${esc(c.description)}</p>
    <div style="margin-top:10px"><span class="chip">School ${esc(s.code)} — ${esc(s.title)}</span><span class="chip">${esc(s.stage)} · ${esc(c.tag)}</span><span class="chip">${c.hours} guided hours</span><span class="chip">${c.counts.modules} modules</span><span class="chip">${c.counts.chapters} chapters</span><span class="chip">${c.counts.lessons} lessons</span></div></div>

    ${taught ? `<div class="statebox ok" style="margin:14px 0 0"><b>This course is taught on the platform.</b> The same structure below is being authored into interactive lessons with knowledge checks and progress tracking. <button class="btn small" style="margin-left:6px" data-nav="course/${taught}">Open the taught course</button></div>` : `<div class="statebox info" style="margin:14px 0 0"><b>Syllabus published; authoring pending.</b> This is the official, approved structure exactly as documented. The academy's Courses section is where interactive lessons are published in stage order.</div>`}

    <div class="section">
      <div class="h2">Modules, chapters and lessons</div>
      <p class="sub">Chapter numbers run continuously across this course's modules; lesson numbers run continuously within each chapter. Expand a module to see its chapters; expand a chapter to see every lesson.</p>
      ${c.modules.map((m, mi) => `<div class="acc" style="margin-bottom:10px">
        <button class="q" aria-expanded="false">${esc(m.code)} — ${esc(m.title)} <span class="chip" style="margin-left:6px">${plural(m.chapters.length, "chapter")}</span><span class="chip">${plural(m.chapters.reduce((n, ch) => n + ch.lessons.length, 0), "lesson")}</span><span aria-hidden="true">＋</span></button>
        <div class="a" hidden>
          ${m.chapters.map(ch => `<div class="acc" style="margin:8px 0">
            <button class="q" aria-expanded="false"><span class="chip">${esc(ch.code)}</span> ${esc(ch.title)} <span class="chip">${fmtH(ch.hours)}</span> <span class="chip">${plural(ch.lessons.length, "lesson")}</span><span aria-hidden="true">＋</span></button>
            <div class="a" hidden>
              ${ch.lessons.map(l => `<div class="qrow"><span class="chip">${esc(l.code)}</span><div style="min-width:0"><b>${esc(l.title)}</b></div><span class="meta" style="margin-left:auto;white-space:nowrap">${fmtH(l.hours)}</span></div>`).join("")}
            </div>
          </div>`).join("")}
        </div>
      </div>`).join("")}
    </div>
    <div class="row" style="margin:6px 0 40px;flex-wrap:wrap">
      <button class="btn" data-nav="school/${esc(s.code)}">${I("left", 16)} Back to School ${esc(s.code)}</button>
      <button class="btn subtle" data-nav="schools">All schools</button>
    </div></div>`;
  },
  mount() {},
});

/* ---------------- late-route registration fix ----------------
   The boot() in views part 22 runs renderRoute() before this file loads, so a
   deep link (#/schools, #/school/A, #/mcourse/A1) would first render as 404.
   Re-run the router once, now that these routes are registered. */
if (/^#\/(schools|school\/|mcourse\/)/i.test(location.hash)) renderRoute();
