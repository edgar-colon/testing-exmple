<template>
  <div class="result">
    <h2>Resultado del examen</h2>
    <p>
      Preguntas correctas:
      <strong>{{ exam.correctCount }}</strong> de
      <strong>{{ exam.totalQuestions }}</strong>
    </p>
    <p>Puntuación: <strong>{{ exam.score }}%</strong></p>

    <details class="details">
      <summary>Ver detalle de respuestas</summary>
      <ul>
        <li v-for="q in exam.questions" :key="q.id">
          <p><strong>{{ q.id }}.</strong> {{ q.question }}</p>
          <p>
            Tu respuesta:
            <strong>
              {{
                getUserAnswer(q.id)
                  ? `${getUserAnswer(q.id)} (${q.options[getUserAnswer(q.id)]})`
                  : 'No respondida'
              }}
            </strong>
            |
            Correcta:
            <strong>
              {{ `${q.correct} (${q.options[q.correct]})` }}
            </strong>
          </p>
        </li>
      </ul>
    </details>

    <button @click="restart">Volver a intentar</button>
  </div>
</template>

<script setup>
import { useExamStore } from '../stores/examStore';

const exam = useExamStore();

const getUserAnswer = id => {
  const ans = exam.answers.find(a => a.questionId === id);
  return ans ? ans.selected : null;
};

const restart = async () => {
  exam.resetExam();
  // Optionally reload questions so the user can comenzar otro examen sin salir
  await exam.loadQuestions();
};
</script>

<style scoped>
.result {
  margin-top: 2rem;
}
.details {
  margin: 1rem 0;
}
button {
  padding: 0.5rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  background-color: #f3f4f6;
  cursor: pointer;
}
</style>