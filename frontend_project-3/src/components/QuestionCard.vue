<template>
  <div class="card">
    <p class="question">
      <strong>{{ question.id }}.</strong> {{ question.question }}
    </p>
    <ul class="options">
      <li
        v-for="key in optionKeys"
        :key="key"
        :class="['option', {
          /* Selected correct answer */
          correct: selected === key && key === question.correct,
          /* Selected incorrect answer */
          incorrect: selected === key && key !== question.correct,
          /* If user answered incorrectly, highlight the correct option with a green border */
          'correct-answer': selected !== null && selected !== question.correct && key === question.correct,
          /* Disable clicks once answered */
          disabled: selected !== null
        }]"
        @click="handleClick(key)"
      >
        <strong>{{ key }}</strong>
        <span>{{ question.options[key] }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
const props = defineProps({
  question: {
    type: Object,
    required: true
  },
  // currently selected option letter or null
  selected: {
    type: String,
    default: null
  }
});

// Available option keys; UI assumes there are always four options
const optionKeys = ['A', 'B', 'C', 'D'];

// Emit selection only if no option has been previously selected
const emit = defineEmits(['select']);
function handleClick(key) {
  if (props.selected !== null) return;
  emit('select', key);
}
</script>

<style scoped>
.card {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 1rem;
}
.question {
  font-weight: 600;
  margin-bottom: 0.75rem;
}
.options {
  list-style: none;
  padding: 0;
  margin: 0;
}
/* Base option styles */
.option {
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem;
  margin-bottom: 0.4rem;
  border-radius: 6px;
  border: 1px solid transparent;
  cursor: pointer;
  user-select: none;
}
/* Hover highlight only when not disabled */
.option:not(.disabled):hover {
  background-color: #f3f4f6;
}
/* When the selected option is correct */
.option.correct {
  background-color: #dcfce7; /* light green */
  border-color: #16a34a;    /* green border */
}
/* When the selected option is incorrect */
.option.incorrect {
  background-color: #fee2e2; /* light red */
  border-color: #dc2626;    /* red border */
}
/* Highlight the correct answer when the user selected wrong. Only border turns green, background stays neutral */
.option.correct-answer {
  border-color: #16a34a;
  background-color: #f0fdf4; /* very light green background to distinguish */
}
/* Disable pointer events when a selection has been made */
.option.disabled {
  cursor: default;
  pointer-events: none;
}
</style>