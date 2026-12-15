(() => {
  const STORAGE_PREFIX = "ai-testing-evaluation-lab:notes:";
  const getWeek = () => {
    const match = window.location.pathname.match(/week-(\\d{2})/);
    return match ? `week-${match[1]}` : null;
  };
  const isChinese = () => window.location.pathname.startsWith("/zh/");
  const makePanel = (week) => {
    const panel = document.createElement("section");
    panel.className = "course-notes";
    panel.dataset.courseNotes = week;
    panel.innerHTML = `
      <h2>${isChinese() ? "我的学习笔记" : "My Notes"}</h2>
      <p>${isChinese() ? "记录本周概念、代码片段、问题和复习要点。笔记保存在当前浏览器中。" : "Record concepts, code snippets, questions, and review points. Notes are saved in this browser."}</p>
      <textarea class="course-notes-input" rows="10" aria-label="Course notes" placeholder="${isChinese() ? "在这里记录本周笔记……" : "Write your notes for this week..."}"></textarea>
      <div class="course-notes-actions">
        <button type="button" class="course-notes-save">${isChinese() ? "保存笔记" : "Save notes"}</button>
        <button type="button" class="course-notes-export">${isChinese() ? "导出 Markdown" : "Export Markdown"}</button>
        <button type="button" class="course-notes-clear">${isChinese() ? "清空笔记" : "Clear notes"}</button>
        <span class="course-notes-status" aria-live="polite"></span>
      </div>`;
    return panel;
  };
  const init = () => {
    const week = getWeek();
    if (!week) return;
    const article = document.querySelector("article .md-content__inner") || document.querySelector("article") || document.querySelector(".md-content__inner");
    if (!article) return;
    let panel = article.querySelector(".course-notes");
    if (!panel) {
      panel = makePanel(week);
      article.appendChild(panel);
    }
    if (panel.dataset.notesReady === "true") return;
    panel.dataset.notesReady = "true";
    const input = panel.querySelector(".course-notes-input");
    const status = panel.querySelector(".course-notes-status");
    const key = STORAGE_PREFIX + week;
    const labels = isChinese()
      ? {saved:"已保存到此浏览器", error:"浏览器存储不可用，请复制并备份笔记。", cleared:"笔记已清空", empty:"暂无笔记可导出", confirm:"确定清空本周笔记吗？"}
      : {saved:"Saved in this browser", error:"Browser storage is unavailable. Copy and back up your notes.", cleared:"Notes cleared", empty:"There are no notes to export", confirm:"Clear this week's notes?"};
    try { input.value = localStorage.getItem(key) || ""; } catch (error) { status.textContent = labels.error; }
    const save = () => {
      try {
        localStorage.setItem(key, input.value);
        status.textContent = labels.saved;
      } catch (error) {
        status.textContent = labels.error;
      }
    };
    input.addEventListener("input", save);
    panel.querySelector(".course-notes-save").addEventListener("click", save);
    panel.querySelector(".course-notes-clear").addEventListener("click", () => {
      if (!window.confirm(labels.confirm)) return;
      input.value = "";
      try { localStorage.removeItem(key); status.textContent = labels.cleared; }
      catch (error) { status.textContent = labels.error; }
    });
    panel.querySelector(".course-notes-export").addEventListener("click", () => {
      const content = input.value.trim();
      if (!content) { status.textContent = labels.empty; return; }
      const heading = `# ${week} notes\\n\\n`;
      const blob = new Blob([heading + content + "\\n"], {type:"text/markdown;charset=utf-8"});
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${week}-notes.md`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(init);
  }
})();