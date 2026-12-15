(() => {
  const initPythonQuizzes = () => {
    document.querySelectorAll(".python-quiz").forEach((quiz) => {
      const week = quiz.dataset.week;
      const passScore = Number(quiz.dataset.passScore || 4);
      const questions = Array.from(quiz.querySelectorAll(".quiz-question"));
      const button = quiz.querySelector(".quiz-check");
      const feedback = quiz.querySelector(".quiz-feedback");
      const storageKey = "ai-testing-lab-python-week-" + week + "-passed";

      if (!button || !feedback || questions.length === 0) return;

      const showNextStep = (message) => {
        feedback.textContent = message;
        if (quiz.dataset.nextUrl && quiz.dataset.nextLabel) {
          const link = document.createElement("a");
          link.href = quiz.dataset.nextUrl;
          link.textContent = quiz.dataset.nextLabel;
          link.className = "quiz-next";
          feedback.append(" ");
          feedback.appendChild(link);
        }
      };

      try {
        if (window.localStorage.getItem(storageKey) === "true") {
          quiz.classList.add("is-passed");
          showNextStep(quiz.dataset.alreadyMessage || "Already passed in this browser.");
        }
      } catch (error) {
        // The quiz remains usable when browser storage is unavailable.
      }

      button.addEventListener("click", () => {
        let answered = 0;
        let score = 0;

        questions.forEach((question) => {
          const selected = question.querySelector('input[type="radio"]:checked');
          const isCorrect = Boolean(selected && selected.value === question.dataset.answer);
          if (selected) answered += 1;
          if (isCorrect) score += 1;
          question.classList.toggle("is-correct", isCorrect);
          question.classList.toggle("is-incorrect", Boolean(selected && !isCorrect));
          const result = question.querySelector(".quiz-result");
          if (result) {
            const correctOption = question.querySelector('input[value="' + question.dataset.answer + '"]');
            const correctLabel = correctOption ? correctOption.closest(".quiz-option").textContent.trim() : "";
            result.textContent = selected
              ? (isCorrect ? question.dataset.correctText : question.dataset.incorrectText + ": " + correctLabel)
              : "";
          }
        });

        if (answered < questions.length) {
          feedback.textContent = (quiz.dataset.incompleteMessage || "Please answer all questions. Answered: {answered}/{total}.")
            .replace("{answered}", String(answered))
            .replace("{total}", String(questions.length));
          return;
        }

        if (score >= passScore) {
          quiz.classList.add("is-passed");
          const message = (quiz.dataset.completeMessage || "Passed: {score}/{total}. Week {week} complete.")
            .replace("{score}", String(score))
            .replace("{total}", String(questions.length))
            .replace("{week}", week);
          showNextStep(message);
          try {
            window.localStorage.setItem(storageKey, "true");
          } catch (error) {
            // Passing still counts for this page view if storage is unavailable.
          }
        } else {
          quiz.classList.remove("is-passed");
          feedback.textContent = (quiz.dataset.failMessage || "Not passed: {score}/{total}. You need {required} correct answers. Review and try again.")
            .replace("{score}", String(score))
            .replace("{total}", String(questions.length))
            .replace("{required}", String(passScore));
          try {
            window.localStorage.removeItem(storageKey);
          } catch (error) {
            // Ignore unavailable browser storage.
          }
        }
      });
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPythonQuizzes);
  } else {
    initPythonQuizzes();
  }
})();
