/**
 * 발표 · 시연용 인터랙티브 모의 페이지 모음
 * - 공결 신청, 학과 커리큘럼(이수체계도), 학사 일정, 수강신청, 성적 조회, 증명서 발급, 기타 서비스
 * - 모든 페이지는 최대 2단 레이아웃과 일관된 빵부스러기(Breadcrumb) · 여백 체계를 유지
 */
(function (global) {
  const App = (global.HYinApp = global.HYinApp || {});
  App.views = App.views || {};

  function pageHeader(group, title, subtitle, manualTab) {
    const { escapeHtml } = App.utils;
    return `
      <div class="page-head-row">
        <div class="breadcrumb">
          <button type="button" class="crumb-link" data-nav-route="home">홈</button>
          <span>/</span>
          <span>${escapeHtml(group)}</span>
          <span>/</span>
          <strong>${escapeHtml(title)}</strong>
        </div>
        <div class="page-head-actions">
          ${
            manualTab
              ? `<button type="button" class="btn-outline-sm" data-open-manual="${escapeHtml(manualTab)}">이용 방법 보기</button>`
              : ""
          }
          <button type="button" class="btn-ghost-sm" data-nav-route="home">← 메인으로</button>
        </div>
      </div>
      <div class="page-title-block">
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(subtitle)}</p>
      </div>
    `;
  }

  // ── 1. 공결 신청 모의 화면 ───────────────────────────────────────────
  function renderExcusedAbsence(container, ctx) {
    const { escapeHtml } = App.utils;
    const stages = ["접수 완료", "행정팀 검토 중", "승인 완료"];
    let attachedFile = "";

    function paint() {
      const list = ctx.state.absences;

      container.innerHTML = `
        ${pageHeader(
          "학생 서비스",
          "공결 신청",
          "질병·병무·경조사·취업 등 공결 사유를 입력하고 증빙서류를 첨부해 출석 인정을 신청합니다.",
          "excused-absence"
        )}

        <div class="two-col-layout">
          <!-- 좌측: 공결 신청 폼 -->
          <div class="card">
            <div class="card-head">
              <h2>새 공결 신청서 작성</h2>
              <span class="pill-soft">시연용 모의 폼</span>
            </div>

            <form id="absence-form" class="clean-form">
              <label class="field">
                <span>공결 사유</span>
                <select name="reason" required>
                  <option value="질병 · 병원 진료">질병 · 병원 진료 (진료확인서/진단서)</option>
                  <option value="예비군 · 병무 소집">예비군 · 병무 소집 (훈련필증)</option>
                  <option value="취업 면접 · 인적성">취업 면접 · 인적성 (면접확인서)</option>
                  <option value="직계가족 경조사">직계가족 경조사 (가족관계증명)</option>
                  <option value="학교 공식 행사 참여">학교 공식 행사 참여 (참가확인서)</option>
                </select>
              </label>

              <label class="field">
                <span>결석 일자</span>
                <input type="date" name="date" value="2026-12-10" required />
              </label>

              <div class="field">
                <span>결석 과목 선택 (복수 선택 가능)</span>
                <div class="checkbox-group">
                  <label class="checkbox-row">
                    <input type="checkbox" name="courses" value="인간컴퓨터상호작용 (화/목 13:00)" checked />
                    <span>인간컴퓨터상호작용 (화/목 13:00)</span>
                  </label>
                  <label class="checkbox-row">
                    <input type="checkbox" name="courses" value="데이터베이스시스템 (월/수 10:30)" />
                    <span>데이터베이스시스템 (월/수 10:30)</span>
                  </label>
                  <label class="checkbox-row">
                    <input type="checkbox" name="courses" value="웹애플리케이션개발 (화/목 15:00)" />
                    <span>웹애플리케이션개발 (화/목 15:00)</span>
                  </label>
                </div>
              </div>

              <div class="field">
                <span>증빙서류 첨부 (PDF / JPG)</span>
                <div class="file-upload-bar">
                  <button type="button" class="btn-outline-sm" id="attach-sample-btn">
                    ${attachedFile ? "✓ 샘플 서류 첨부됨" : "+ 샘플 진료확인서 첨부"}
                  </button>
                  <span class="file-status ${attachedFile ? "attached" : ""}">
                    ${escapeHtml(attachedFile || "선택된 파일 없음")}
                  </span>
                </div>
              </div>

              <label class="field">
                <span>담당 교수님 전달 메모 (선택)</span>
                <input type="text" name="memo" placeholder="예: 진료 후 다음 수업 보강 자료를 확인했습니다." />
              </label>

              <button type="submit" class="btn-primary btn-full">공결 신청 제출하기</button>
            </form>
          </div>

          <!-- 우측: 내 신청 내역 및 처리 상태 -->
          <div class="card">
            <div class="card-head">
              <div>
                <h2>내 공결 신청 현황</h2>
                <p class="card-sub">제출 후 진행 단계를 한눈에 확인할 수 있습니다.</p>
              </div>
              <span class="count-text">${list.length}건</span>
            </div>

            <div class="status-list">
              ${list
                .map((item) => {
                  const isDone = item.statusIndex >= stages.length - 1;
                  return `
                    <div class="status-box">
                      <div class="status-box-top">
                        <span class="status-id">${escapeHtml(item.id)}</span>
                        <span class="status-badge ${isDone ? "done" : ""}">${escapeHtml(stages[item.statusIndex])}</span>
                      </div>
                      <strong>${escapeHtml(item.reason)} · ${escapeHtml(item.date)}</strong>
                      <p>${escapeHtml(item.courses.join(", "))}</p>
                      <small>첨부: ${escapeHtml(item.fileName)} · 접수 ${escapeHtml(item.submittedAt)}</small>

                      <ol class="step-progress" aria-label="처리 단계">
                        ${stages
                          .map((st, idx) => {
                            const cls = idx < item.statusIndex ? "done" : idx === item.statusIndex ? "current" : "";
                            return `<li class="${cls}">${escapeHtml(st)}</li>`;
                          })
                          .join("")}
                      </ol>

                      ${
                        !isDone
                          ? `<button type="button" class="btn-ghost-sm" data-advance-absence="${escapeHtml(item.id)}">다음 처리 단계 시뮬레이션 →</button>`
                          : `<span class="done-caption">✓ 출석부 반영 완료</span>`
                      }
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        </div>
      `;

      container.querySelector("#attach-sample-btn").addEventListener("click", () => {
        attachedFile = "20261210_진료확인서_김한양.pdf";
        paint();
        ctx.showToast("샘플 진료확인서 PDF가 첨부되었습니다.");
      });

      container.querySelector("#absence-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const courses = fd.getAll("courses");
        if (!courses.length) {
          ctx.showToast("결석 과목을 1개 이상 선택해 주세요.");
          return;
        }
        const now = new Date();
        const stamp = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(
          now.getDate()
        ).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(
          now.getMinutes()
        ).padStart(2, "0")}`;

        const newItem = {
          id: `ABS-${now.getFullYear()}-${Math.floor(200 + Math.random() * 799)}`,
          reason: fd.get("reason"),
          date: fd.get("date"),
          courses,
          fileName: attachedFile || "진료확인서_추후보완.pdf",
          statusIndex: 0,
          submittedAt: stamp
        };

        ctx.addAbsence(newItem);
        attachedFile = "";
        paint();
        ctx.showToast("공결 모의 신청이 접수되었습니다.");
      });

      container.querySelectorAll("[data-advance-absence]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ctx.advanceAbsence(btn.dataset.advanceAbsence);
          paint();
        });
      });
    }

    paint();
  }

  // ── 2. 학과 커리큘럼(이수체계도) 모의 화면 ──────────────────────────
  function renderCurriculum(container, ctx, params) {
    const { escapeHtml } = App.utils;
    const depts = App.data.DEPARTMENTS;
    const colleges = ["전체 단과대", ...Array.from(new Set(depts.map((d) => d.college)))];

    let collegeFilter = "전체 단과대";
    let deptId = (params && params.deptId) || "cse";
    let typeFilter = "전체";
    let selectedCode = (params && params.courseCode) || (deptId === "cse" ? "ITE3068" : null);

    if (!depts.some((d) => d.id === deptId)) deptId = depts[0].id;
    const initDept = depts.find((d) => d.id === deptId);
    if (!selectedCode && initDept && initDept.courses.length) {
      selectedCode = initDept.courses[0].code;
    }

    function paint() {
      const visibleDepts =
        collegeFilter === "전체 단과대" ? depts : depts.filter((d) => d.college === collegeFilter);
      if (!visibleDepts.some((d) => d.id === deptId)) {
        deptId = visibleDepts[0].id;
        selectedCode = visibleDepts[0].courses[0] ? visibleDepts[0].courses[0].code : null;
      }

      const dept = depts.find((d) => d.id === deptId);
      const selected = dept.courses.find((c) => c.code === selectedCode) || null;
      const prereqSet = new Set(selected ? selected.prereqs : []);
      const nextSet = new Set(
        selected ? dept.courses.filter((c) => c.prereqs.includes(selected.code)).map((c) => c.code) : []
      );

      container.innerHTML = `
        ${pageHeader(
          "학사 정보",
          "학과 커리큘럼 (교육과정)",
          "단과대와 학과를 선택하면 1~4학년 권장 이수체계도를 한눈에 볼 수 있습니다. 과목을 클릭해 선수·후수 연결을 확인하세요.",
          "curriculum"
        )}

        <div class="card curriculum-card">
          <!-- 상단 필터 컨트롤 (단과대 / 학과 선택) -->
          <div class="curr-toolbar">
            <div class="curr-selects">
              <label class="inline-field">
                <span>단과대학</span>
                <select id="curr-college-select">
                  ${colleges
                    .map((c) => `<option value="${escapeHtml(c)}" ${collegeFilter === c ? "selected" : ""}>${escapeHtml(c)}</option>`)
                    .join("")}
                </select>
              </label>

              <label class="inline-field">
                <span>학과 / 학부</span>
                <select id="curr-dept-select">
                  ${visibleDepts
                    .map(
                      (d) =>
                        `<option value="${escapeHtml(d.id)}" ${d.id === deptId ? "selected" : ""}>[${d.campus === "서울캠퍼스" ? "서울" : "ERICA"}] ${escapeHtml(d.name)}</option>`
                    )
                    .join("")}
                </select>
              </label>
            </div>

            <div class="chip-bar" role="group" aria-label="이수구분 필터">
              ${["전체", "기초필수", "전공핵심", "전공심화", "캡스톤"]
                .map(
                  (t) =>
                    `<button type="button" class="chip-btn ${typeFilter === t ? "active" : ""}" data-curr-type="${escapeHtml(t)}">${escapeHtml(t)}</button>`
                )
                .join("")}
            </div>
          </div>

          <!-- 학과 요약 바 -->
          <div class="dept-summary-bar">
            <div>
              <div class="dept-badges">
                <span class="campus-badge" data-campus="${dept.campus === "서울캠퍼스" ? "서울" : "ERICA"}">${escapeHtml(dept.campus)}</span>
                <span class="cat-badge">${escapeHtml(dept.college)}</span>
                <span class="dept-office">${escapeHtml(dept.office)}</span>
              </div>
              <h2>${escapeHtml(dept.name)} 이수체계도</h2>
              <p>${escapeHtml(dept.summary)}</p>
            </div>
            <div class="dept-metrics">
              <div class="metric-item">
                <span>졸업 기준</span>
                <strong>${dept.totalCredits}학점</strong>
              </div>
              <div class="metric-item">
                <span>전공 이수</span>
                <strong>${dept.majorCredits}학점</strong>
              </div>
            </div>
          </div>

          <!-- 범례 -->
          <div class="curr-legend-row">
            <span class="legend-dot"><i class="is-sel"></i>선택한 과목</span>
            <span class="legend-dot"><i class="is-pre"></i>선수과목 (미리 이수 권장)</span>
            <span class="legend-dot"><i class="is-nxt"></i>후수과목 (이어지는 심화)</span>
          </div>

          <!-- 1~4학년 2x2 깔끔한 2단 그리드 -->
          <div class="year-two-col">
            ${[1, 2, 3, 4]
              .map((year) => {
                const items = dept.courses.filter(
                  (c) => c.year === year && (typeFilter === "전체" || c.type === typeFilter)
                );
                return `
                  <div class="year-box">
                    <div class="year-box-head">
                      <strong>${year}학년</strong>
                      <span>${items.length}과목</span>
                    </div>
                    <div class="course-list">
                      ${
                        items.length
                          ? items
                              .map((c) => {
                                const isSel = selected && selected.code === c.code;
                                const isPre = prereqSet.has(c.code);
                                const isNxt = nextSet.has(c.code);
                                const isDim = selected && !isSel && !isPre && !isNxt;
                                return `
                                  <button
                                    type="button"
                                    class="course-card ${isSel ? "is-selected" : ""} ${isPre ? "is-prereq" : ""} ${isNxt ? "is-next" : ""} ${isDim ? "is-dim" : ""}"
                                    data-course-pick="${escapeHtml(c.code)}"
                                  >
                                    <div class="course-card-top">
                                      <span class="course-type">${escapeHtml(c.type)}</span>
                                      ${isSel ? `<span class="rel-pill sel">선택</span>` : isPre ? `<span class="rel-pill pre">선수</span>` : isNxt ? `<span class="rel-pill nxt">후수</span>` : ""}
                                    </div>
                                    <strong>${escapeHtml(c.name)}</strong>
                                    <small>${escapeHtml(c.code)} · ${escapeHtml(c.sem)} · ${c.credits}학점</small>
                                  </button>
                                `;
                              })
                              .join("")
                          : `<p class="empty-mini">해당 이수구분 과목이 없습니다.</p>`
                      }
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>

          <!-- 선택된 과목 상세 정보 -->
          ${
            selected
              ? `
                <div class="course-detail-box">
                  <div class="course-detail-top">
                    <div>
                      <span class="cat-badge">${escapeHtml(selected.type)} · ${selected.year}학년 ${escapeHtml(selected.sem)} · ${selected.credits}학점</span>
                      <h3>${escapeHtml(selected.name)} <small>${escapeHtml(selected.code)}</small></h3>
                    </div>
                    <button type="button" class="btn-outline-sm" data-nav-route="course-register">수강신청에서 확인 →</button>
                  </div>
                  <p>${escapeHtml(selected.desc)}</p>
                  <div class="course-rel-links">
                    <div>
                      <span>선수과목</span>
                      ${
                        prereqSet.size
                          ? dept.courses
                              .filter((c) => prereqSet.has(c.code))
                              .map((p) => `<button type="button" class="chip-btn" data-course-pick="${escapeHtml(p.code)}">${escapeHtml(p.name)}</button>`)
                              .join("")
                          : `<em>없음 (바로 수강 가능)</em>`
                      }
                    </div>
                    <div>
                      <span>후수과목</span>
                      ${
                        nextSet.size
                          ? dept.courses
                              .filter((c) => nextSet.has(c.code))
                              .map((n) => `<button type="button" class="chip-btn" data-course-pick="${escapeHtml(n.code)}">${escapeHtml(n.name)}</button>`)
                              .join("")
                          : `<em>마무리 · 심화 단계</em>`
                      }
                    </div>
                  </div>
                </div>
              `
              : ""
          }
        </div>
      `;

      container.querySelector("#curr-college-select").addEventListener("change", (e) => {
        collegeFilter = e.target.value;
        paint();
      });

      container.querySelector("#curr-dept-select").addEventListener("change", (e) => {
        deptId = e.target.value;
        const d = depts.find((x) => x.id === deptId);
        selectedCode = d && d.courses[0] ? d.courses[0].code : null;
        paint();
      });

      container.querySelectorAll("[data-curr-type]").forEach((btn) => {
        btn.addEventListener("click", () => {
          typeFilter = btn.dataset.currType;
          paint();
        });
      });

      container.querySelectorAll("[data-course-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const code = btn.dataset.coursePick;
          selectedCode = selectedCode === code ? null : code;
          paint();
        });
      });
    }

    paint();
  }

  // ── 3. 학사 일정 모의 화면 ───────────────────────────────────────────
  function renderCalendar(container) {
    const { escapeHtml } = App.utils;
    const all = App.data.ACADEMIC_CALENDAR;
    let monthFilter = "전체";

    function paint() {
      const list = monthFilter === "전체" ? all : all.filter((i) => i.month === monthFilter);
      const urgent = all.filter((i) => i.important).slice(0, 4);

      container.innerHTML = `
        ${pageHeader("학사 정보", "학사 일정", "2026학년도 2학기 ~ 2027학년도 1학기 주요 학사 일정을 월별로 확인합니다.")}

        <div class="two-col-layout cal-split">
          <div class="card">
            <div class="card-head">
              <h2>월별 학사 일정</h2>
              <div class="chip-bar" role="group" aria-label="월별 필터">
                ${["전체", "12월", "1월", "2월", "3월"]
                  .map(
                    (m) =>
                      `<button type="button" class="chip-btn ${monthFilter === m ? "active" : ""}" data-cal-month="${escapeHtml(m)}">${escapeHtml(m)}</button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="calendar-table">
              ${list
                .map(
                  (item) => `
                  <div class="cal-row">
                    <div class="cal-row-date">${escapeHtml(item.period)}</div>
                    <div class="cal-row-info">
                      <div class="cal-row-title">
                        <strong>${escapeHtml(item.title)}</strong>
                        <span class="pill-soft ${item.status === "진행 중" || item.status === "접수 중" || item.status.startsWith("D-") ? "accent" : ""}">${escapeHtml(item.status)}</span>
                      </div>
                      <p>${escapeHtml(item.note)}</p>
                    </div>
                    <button type="button" class="btn-ghost-sm" data-nav-route="${escapeHtml(item.route)}">관련 메뉴 →</button>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>

          <aside class="card">
            <div class="card-head">
              <h2>놓치면 안 되는 핵심 일정</h2>
            </div>
            <ul class="key-deadline-list">
              ${urgent
                .map(
                  (u) => `
                  <li>
                    <span class="cal-preview-date">${escapeHtml(u.period)}</span>
                    <strong>${escapeHtml(u.title)}</strong>
                    <p>${escapeHtml(u.note)}</p>
                  </li>
                `
                )
                .join("")}
            </ul>
          </aside>
        </div>
      `;

      container.querySelectorAll("[data-cal-month]").forEach((btn) => {
        btn.addEventListener("click", () => {
          monthFilter = btn.dataset.calMonth;
          paint();
        });
      });
    }

    paint();
  }

  // ── 4. 수강신청 모의 화면 ────────────────────────────────────────────
  function renderCourseRegister(container, ctx) {
    const { escapeHtml } = App.utils;
    let typeFilter = "전체";

    function paint() {
      const courses = ctx.state.openCourses;
      const filtered = typeFilter === "전체" ? courses : courses.filter((c) => c.type === typeFilter);
      const totalCredits = courses.filter((c) => c.enrolled).reduce((s, c) => s + c.credits, 0);

      container.innerHTML = `
        ${pageHeader(
          "학사 정보",
          "수강신청",
          "개설 강좌를 검색하고 신청/취소 버튼을 눌러 시간표 학점을 실시간으로 시뮬레이션합니다.",
          "course-register"
        )}

        <div class="card">
          <div class="card-head">
            <div class="chip-bar">
              ${["전체", "전공핵심", "전공심화", "교양"]
                .map(
                  (t) =>
                    `<button type="button" class="chip-btn ${typeFilter === t ? "active" : ""}" data-reg-type="${escapeHtml(t)}">${escapeHtml(t)}</button>`
                )
                .join("")}
            </div>
            <div class="credit-counter">
              현재 신청 학점 <strong>${totalCredits}</strong> / 20학점
            </div>
          </div>

          <div class="clean-table-wrap">
            <table class="clean-table">
              <thead>
                <tr>
                  <th>구분</th>
                  <th>과목명 (학수번호)</th>
                  <th>담당교수</th>
                  <th>수업시간 · 강의실</th>
                  <th>학점</th>
                  <th>인원</th>
                  <th>신청</th>
                </tr>
              </thead>
              <tbody>
                ${filtered
                  .map(
                    (c) => `
                    <tr>
                      <td><span class="cat-badge">${escapeHtml(c.type)}</span></td>
                      <td><strong>${escapeHtml(c.name)}</strong><br/><small class="muted">${escapeHtml(c.code)}</small></td>
                      <td>${escapeHtml(c.prof)}</td>
                      <td>${escapeHtml(c.time)}<br/><small class="muted">${escapeHtml(c.room)}</small></td>
                      <td>${c.credits}</td>
                      <td>${escapeHtml(c.seats)}</td>
                      <td>
                        <button
                          type="button"
                          class="${c.enrolled ? "btn-outline-sm" : "btn-primary-sm"}"
                          data-toggle-course="${escapeHtml(c.code)}"
                        >
                          ${c.enrolled ? "취소" : "신청"}
                        </button>
                      </td>
                    </tr>
                  `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-reg-type]").forEach((btn) => {
        btn.addEventListener("click", () => {
          typeFilter = btn.dataset.regType;
          paint();
        });
      });

      container.querySelectorAll("[data-toggle-course]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ctx.toggleCourseEnroll(btn.dataset.toggleCourse);
          paint();
        });
      });
    }

    paint();
  }

  // ── 5. 성적 조회 모의 화면 ───────────────────────────────────────────
  function renderGrades(container) {
    const { escapeHtml } = App.utils;
    const terms = Object.keys(App.data.GRADES_BY_TERM);
    let currentTerm = terms[0];

    function paint() {
      const data = App.data.GRADES_BY_TERM[currentTerm];
      container.innerHTML = `
        ${pageHeader("학사 정보", "성적 조회", "학기별 취득 학점, 과목 등급 및 누적 평점평균(GPA)을 확인합니다.")}

        <div class="card">
          <div class="card-head">
            <div class="chip-bar">
              ${terms
                .map(
                  (t) =>
                    `<button type="button" class="chip-btn ${currentTerm === t ? "active" : ""}" data-grade-term="${escapeHtml(t)}">${escapeHtml(t)}</button>`
                )
                .join("")}
            </div>
            <span class="status-badge done">✓ 강의평가 완료</span>
          </div>

          <div class="kpi-strip">
            <div class="kpi-box"><span>선택 학기 평점</span><strong>${escapeHtml(data.gpa)} / 4.50</strong></div>
            <div class="kpi-box"><span>취득 학점</span><strong>${data.credits}학점</strong></div>
            <div class="kpi-box"><span>전체 누적 평점</span><strong>${escapeHtml(data.cumulative)} / 4.50</strong></div>
          </div>

          <div class="clean-table-wrap">
            <table class="clean-table">
              <thead>
                <tr>
                  <th>학수번호</th>
                  <th>교과목명</th>
                  <th>이수구분</th>
                  <th>학점</th>
                  <th>등급</th>
                  <th>평점</th>
                </tr>
              </thead>
              <tbody>
                ${data.rows
                  .map(
                    (r) => `
                    <tr>
                      <td class="muted">${escapeHtml(r.code)}</td>
                      <td><strong>${escapeHtml(r.name)}</strong></td>
                      <td><span class="cat-badge">${escapeHtml(r.type)}</span></td>
                      <td>${r.credits}</td>
                      <td><strong class="grade-val">${escapeHtml(r.grade)}</strong></td>
                      <td>${escapeHtml(r.score)}</td>
                    </tr>
                  `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-grade-term]").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentTerm = btn.dataset.gradeTerm;
          paint();
        });
      });
    }

    paint();
  }

  // ── 6. 증명서 발급 모의 화면 ─────────────────────────────────────────
  function renderCertificates(container, ctx) {
    const { escapeHtml } = App.utils;
    const { free, paid } = App.data.CERTIFICATES;
    let lang = "국문";

    function paint() {
      container.innerHTML = `
        ${pageHeader(
          "학생 서비스",
          "증명서 발급",
          "수수료가 없는 포털 무료 확인서와 공식 인터넷 증명서를 한눈에 구분하여 즉시 발급합니다.",
          "certificates"
        )}

        <div class="cert-lang-bar">
          <span>발급 언어 선택</span>
          <div class="chip-bar">
            <button type="button" class="chip-btn ${lang === "국문" ? "active" : ""}" data-cert-lang="국문">국문</button>
            <button type="button" class="chip-btn ${lang === "영문" ? "active" : ""}" data-cert-lang="영문">영문</button>
          </div>
        </div>

        <div class="two-col-layout">
          <div class="card">
            <div class="card-head">
              <div>
                <h2>포털 무료 확인서</h2>
                <p class="card-sub">별도 결제 없이 즉시 PDF 저장 및 인쇄 가능</p>
              </div>
              <span class="status-badge done">무료</span>
            </div>
            <div class="simple-list">
              ${free
                .map(
                  (c) => `
                  <div class="simple-list-row">
                    <div>
                      <strong>${escapeHtml(c.name)} (${escapeHtml(lang)})</strong>
                      <p>${escapeHtml(c.desc)}</p>
                    </div>
                    <button type="button" class="btn-outline-sm" data-issue-cert="${escapeHtml(c.name)} (${escapeHtml(lang)})">PDF 발급</button>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>

          <div class="card">
            <div class="card-head">
              <div>
                <h2>인터넷 공식 증명서</h2>
                <p class="card-sub">원본대조번호 · 전자직인 포함 공식 서류</p>
              </div>
              <span class="pill-soft">유료 · 1,000원</span>
            </div>
            <div class="simple-list">
              ${paid
                .map(
                  (c) => `
                  <div class="simple-list-row">
                    <div>
                      <strong>${escapeHtml(c.name)} (${escapeHtml(lang)})</strong>
                      <p>${escapeHtml(c.desc)}</p>
                    </div>
                    <button type="button" class="btn-primary-sm" data-issue-cert="${escapeHtml(c.name)} (${escapeHtml(lang)})">PDF 발급</button>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-cert-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
          lang = btn.dataset.certLang;
          paint();
        });
      });

      container.querySelectorAll("[data-issue-cert]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ctx.showToast(`'${btn.dataset.issueCert}' 모의 전자증명서(PDF)가 발급되었습니다.`);
        });
      });
    }

    paint();
  }

  // ── 7. 기타 2뎁스 메뉴용 간결한 모의 화면 (장학/시설/셔틀·식단/비교과) ─
  function renderSimpleService(container, ctx, route) {
    const { escapeHtml } = App.utils;
    const map = {
      scholarship: {
        group: "학생 서비스",
        title: "장학 / 등록",
        subtitle: "국가·교내장학금 신청 현황과 등록금 고지서·납부 확인을 한 곳에서 처리합니다.",
        leftTitle: "장학금 신청 및 계좌 관리",
        leftItems: [
          { title: "2027-1학기 국가장학금 1차 신청", desc: "한국장학재단 신청 및 가구원 동의 마감: 2026.12.26", cta: "신청 절차 확인" },
          { title: "교내 사랑의실천 · 실용인재 장학금", desc: "한양인 본인 명의 계좌 등록 상태: 신한은행 (완료)", cta: "모의 신청" },
          { title: "장학금 수혜 내역 조회", desc: "직전 학기 수혜 내역 및 무료 수혜확인서 발급", cta: "확인서 발급" }
        ],
        rightTitle: "등록금 고지서 · 납부",
        rightItems: [
          { title: "2026-2학기 등록금 납부 확인증", desc: "정상 완납 완료 · 연말정산 교육비 납입증명서 무료 출력", cta: "확인증 출력" },
          { title: "등록금 분할납부 신청", desc: "정규학기 등록금 최대 4회 분할 납부 일정 안내", cta: "일정 확인" }
        ]
      },
      facility: {
        group: "학생 서비스",
        title: "시설 예약",
        subtitle: "도서관 열람실, 그룹스터디룸, 교내 세미나실 대관을 간편하게 예약합니다.",
        leftTitle: "도서관 열람실 · 스터디룸",
        leftItems: [
          { title: "백남학술정보관 제1열람실", desc: "현재 잔여 좌석 42 / 240석 · 시험기간 24시간 개방", cta: "좌석 배정" },
          { title: "백남학술정보관 그룹스터디룸 (4~6인)", desc: "오늘 16:00 ~ 18:00 예약 가능", cta: "예약하기" },
          { title: "ERICA 학술정보관 창의열람실", desc: "현재 잔여 좌석 68 / 180석", cta: "좌석 배정" }
        ],
        rightTitle: "교내 강의실 · 행사 공간 대관",
        rightItems: [
          { title: "IT/BT관 세미나실 502호", desc: "팀 프로젝트 발표 연습 · 빔프로젝터 구비", cta: "대관 신청" },
          { title: "학생회관 소회의실", desc: "동아리 회의 및 소모임 공간 (최대 12인)", cta: "대관 신청" }
        ]
      },
      "campus-info": {
        group: "공지 및 캠퍼스",
        title: "셔틀 / 식단 안내",
        subtitle: "오늘의 학생식당 메뉴와 캠퍼스 순환 셔틀버스 운행 정보를 확인합니다.",
        leftTitle: "오늘의 학생식당 (학식)",
        leftItems: [
          { title: "학생회관 사랑방 (중식 · 5,500원)", desc: "제육덮밥, 미역국, 계란말이, 배추김치", cta: "식단 저장" },
          { title: "신소재공학관 교직원식당 (중식 · 6,500원)", desc: "치즈돈까스, 크림스프, 양배추샐러드, 피클", cta: "식단 저장" },
          { title: "ERICA 학생복지관 (중식 · 5,500원)", desc: "소고기무국, 고등어구이, 두부조림, 깍두기", cta: "식단 저장" }
        ],
        rightTitle: "실시간 셔틀버스 운행",
        rightItems: [
          { title: "서울캠퍼스 애지문 ↔ 행당역 순환", desc: "평일 08:20 ~ 19:00 · 배차 간격 10분", cta: "시간표 보기" },
          { title: "ERICA 셔틀콕 ↔ 한대앞역 직행", desc: "기말고사 야간 증편 운행 중 · 다음 버스 4분 후", cta: "시간표 보기" }
        ]
      },
      extracurricular: {
        group: "공지 및 캠퍼스",
        title: "비교과 프로그램 (HY-LU)",
        subtitle: "취업 역량 강화 특강, 해커톤, 1:1 멘토링 등 모집 중인 비교과 프로그램을 신청합니다.",
        leftTitle: "모집 중인 인기 프로그램",
        leftItems: [
          { title: "동계 UX/UI 프로토타이핑 부트캠프", desc: "HY-LU 마일리지 30점 · 마감 2026.12.20", cta: "신청하기" },
          { title: "동문 현직자 1:1 자기소개서·면접 컨설팅", desc: "IT·반도체·금융 직무별 40분 멘토링", cta: "예약하기" },
          { title: "AI 서비스 기획 해커톤", desc: "3~4인 팀 신청 · 총장상 및 마일리지 지급", cta: "신청하기" }
        ],
        rightTitle: "내 비교과 마일리지 요약",
        rightItems: [
          { title: "누적 마일리지: 85점", desc: "이수 완료 4건 · 장학 추천 기준(100점)까지 15점 남음", cta: "이수증 출력" },
          { title: "현장실습 (HY-WEP) 연계 안내", desc: "동계방학 4주·8주 학점 인정 인턴십 모집 중", cta: "공고 보기" }
        ]
      }
    };

    const cfg = map[route];
    if (!cfg) return;

    container.innerHTML = `
      ${pageHeader(cfg.group, cfg.title, cfg.subtitle)}
      <div class="two-col-layout">
        <div class="card">
          <div class="card-head"><h2>${escapeHtml(cfg.leftTitle)}</h2></div>
          <div class="simple-list">
            ${cfg.leftItems
              .map(
                (i) => `
                <div class="simple-list-row">
                  <div>
                    <strong>${escapeHtml(i.title)}</strong>
                    <p>${escapeHtml(i.desc)}</p>
                  </div>
                  <button type="button" class="btn-outline-sm" data-demo-toast="${escapeHtml(i.title)}">${escapeHtml(i.cta)}</button>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
        <div class="card">
          <div class="card-head"><h2>${escapeHtml(cfg.rightTitle)}</h2></div>
          <div class="simple-list">
            ${cfg.rightItems
              .map(
                (i) => `
                <div class="simple-list-row">
                  <div>
                    <strong>${escapeHtml(i.title)}</strong>
                    <p>${escapeHtml(i.desc)}</p>
                  </div>
                  <button type="button" class="btn-outline-sm" data-demo-toast="${escapeHtml(i.title)}">${escapeHtml(i.cta)}</button>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-demo-toast]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ctx.showToast(`'${btn.dataset.demoToast}' 시연 요청이 처리되었습니다.`);
      });
    });
  }

  App.views.renderExcusedAbsence = renderExcusedAbsence;
  App.views.renderCurriculum = renderCurriculum;
  App.views.renderCalendar = renderCalendar;
  App.views.renderCourseRegister = renderCourseRegister;
  App.views.renderGrades = renderGrades;
  App.views.renderCertificates = renderCertificates;
  App.views.renderSimpleService = renderSimpleService;
})(window);
