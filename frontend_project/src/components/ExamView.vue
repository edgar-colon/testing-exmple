<template>
  <div v-if="pageQuestions && pageQuestions.length">
    <div class="progress">
      Página {{ exam.pageIndex + 1 }} de
      {{ Math.ceil(exam.totalQuestions / exam.pageSize) }} |
      Preguntas respondidas: {{ exam.answers.length }} de {{ exam.totalQuestions }}
    </div>

    <!-- Render each question card for the current page -->
    <div class="questions">
      <QuestionCard
        v-for="q in pageQuestions"
        :key="q.id"
        :question="q"
        :selected="getSelected(q.id)"
        @select="onSelect(q, $event)"
      />
    </div>

    <!-- Navigation controls -->
    <div class="nav">
      <button @click="exam.prevPage" :disabled="exam.pageIndex === 0">
        Página anterior
      </button>
      <button
        v-if="!isLastPage"
        @click="exam.nextPage"
        :disabled="!exam.isCurrentPageAnswered()"
      >
        Siguiente página
      </button>
      <button
        v-else
        @click="exam.finishExam"
        :disabled="!exam.isCurrentPageAnswered()"
      >
        Terminar examen
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useExamStore } from '../stores/examStore';
import QuestionCard from './QuestionCard.vue';

const exam = useExamStore();

const pageQuestions = computed(() => exam.pageQuestions);

const isLastPage = computed(() => {
  return exam.pageIndex >= Math.floor((exam.totalQuestions - 1) / exam.pageSize);
});

// Return selected option for a given question id
const getSelected = id => {
  const ans = exam.answers.find(a => a.questionId === id);
  return ans ? ans.selected : null;
};

// Handle selection of answer
const onSelect = (question, optionKey) => {
  exam.selectAnswer(question.id, optionKey, question.correct);
};
</script>

<style scoped>
.progress {
  margin-bottom: 1rem;
  font-weight: bold;
}
.questions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.nav {
  margin-top: 1.5rem;
  display: flex;
  gap: 0.5rem;
}
button {
  padding: 0.5rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  background-color: #f3f4f6;
  cursor: pointer;
}
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>