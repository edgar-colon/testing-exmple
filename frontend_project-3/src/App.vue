<template>
  <div class="container">
    <h1>Examen de Práctica - Norma de Testing BBVA</h1>
    <!-- Navigation menu -->
    <nav class="menu">
      <button @click="openExam" :disabled="exam.loading">
        Realizar examen
      </button>
      <button @click="openHistory" :disabled="exam.loading">
        Ver historial
      </button>
    </nav>

    <!-- Loading indicator -->
    <p v-if="exam.loading">Cargando preguntas...</p>

    <!-- Exam view -->
    <ExamView v-if="view === 'exam' && !exam.finished" />
    <ResultView v-if="view === 'exam' && exam.finished" />

    <!-- History view -->
    <HistoryView v-if="view === 'history'" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useExamStore } from './stores/examStore';
import ExamView from './components/ExamView.vue';
import ResultView from './components/ResultView.vue';
import HistoryView from './components/HistoryView.vue';

const view = ref(''); // '' | 'exam' | 'history'
const exam = useExamStore();

const openExam = async () => {
  view.value = 'exam';
  await exam.loadQuestions();
};

const openHistory = async () => {
  view.value = 'history';
  await exam.loadHistory();
};
</script>

<style scoped>
.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 1rem;
  font-family: system-ui, sans-serif;
}
h1 {
  margin-bottom: 1rem;
}
.menu {
  margin-bottom: 1.5rem;
  display: flex;
  gap: 1rem;
}
button {
  padding: 0.5rem 1rem;
  cursor: pointer;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  background-color: #f3f4f6;
}
button:hover {
  background-color: #e5e7eb;
}
</style>