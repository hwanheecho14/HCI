/**
 * 인터랙티브 '학과 커리큘럼(이수체계도)' 탐색 컴포넌트
 * - 단과대 / 학과 선택, 이수구분 필터, 1~4학년 칼럼 보드
 * - 과목 클릭 시 선수과목(amber) / 후수과목(green) 즉시 하이라이트 및 관심 과목 담기
 */
(function (global) {
  const HYPortal = (global.HYPortal = global.HYPortal || {});
  HYPortal.components = HYPortal.components || {};

  const SAVED_KEY = "hyin_hci_saved_courses_v1";

  function initCurriculumView(callbacks) {
    const { escapeHtml, loadStorage, saveStorage } = HYPortal.utils;
    const departments = HYPortal.data.CURRICULUM_DEPARTMENTS;

    const collegeSelect = document.getElementById("college-select");
    const deptSelect = document.getElementById("dept-select");
    const quickDeptChips = document.getElementById("dept-quick-chips");
    const typeFilters = document.getElementById("course-type-filters");
    const metaBox = document.getElementById("curriculum-meta");
    const gridBox = document.getElementById("curriculum-grid");
    const detailBox = document.getElementById("course-detail-panel");
    const savedBar = document.getElementById("saved-courses-bar");

    if (!collegeSelect || !deptSelect || !gridBox) return null;

    const colleges = ["전체 단과대", ...Array.from(new Set(departments.map((d) => d.college)))];

    const localState = {
      college: "전체 단과대",
      deptId: "cse",
      courseType: "all",
      selectedCode: "ITE3068",
      saved: loadStorage(SAVED_KEY, ["ITE3068"])
    };

    function getCurrentDept() {
      return departments.find((d) => d.id === localState.deptId) || departments[0];
    }

    function populateColleges() {
      collegeSelect.innerHTML = colleges
        .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
        .join("");
      collegeSelect.value = localState.college;
    }

    function populateDepts() {
      const list =
        localState.college === "전체 단과대"
          ? departments
          : departments.filter((d) => d.college === localState.college);

      deptSelect.innerHTML = list
        .map(
          (d) =>
            `<option value="${escapeHtml(d.id)}">[${escapeHtml(d.campus)}] ${escapeHtml(d.name)}</option>`
        )
        .join("");

      if (!list.some((d) => d.id === localState.deptId) && list.length > 0) {
        localState.deptId = list[0].id;
        localState.selectedCode = list[0].courses[0] ? list[0].courses[0].code : null;
      }
      deptSelect.value = localState.deptId;
    }

    function renderQuickChips() {
      quickDeptChips.innerHTML = departments
        .map((d) => {
          const active = d.id === localState.deptId;
          return `
            <button
              type="button"
              class="dept-chip ${active ? "active" : ""}"
              data-dept-pick="${escapeHtml(d.id)}"
              aria-pressed="${active}"
            >
              <span class="campus-dot" data-campus="${escapeHtml(d.campus)}">${escapeHtml(d.campus)}</span>
              ${escapeHtml(d.name)}
            </button>
          `;
        })
        .join("");
    }

    function renderMeta(dept) {
      metaBox.innerHTML = `
        <div class="curr-meta-main">
          <div class="curr-meta-badges">
            <span class="static-tag campus" data-campus="${escapeHtml(dept.campus)}">${escapeHtml(dept.campus)} 캠퍼스</span>
            <span class="static-tag">${escapeHtml(dept.college)}</span>
            <span class="static-tag">${escapeHtml(dept.office)}</span>
          </div>
          <h3>${escapeHtml(dept.name)} 권장 이수체계도</h3>
          <p>${escapeHtml(dept.summary)}</p>
          <div class="curr-tracks">
            <span class="curr-tracks-label">세부 트랙</span>
            ${dept.tracks.map((t) => `<span class="track-pill">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
        <div class="curr-stats">
          <div class="curr-stat">
            <span>졸업 기준</span>
            <strong>${dept.totalCredits}학점</strong>
          </div>
          <div class="curr-stat">
            <span>전공 이수</span>
            <strong>${dept.majorCredits}학점</strong>
          </div>
          <div class="curr-stat">
            <span>교과 수록</span>
            <strong>${dept.courses.length}과목</strong>
          </div>
        </div>
      `;
    }

    function renderGrid(dept) {
      const selectedCourse = dept.courses.find((c) => c.code === localState.selectedCode) || null;
      const prereqSet = new Set(selectedCourse ? selectedCourse.prereqs : []);
      const nextSet = new Set(
        selectedCourse
          ? dept.courses.filter((c) => c.prereqs.includes(selectedCourse.code)).map((c) => c.code)
          : []
      );

      const years = [1, 2, 3, 4];
      gridBox.innerHTML = years
        .map((year) => {
          const items = dept.courses.filter(
            (c) =>
              c.year === year &&
              (localState.courseType === "all" || c.type === localState.courseType)
          );

          const cardsHtml =
            items.length === 0
              ? `<p class="year-empty">해당 구분 과목 없음</p>`
              : items
                  .map((c) => {
                    const isSelected = selectedCourse && selectedCourse.code === c.code;
                    const isPrereq = prereqSet.has(c.code);
                    const isNext = nextSet.has(c.code);
                    const isDimmed = selectedCourse && !isSelected && !isPrereq && !isNext;
                    const isSaved = localState.saved.includes(c.code);

                    let relationTag = "";
                    if (isSelected) relationTag = `<span class="rel-badge selected">선택됨</span>`;
                    else if (isPrereq) relationTag = `<span class="rel-badge prereq">선수과목</span>`;
                    else if (isNext) relationTag = `<span class="rel-badge next">후수과목</span>`;

                    return `
                      <button
                        type="button"
                        class="course-node ${isSelected ? "is-selected" : ""} ${isPrereq ? "is-prereq" : ""} ${isNext ? "is-next" : ""} ${isDimmed ? "is-dimmed" : ""}"
                        data-course-code="${escapeHtml(c.code)}"
                        aria-pressed="${Boolean(isSelected)}"
                      >
                        <div class="course-node-top">
                          <span class="course-type-badge" data-ctype="${escapeHtml(c.type)}">${escapeHtml(c.type)}</span>
                          ${relationTag}
                        </div>
                        <strong class="course-node-name">${escapeHtml(c.name)}</strong>
                        <span class="course-node-meta">
                          ${escapeHtml(c.code)} · ${escapeHtml(c.semester)} · ${c.credits}학점
                          ${isSaved ? " · ★담음" : ""}
                        </span>
                      </button>
                    `;
                  })
                  .join("");

          return `
            <div class="year-column">
              <div class="year-column-head">
                <strong>${year}학년</strong>
                <span>${items.length}과목</span>
              </div>
              <div class="year-column-list">${cardsHtml}</div>
            </div>
          `;
        })
        .join("");

      renderDetail(dept, selectedCourse, prereqSet, nextSet);
    }

    function renderDetail(dept, course, prereqSet, nextSet) {
      if (!course) {
        detailBox.innerHTML = `<p class="course-detail-empty">위 이수체계도에서 과목을 클릭하면 선수·후수과목 연결과 상세 설명이 나타납니다.</p>`;
        return;
      }

      const prereqCourses = dept.courses.filter((c) => prereqSet.has(c.code));
      const nextCourses = dept.courses.filter((c) => nextSet.has(c.code));
      const isSaved = localState.saved.includes(course.code);

      detailBox.innerHTML = `
        <div class="course-detail-body">
          <div class="course-detail-head">
            <div class="badge-group">
              <span class="course-type-badge" data-ctype="${escapeHtml(course.type)}">${escapeHtml(course.type)}</span>
              <span class="static-tag">${course.year}학년 ${escapeHtml(course.semester)} · ${course.credits}학점</span>
              <span class="static-tag">${escapeHtml(course.track)}</span>
            </div>
            <button type="button" class="btn-outline-sm ${isSaved ? "is-saved" : ""}" data-toggle-save-course="${escapeHtml(course.code)}">
              ${isSaved ? "★ 관심 과목에 담김" : "☆ 관심 과목 담기"}
            </button>
          </div>
          <h4>${escapeHtml(course.name)} <small>${escapeHtml(course.code)}</small></h4>
          <p>${escapeHtml(course.desc)}</p>
          <div class="course-relations">
            <div class="rel-group">
              <span class="rel-label prereq">권장 선수과목</span>
              ${
                prereqCourses.length
                  ? prereqCourses
                      .map(
                        (p) =>
                          `<button type="button" class="rel-jump-btn" data-course-code="${escapeHtml(p.code)}">${escapeHtml(p.name)} (${p.year}학년)</button>`
                      )
                      .join("")
                  : `<span class="rel-none">없음 (바로 수강 가능)</span>`
              }
            </div>
            <div class="rel-group">
              <span class="rel-label next">이어지는 후수과목</span>
              ${
                nextCourses.length
                  ? nextCourses
                      .map(
                        (n) =>
                          `<button type="button" class="rel-jump-btn" data-course-code="${escapeHtml(n.code)}">${escapeHtml(n.name)} (${n.year}학년)</button>`
                      )
                      .join("")
                  : `<span class="rel-none">심화/마무리 과목</span>`
              }
            </div>
          </div>
        </div>
      `;
    }

    function renderSavedBar() {
      const courseLookup = new Map();
      departments.forEach((d) =>
        d.courses.forEach((c) => courseLookup.set(c.code, { dept: d, course: c }))
      );

      const savedItems = localState.saved
        .map((code) => courseLookup.get(code))
        .filter(Boolean);

      if (!savedItems.length) {
        savedBar.innerHTML = `<span class="saved-label">내 수강 후보 과목</span><span class="saved-empty">과목 상세에서 ☆ 버튼을 누르면 다음 학기 후보로 모아둘 수 있어요.</span>`;
        return;
      }

      const totalCredits = savedItems.reduce((sum, item) => sum + item.course.credits, 0);
      savedBar.innerHTML = `
        <span class="saved-label">내 수강 후보 (${savedItems.length}과목 · ${totalCredits}학점)</span>
        <div class="saved-chips">
          ${savedItems
            .map(
              (item) => `
              <button type="button" class="saved-course-chip" data-jump-saved="${escapeHtml(item.dept.id)}:${escapeHtml(item.course.code)}">
                ★ ${escapeHtml(item.course.name)}
              </button>
            `
            )
            .join("")}
        </div>
      `;
    }

    function render() {
      const dept = getCurrentDept();
      renderQuickChips();
      renderMeta(dept);
      renderGrid(dept);
      renderSavedBar();
    }

    function selectDepartment(deptId, courseCode) {
      const target = departments.find((d) => d.id === deptId);
      if (!target) return;
      localState.college = "전체 단과대";
      localState.deptId = target.id;
      localState.courseType = "all";
      localState.selectedCode =
        courseCode && target.courses.some((c) => c.code === courseCode)
          ? courseCode
          : target.courses[0]
          ? target.courses[0].code
          : null;

      populateColleges();
      populateDepts();
      typeFilters.querySelectorAll(".filter-pill").forEach((b) => {
        b.classList.toggle("active", b.dataset.ctype === "all");
      });
      render();
    }

    collegeSelect.addEventListener("change", () => {
      localState.college = collegeSelect.value;
      populateDepts();
      render();
    });

    deptSelect.addEventListener("change", () => {
      localState.deptId = deptSelect.value;
      const dept = getCurrentDept();
      localState.selectedCode = dept.courses[0] ? dept.courses[0].code : null;
      render();
    });

    quickDeptChips.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-dept-pick]");
      if (!btn) return;
      selectDepartment(btn.dataset.deptPick);
    });

    typeFilters.addEventListener("click", (e) => {
      const pill = e.target.closest(".filter-pill");
      if (!pill) return;
      localState.courseType = pill.dataset.ctype;
      typeFilters.querySelectorAll(".filter-pill").forEach((b) => {
        b.classList.toggle("active", b === pill);
      });
      renderGrid(getCurrentDept());
    });

    function handleCourseClick(e) {
      const saveBtn = e.target.closest("[data-toggle-save-course]");
      if (saveBtn) {
        const code = saveBtn.dataset.toggleSaveCourse;
        const exists = localState.saved.includes(code);
        localState.saved = exists
          ? localState.saved.filter((c) => c !== code)
          : [...localState.saved, code];
        saveStorage(SAVED_KEY, localState.saved);
        renderGrid(getCurrentDept());
        renderSavedBar();
        if (callbacks && callbacks.onToast) {
          callbacks.onToast(exists ? "관심 과목에서 제외했습니다." : "내 수강 후보 과목에 담았습니다.");
        }
        return;
      }

      const node = e.target.closest("[data-course-code]");
      if (!node) return;
      const code = node.dataset.courseCode;
      localState.selectedCode = localState.selectedCode === code ? null : code;
      renderGrid(getCurrentDept());
    }

    gridBox.addEventListener("click", handleCourseClick);
    detailBox.addEventListener("click", handleCourseClick);

    savedBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-saved]");
      if (!btn) return;
      const [deptId, code] = btn.dataset.jumpSaved.split(":");
      selectDepartment(deptId, code);
    });

    populateColleges();
    populateDepts();
    render();

    return { selectDepartment };
  }

  HYPortal.components.curriculumView = { initCurriculumView };
})(window);
