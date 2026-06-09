<template>
  <div class="interview-category-page">

    <div class="page-header" v-if="category">
      <div class="container">
        <RouterLink to="/interview" class="back-link">← Back to Interview Prep</RouterLink>
        <h1>{{ category.icon }} {{ category.name }} Interview Questions</h1>
        <p>{{ questions.length }} questions to help you prepare</p>
      </div>
    </div>

    <div class="container">

      <div v-if="loading" class="loading">
        <div class="spinner"></div>
      </div>

      <div v-else-if="questions.length === 0" class="empty-state">
        <p>😕 No questions yet for this category.</p>
        <p>Check back soon — we're adding more every day!</p>
        <RouterLink to="/interview" class="btn btn-primary">Back to Interview Prep</RouterLink>
      </div>

      <div v-else class="questions-layout">

        <!-- FILTERS -->
        <div class="questions-filters">
          <button
            v-for="diff in difficulties"
            :key="diff.value"
            @click="selectedDifficulty = diff.value"
            class="diff-btn"
            :class="{ active: selectedDifficulty === diff.value }"
          >
            {{ diff.label }}
          </button>
        </div>

        <!-- QUESTIONS -->
        <div class="questions-list">
          <div
            v-for="(question, index) in filteredQuestions"
            :key="question.id"
            class="question-card"
            :class="{ open: openQuestion === question.id }"
          >
            <div class="question-header" @click="toggleQuestion(question.id)">
              <div class="question-num">#{{ index + 1 }}</div>
              <div class="question-text">{{ question.question }}</div>
              <div class="question-meta">
                <span class="diff-badge" :class="question.difficulty">{{ question.difficulty }}</span>
                <span class="toggle-icon">{{ openQuestion === question.id ? '▲' : '▼' }}</span>
              </div>
            </div>

            <div v-if="openQuestion === question.id" class="question-answer">
              <div class="answer-content" v-html="formatAnswer(question.answer)"></div>
            </div>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api/axios'

const route = useRoute()
const loading = ref(false)
const category = ref(null)
const questions = ref([])
const openQuestion = ref(null)
const selectedDifficulty = ref('all')

const difficulties = [
  { value: 'all', label: '📋 All' },
  { value: 'easy', label: '🟢 Easy' },
  { value: 'medium', label: '🟡 Medium' },
  { value: 'hard', label: '🔴 Hard' },
]

const filteredQuestions = computed(() => {
  if (selectedDifficulty.value === 'all') return questions.value
  return questions.value.filter(q => q.difficulty === selectedDifficulty.value)
})

onMounted(async () => {
  loading.value = true
  try {
    const response = await api.get(`/categories/${route.params.slug}/questions`)
    category.value = response.data.category
    questions.value = response.data.questions
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})

function toggleQuestion(id) {
  openQuestion.value = openQuestion.value === id ? null : id
}

function formatAnswer(answer) {
  return answer
    .replace(/```(\w+)?\n?([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
    .replace(/\\n/g, '<br>')
    .replace(/\n/g, '<br>')
}
</script>

<style scoped>
.page-header {
  background: linear-gradient(135deg, #0f172a, #1e293b);
  padding: 48px 0;
  color: white;
  margin-bottom: 40px;
}

.back-link {
  color: #94a3b8;
  text-decoration: none;
  font-size: 14px;
  display: block;
  margin-bottom: 16px;
  transition: color 0.2s;
}

.back-link:hover { color: white; }

.page-header h1 { font-size: 2rem; font-weight: 800; margin-bottom: 8px; }
.page-header p { color: #94a3b8; }

.empty-state {
  text-align: center;
  padding: 80px;
  color: var(--text-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.questions-layout { padding-bottom: 60px; }

.questions-filters {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.diff-btn {
  padding: 8px 20px;
  border-radius: 20px;
  border: 1.5px solid var(--border);
  background: white;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  font-family: 'Plus Jakarta Sans', sans-serif;
}

.diff-btn.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

.questions-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.question-card {
  background: white;
  border: 1.5px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  transition: border-color 0.2s;
}

.question-card.open {
  border-color: var(--primary);
}

.question-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  cursor: pointer;
  transition: background 0.2s;
}

.question-header:hover { background: var(--bg); }

.question-num {
  font-size: 12px;
  font-weight: 700;
  color: var(--primary);
  min-width: 32px;
  font-family: monospace;
}

.question-text {
  flex: 1;
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
  line-height: 1.4;
}

.question-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.diff-badge {
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 20px;
  font-weight: 700;
  text-transform: uppercase;
}

.diff-badge.easy { background: #d1fae5; color: #059669; }
.diff-badge.medium { background: #fef3c7; color: #d97706; }
.diff-badge.hard { background: #fee2e2; color: #dc2626; }

.toggle-icon { font-size: 12px; color: var(--text-muted); }

.question-answer {
  padding: 24px;
  background: #fafafa;
  border-top: 1px solid var(--border);
}

.answer-content {
  font-size: 14px;
  line-height: 1.8;
  color: var(--text);
}

.answer-content pre {
  background: #1e293b;
  color: #e2e8f0;
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 12px 0;
  font-size: 13px;
}
</style>