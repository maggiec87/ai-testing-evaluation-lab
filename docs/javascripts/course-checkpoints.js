(() => {
  const PREFIX = "ai-testing-lab-week-";
  const STAGES = {
    1: { weeks: [1, 2, 3, 4, 5], en: "Python Fundamentals", zh: "Python 基础" },
    2: { weeks: [6, 7, 8], en: "Software Testing Foundations", zh: "软件测试基础" },
    3: { weeks: [9, 10, 11, 12], en: "Test Automation", zh: "自动化测试" },
    4: { weeks: [13, 14, 15, 16], en: "LLM Evaluation", zh: "LLM 评估" },
    5: { weeks: [17, 18, 19, 20, 21], en: "RAG and Agent Evaluation", zh: "RAG 与 Agent 评估" },
    6: { weeks: [22, 23, 24], en: "Portfolio and Career Preparation", zh: "作品集与求职准备" }
  };
  const BANK = {
    2: [
      ["What is the main purpose of risk-based testing?", "风险驱动测试的主要目的是什么？", "Prioritize by likelihood and impact", "按发生可能性和影响排序", "Give every test equal priority", "所有测试优先级相同", "Test only changed screens", "只测试修改过的页面"],
      ["What does severity describe?", "严重程度（Severity）描述什么？", "The impact of a defect", "缺陷造成的影响", "How urgently it must be fixed", "修复的紧急程度", "The number of test cases", "测试用例数量"],
      ["Which technique groups inputs with similar expected behavior?", "哪种方法将预期行为相似的输入分组？", "Equivalence partitioning", "等价类划分", "Load testing", "负载测试", "Exploratory testing", "探索性测试"],
      ["What makes a bug report reproducible?", "什么样的缺陷报告便于复现？", "Environment, steps, expected and actual results", "环境、步骤、预期结果和实际结果", "A short title only", "只有简短标题", "A priority label only", "只有优先级标签"],
      ["Which activity is dynamic testing?", "哪项属于动态测试？", "Executing software and observing behavior", "运行软件并观察行为", "Reviewing a design without execution", "不运行程序而审查设计", "Reading requirements only", "只阅读需求"]
    ],
    3: [
      ["What does a pytest fixture provide?", "pytest fixture 提供什么？", "Reusable setup or test data", "可复用的测试准备或数据", "A production API key", "生产环境 API 密钥", "A deployment server", "部署服务器"],
      ["Why parametrize a test?", "为什么对测试进行参数化？", "Run the same logic with multiple input cases", "用多组输入运行相同测试逻辑", "Avoid assertions", "避免断言", "Skip boundary cases", "跳过边界用例"],
      ["Why mock an HTTP service in a unit test?", "为什么在单元测试中模拟 HTTP 服务？", "Keep the test deterministic and independent of the network", "让测试稳定且不依赖网络", "Prove the live service is always online", "证明线上服务永远在线", "Replace all integration tests", "替代所有集成测试"],
      ["Which UI locator is usually more resilient?", "哪种 UI 定位方式通常更稳健？", "Accessible role and name", "可访问角色和名称", "Generated CSS class", "自动生成的 CSS 类", "Absolute XPath tied to layout", "依赖页面布局的绝对 XPath"],
      ["What should CI do after a code change?", "代码变更后 CI 应做什么？", "Run automated checks and report results", "运行自动化检查并报告结果", "Commit secrets to the repository", "把密钥提交到仓库", "Skip tests to save time", "为节省时间跳过测试"]
    ],
    4: [
      ["Why version prompts and evaluation datasets?", "为什么要给 Prompt 和评估数据集做版本管理？", "Make runs traceable and reproducible", "让评估可追踪、可复现", "Increase model intelligence automatically", "自动提高模型智能", "Remove all hallucinations", "消除所有幻觉"],
      ["What does faithfulness measure?", "Faithfulness（忠实度）衡量什么？", "Whether claims are supported by supplied evidence", "陈述是否得到给定证据支持", "Whether the answer is long", "答案是否足够长", "Whether the model responds quickly", "模型响应是否够快"],
      ["Why use a scoring rubric?", "为什么使用评分规则（Rubric）？", "Apply consistent criteria across cases", "在不同案例中使用一致标准", "Guarantee every answer is correct", "保证每个答案正确", "Replace representative test data", "替代有代表性的测试数据"],
      ["What is prompt injection?", "什么是提示词注入？", "Untrusted content trying to override instructions", "不可信内容试图覆盖原有指令", "A method to count tokens", "一种 Token 计数方法", "A model latency metric", "模型延迟指标"],
      ["Why measure p95 latency and cost?", "为什么测量 p95 延迟和成本？", "Understand performance and operating trade-offs", "了解性能和运营成本之间的权衡", "Replace answer-quality evaluation", "替代答案质量评估", "Determine the model's training data", "确定模型的训练数据"]
    ],
    5: [
      ["What does Recall@k measure?", "Recall@k 衡量什么？", "The fraction of relevant items found in the top k", "前 k 个结果中找到的相关项占全部相关项的比例", "The fraction of top-k results that are relevant", "前 k 个结果中相关项的比例", "The average answer length", "答案平均长度"],
      ["What does MRR reward?", "MRR 奖励什么？", "Relevant results appearing near the top", "相关结果出现在排序前列", "More retrieved documents regardless of relevance", "不考虑相关性的更多检索文档", "Longer generated answers", "更长的生成答案"],
      ["What should a RAG system do when evidence is insufficient?", "RAG 系统证据不足时应该怎么做？", "Express uncertainty or abstain", "表达不确定性或拒绝回答", "Invent a plausible citation", "编造看似合理的引用", "Always answer confidently", "始终自信地回答"],
      ["Why validate tool arguments in an agent?", "为什么要校验 Agent 的工具参数？", "Reject malformed or unauthorized calls", "拒绝格式错误或未授权的调用", "Increase the number of tool calls", "增加工具调用次数", "Make every tool call successful", "保证每次调用都成功"],
      ["Why inspect agent traces?", "为什么检查 Agent 执行轨迹？", "Diagnose intermediate decisions and tool use", "诊断中间决策和工具使用", "Hide failures from the report", "隐藏报告中的失败", "Replace task success criteria", "替代任务成功标准"]
    ],
    6: [
      ["What makes a technical portfolio reproducible?", "什么样的技术作品集可复现？", "Clear setup, test data, commands, and results", "清晰的环境配置、测试数据、命令和结果", "Screenshots without source code", "没有源代码的截图", "A list of tools only", "只有工具清单"],
      ["What should a project README explain?", "项目 README 应说明什么？", "Scope, setup, execution, coverage, and limitations", "范围、配置、运行、覆盖率和局限", "Only the project title", "只有项目标题", "Only the author's career goal", "只有作者的职业目标"],
      ["What is a meaningful evaluation regression?", "什么是有意义的评估回归？", "A measured decline against a defined baseline", "相对于明确基线的指标下降", "Any wording difference", "任何措辞差异", "A successful test run", "一次成功的测试运行"],
      ["What does STAR stand for in interview answers?", "面试回答中的 STAR 代表什么？", "Situation, Task, Action, Result", "情境、任务、行动、结果", "Scope, Test, API, Release", "范围、测试、API、发布", "System, Token, Answer, Retrieval", "系统、Token、答案、检索"],
      ["How should personal projects appear on a resume?", "个人项目在简历中应如何呈现？", "Clearly distinguish them from production experience", "明确区分个人项目和生产工作经验", "Present them as employer work", "将其描述为雇主项目", "Omit what was actually implemented", "不说明实际实现内容"]
    ]
  };

  const isZh = () => window.location.pathname.startsWith("/zh/");
  const t = (en, zh) => isZh() ? zh : en;
  const getKey = week => week <= 5
    ? "ai-testing-lab-python-week-" + week + "-passed"
    : PREFIX + week + "-passed";
  const get = key => {
    try { return window.localStorage.getItem(key) === "true"; }
    catch (error) { return false; }
  };
  const set = key => {
    try { window.localStorage.setItem(key, "true"); return true; }
    catch (error) { return false; }
  };
  const remove = key => {
    try { window.localStorage.removeItem(key); }
    catch (error) {}
  };
  const stageFor = week => Object.entries(STAGES).find(([, stage]) => stage.weeks.includes(week));

  function updateStage(stageId) {
    const stage = STAGES[stageId];
    const passed = stage.weeks.every(week => get(getKey(week)));
    const key = "ai-testing-lab-stage-" + stageId + "-passed";
    if (passed) set(key);
    else remove(key);
    return passed;
  }

  function shuffleOptions(question) {
    if (question.dataset.optionsShuffled === "true") return;
    const result = question.querySelector(".quiz-result");
    const options = Array.from(question.querySelectorAll("label.quiz-option"));
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    options.forEach(option => question.insertBefore(option, result || null));
    question.dataset.optionsShuffled = "true";
  }

  function wireQuiz(section, week, stageId) {
    if (section.dataset.quizReady === "true") return;
    const questions = Array.from(section.querySelectorAll(".quiz-question"));
    const button = section.querySelector(".quiz-check");
    if (!button || !questions.length) return;

    section.dataset.quizReady = "true";
    section.dataset.week = String(week);
    questions.forEach(shuffleOptions);
    const feedback = section.querySelector(".quiz-feedback") || (() => {
      const node = document.createElement("p");
      node.className = "quiz-feedback";
      node.setAttribute("aria-live", "polite");
      section.appendChild(node);
      return node;
    })();
    const key = getKey(week);
    const passScore = Number(section.dataset.passScore || 4);

    if (get(key)) {
      section.classList.add("is-passed");
      feedback.textContent = t("Already passed in this browser.", "本周测验已通过（此浏览器记录）。");
    }

    button.addEventListener("click", () => {
      let score = 0;
      let answered = 0;
      questions.forEach(question => {
        const selected = question.querySelector('input[type="radio"]:checked');
        if (selected) answered++;
        const correct = Boolean(selected && selected.value === question.dataset.answer);
        if (correct) score++;
        question.classList.toggle("is-correct", correct);
        question.classList.toggle("is-incorrect", Boolean(selected && !correct));
        const result = question.querySelector(".quiz-result");
        if (result) {
          const correctInput = question.querySelector('input[value="' + question.dataset.answer + '"]');
          const correctLabel = correctInput ? correctInput.closest(".quiz-option").textContent.trim() : "";
          result.textContent = selected
            ? (correct ? t("Correct", "正确") : t("Incorrect. Correct answer: ", "不正确，正确答案：") + correctLabel)
            : t("Not answered.", "未作答。");
        }
      });

      if (answered < questions.length) {
        feedback.textContent = t(
          "Please answer all " + questions.length + " questions. Answered: " + answered + ".",
          "请完成全部 " + questions.length + " 道题，当前已答：" + answered + "。"
        );
        return;
      }

      if (score >= passScore) {
        set(key);
        section.classList.add("is-passed");
        feedback.textContent = t(
          "Passed: " + score + "/" + questions.length + ". Week " + week + " complete.",
          "通过：" + score + "/" + questions.length + "。第 " + week + " 周完成。"
        );
        if (updateStage(stageId)) {
          feedback.textContent += " " + t(
            "Stage completed: " + STAGES[stageId].en,
            "阶段通关：" + STAGES[stageId].zh
          );
        }
      } else {
        remove(key);
        section.classList.remove("is-passed");
        updateStage(stageId);
        feedback.textContent = t(
          "Not passed: " + score + "/" + questions.length + ". You need " + passScore + " correct answers. Review and retry.",
          "未通过：" + score + "/" + questions.length + "。至少答对 " + passScore + " 题，请复习后重试。"
        );
      }
    });
  }

  function makeQuiz(week, stageId) {
    const section = document.createElement("section");
    section.className = "course-quiz";
    section.dataset.week = String(week);
    section.dataset.stage = String(stageId);
    section.dataset.passScore = "4";
    const intro = document.createElement("p");
    intro.textContent = t(
      "Answer all five questions. Score at least 4/5 to pass. Progress is saved in this browser.",
      "共 5 道题，至少答对 4 道通过。通关记录保存在当前浏览器。"
    );
    const heading = document.createElement("h2");
    heading.textContent = t("Weekly checkpoint", "本周自动测验");
    section.append(heading, intro);

    BANK[stageId].forEach((item, index) => {
      const question = document.createElement("div");
      question.className = "quiz-question";
      question.dataset.answer = "a";
      const prompt = document.createElement("p");
      prompt.textContent = (index + 1) + ". " + t(item[0], item[1]);
      question.appendChild(prompt);
      for (let i = 0; i < 3; i++) {
        const label = document.createElement("label");
        label.className = "quiz-option";
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "course-w" + week + "-q" + index;
        input.value = "abc"[i];
        label.append(input, document.createTextNode(" " + t(item[2 + i * 2], item[3 + i * 2])));
        question.appendChild(label);
      }
      const result = document.createElement("p");
      result.className = "quiz-result";
      result.setAttribute("aria-live", "polite");
      question.appendChild(result);
      section.appendChild(question);
    });

    const button = document.createElement("button");
    button.type = "button";
    button.className = "quiz-check";
    button.textContent = t("Check answers", "检查答案");
    section.appendChild(button);
    return section;
  }

  function renderProgress() {
    const host = document.querySelector(".learning-progress");
    if (!host || host.dataset.ready === "true") return;
    host.dataset.ready = "true";

    const completedWeeks = [];
    let completedStages = 0;
    const list = document.createElement("div");
    list.className = "progress-stage-list";

    Object.entries(STAGES).forEach(([id, stage]) => {
      const passed = updateStage(Number(id));
      if (passed) completedStages++;
      const row = document.createElement("section");
      row.className = "progress-stage";
      const header = document.createElement("div");
      header.className = "progress-stage-header";
      const title = document.createElement("strong");
      title.textContent = t(stage.en, stage.zh);
      const status = document.createElement("span");
      status.className = passed ? "progress-done" : "progress-pending";
      status.textContent = passed ? t("Completed", "已通关") : t("In progress", "进行中");
      header.append(title, status);
      const detail = document.createElement("p");
      const done = stage.weeks.filter(week => get(getKey(week))).length;
      detail.textContent = done + "/" + stage.weeks.length + " " + t("weekly checkpoints passed", "周测已通过");
      const weeks = document.createElement("div");
      weeks.className = "progress-week-list";
      stage.weeks.forEach(week => {
        const weekPassed = get(getKey(week));
        if (weekPassed) completedWeeks.push(week);
        const chip = document.createElement("span");
        chip.className = weekPassed ? "progress-week is-done" : "progress-week";
        chip.textContent = (isZh() ? "第 " + week + " 周" : "W" + week) + (weekPassed ? " ✓" : "");
        chip.setAttribute("title", weekPassed ? t("Passed", "已通过") : t("Not passed yet", "尚未通过"));
        weeks.appendChild(chip);
      });
      row.append(header, detail, weeks);
      list.appendChild(row);
    });

    const summary = document.createElement("p");
    summary.className = "progress-summary";
    summary.textContent = t(
      completedWeeks.length + "/24 weekly checkpoints · " + completedStages + "/6 stages completed",
      "已通过 " + completedWeeks.length + "/24 周测 · 已完成 " + completedStages + "/6 个阶段"
    );
    const exportButton = document.createElement("button");
    exportButton.type = "button";
    exportButton.className = "progress-export";
    exportButton.textContent = t("Export my progress (JSON)", "导出学习进度（JSON）");
    exportButton.addEventListener("click", () => {
      const data = {
        exportedAt: new Date().toISOString(),
        repository: "maggiec87/ai-testing-evaluation-lab",
        weeklyCheckpoints: Object.fromEntries(
          Array.from({ length: 24 }, (_, index) => {
            const week = index + 1;
            return ["week-" + String(week).padStart(2, "0"), get(getKey(week))];
          })
        ),
        completedStages: Object.entries(STAGES)
          .filter(([id]) => updateStage(Number(id)))
          .map(([, stage]) => stage.en)
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "ai-testing-lab-progress.json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    host.append(summary, list, exportButton);
  }

  function init() {
    const host = document.querySelector("article .md-content__inner") ||
      document.querySelector("article") ||
      document.querySelector(".md-content__inner");
    if (!host) return;

    const match = window.location.pathname.match(/week-(\d{2})/);
    if (match) {
      const week = Number(match[1]);
      if (week >= 6 && week <= 24) {
        const practicePanel = host.querySelector(".practice-lab-links");
        if (!practicePanel) {
          const panel = document.createElement("section");
          panel.className = "practice-lab-links";
          const heading = document.createElement("h2");
          heading.textContent = t("Runnable Python practice", "可运行的 Python 练习");
          const description = document.createElement("p");
          description.textContent = t(
            "Open the weekly source and test files in GitHub, then run the command below from the repository root.",
            "在 GitHub 中打开本周代码和测试文件，然后在仓库根目录运行以下命令。"
          );
          const sourceLink = document.createElement("a");
          const testLink = document.createElement("a");
          const command = document.createElement("code");
          if (week <= 8) {
            const folder = "02-practice-labs/week-" + String(week).padStart(2, "0");
            sourceLink.href = "https://github.com/maggiec87/ai-testing-evaluation-lab/tree/main/" + folder;
            sourceLink.textContent = t("Open this week's practice folder", "打开本周练习文件夹");
            testLink.href = sourceLink.href;
            testLink.textContent = t("View practice files", "查看练习文件");
            command.textContent = "python -m pytest " + folder + " -v";
          } else {
            const file = "course_labs/week_" + week + ".py";
            const testFile = "course_labs/test_week_" + week + ".py";
            sourceLink.href = "https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/" + file;
            sourceLink.textContent = t("Open the Python practice module", "打开 Python 练习模块");
            testLink.href = "https://github.com/maggiec87/ai-testing-evaluation-lab/blob/main/" + testFile;
            testLink.textContent = t("View the pytest file", "查看 pytest 测试文件");
            command.textContent = "python -m pytest " + testFile + " -v";
          }
          const links = document.createElement("p");
          links.append(sourceLink, document.createTextNode(" · "), testLink);
          const pre = document.createElement("pre");
          pre.appendChild(command);
          panel.append(heading, description, links, pre);
          host.appendChild(panel);
        }

        const existingQuiz = host.querySelector(".course-quiz");
        const stage = stageFor(week);
        if (stage) {
          const quiz = existingQuiz || makeQuiz(week, Number(stage[0]));
          if (!existingQuiz) host.appendChild(quiz);
          wireQuiz(quiz, week, Number(stage[0]));
        }
      }
    }
    renderProgress();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(init);
  }
})();