<template>
  <div class="history">
    <h2>Historial de exámenes</h2>
    <div v-if="!exam.history.length" class="empty">No hay exámenes registrados.</div>
    <div v-else class="list">
      <div class="record" v-for="record in exam.history" :key="record.id">
        <p>
          <strong>ID:</strong> {{ record.id }} | <strong>Fecha:</strong>
          {{ formatDate(record.date) }}
        </p>
        <p>
          <strong>Puntuación:</strong> {{ record.score }}% |
          <strong>Aciertos:</strong> {{ record.correctCount }} de
          {{ record.totalQuestions }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useExamStore } from '../stores/examStore';

const exam = useExamStore();

// Format ISO date to human readable
const formatDate = iso => {
  const date = new Date(iso);
  return date.toLocaleString('es-MX');
};
</script>

<style scoped>
.history {
  margin-top: 1rem;
}
.empty {
  padding: 1rem;
  border: 1px dashed #d1d5db;
  background-color: #fafafa;
}
.list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.record {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 1rem;
  background-color: #f9fafb;
}
</style>