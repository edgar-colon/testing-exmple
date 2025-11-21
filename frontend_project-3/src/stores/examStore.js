import { defineStore } from 'pinia';
// axios is no longer needed as we load questions from local files and store exam history in localStorage

export const useExamStore = defineStore('exam', {
  state: () => ({
    questions: [],
    answers: [], // array of { questionId, selected, correctOption }
    loading: false,
    finished: false,
    score: 0,
    correctCount: 0,
    pageIndex: 0,
    pageSize: 10,
    history: []
  }),
  getters: {
    totalQuestions(state) {
      return state.questions.length;
    },
    // Questions for the current page (10 per page)
    pageQuestions(state) {
      const start = state.pageIndex * state.pageSize;
      const end = start + state.pageSize;
      return state.questions.slice(start, end);
    }
  },
  actions: {
    // Load questions from local assets
    async loadQuestions() {
      this.loading = true;
      try {
        // Fetch questions from local JSON files and merge them
        const res1 = await fetch('/preguntas_cumplimiento_1_50.json');
        const q1 = await res1.json();
        const res2 = await fetch('/preguntas_cumplimiento_51_100.json');
        const q2 = await res2.json();
        this.questions = [...q1, ...q2];
        this.answers = [];
        this.finished = false;
        this.score = 0;
        this.correctCount = 0;
        this.pageIndex = 0;
      } catch (err) {
        console.error('Error loading questions:', err);
        alert('Error cargando preguntas');
      } finally {
        this.loading = false;
      }
    },
    // Select answer for a question
    selectAnswer(questionId, optionKey, correctOption) {
      const existingIndex = this.answers.findIndex(a => a.questionId === questionId);
      const answerObj = { questionId, selected: optionKey, correctOption };
      if (existingIndex >= 0) {
        this.answers.splice(existingIndex, 1, answerObj);
      } else {
        this.answers.push(answerObj);
      }
    },
    // Determine if current page is fully answered
    isCurrentPageAnswered() {
      const ids = this.pageQuestions.map(q => q.id);
      return ids.every(id => this.answers.some(a => a.questionId === id));
    },
    // Move to next page, ensuring current page answered
    nextPage() {
      if (!this.isCurrentPageAnswered()) {
        return;
      }
      if (this.pageIndex < Math.floor((this.questions.length - 1) / this.pageSize)) {
        this.pageIndex++;
      }
    },
    // Move to previous page
    prevPage() {
      if (this.pageIndex > 0) {
        this.pageIndex--;
      }
    },
    // Finish the exam and calculate score
    async finishExam() {
      if (!this.isCurrentPageAnswered()) {
        return;
      }
      // Calculate result
      let correct = 0;
      for (const ans of this.answers) {
        if (ans.selected === ans.correctOption) correct++;
      }
      this.correctCount = correct;
      this.score = this.questions.length > 0 ? Math.round((correct / this.questions.length) * 100) : 0;
      this.finished = true;
      // Persist exam result to localStorage
      try {
        const historyStr = localStorage.getItem('exam_history');
        const history = historyStr ? JSON.parse(historyStr) : [];
        const id = Date.now().toString();
        history.push({
          id,
          date: new Date().toISOString(),
          totalQuestions: this.questions.length,
          correctCount: this.correctCount,
          score: this.score
        });
        localStorage.setItem('exam_history', JSON.stringify(history));
      } catch (err) {
        console.error('Error saving exam locally:', err);
      }
    },
    // Reset exam state
    resetExam() {
      this.questions = [];
      this.answers = [];
      this.finished = false;
      this.score = 0;
      this.correctCount = 0;
      this.pageIndex = 0;
    },
    // Load exam history from localStorage
    async loadHistory() {
      try {
        const historyStr = localStorage.getItem('exam_history');
        this.history = historyStr ? JSON.parse(historyStr) : [];
      } catch (err) {
        console.error('Error loading history:', err);
        this.history = [];
      }
    }
  }
});