<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h2 class="mb-4">Motion Timeline</h2>
        <p class="mb-6">Design and preview motion sequences for your projects.</p>
      </v-col>
    </v-row>
    
    <v-row>
      <v-col cols="12" md="6">
        <v-card class="pa-4" outlined>
          <v-card-title>Timeline Preview</v-card-title>
          <v-card-text>
            <div v-for="timeline in timelines" :key="timeline.id" class="timeline mb-4">
              <h4>{{ timeline.name }}</h4>
              <p><strong>Sequence:</strong> {{ timeline.sequence.join(' → ') }}</p>
              <p><strong>Duration:</strong> {{ timeline.duration }}ms</p>
              <p><strong>Easing:</strong> {{ timeline.easing }}</p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
      
      <v-col cols="12" md="6">
        <v-card class="pa-4" outlined>
          <v-card-title>Create New Timeline</v-card-title>
          <v-card-text>
            <v-form>
              <v-text-field
                v-model="newTimeline.name"
                label="Timeline Name"
                outlined
                class="mb-4"
              />
              <v-text-field
                v-model="newTimeline.duration"
                label="Duration (ms)"
                type="number"
                outlined
                class="mb-4"
              />
              <v-select
                v-model="newTimeline.easing"
                :items="easingOptions"
                label="Easing Function"
                outlined
                class="mb-4"
              />
              <v-btn color="primary" @click="addTimeline" block>
                Add Timeline
              </v-btn>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'

const timelines = ref([
  {
    id: 1,
    name: 'Fade In',
    sequence: ['opacity: 0', 'opacity: 1'],
    duration: 500,
    easing: 'ease-in-out'
  },
  {
    id: 2,
    name: 'Slide Up',
    sequence: ['transform: translateY(100px)', 'transform: translateY(0)'],
    duration: 300,
    easing: 'ease-out'
  },
  {
    id: 3,
    name: 'Scale In',
    sequence: ['transform: scale(0)', 'transform: scale(1)'],
    duration: 400,
    easing: 'ease-back'
  }
])

const newTimeline = ref({
  name: '',
  duration: 500,
  easing: 'ease-in-out'
})

const easingOptions = [
  'ease',
  'ease-in',
  'ease-out',
  'ease-in-out',
  'ease-back',
  'ease-elastic',
  'linear'
]

const addTimeline = () => {
  if (newTimeline.value.name) {
    const id = Math.max(...timelines.value.map(t => t.id)) + 1
    timelines.value.push({
      id,
      name: newTimeline.value.name,
      sequence: ['start', 'end'],
      duration: newTimeline.value.duration,
      easing: newTimeline.value.easing
    })
    
    // Reset form
    newTimeline.value = {
      name: '',
      duration: 500,
      easing: 'ease-in-out'
    }
  }
}
</script>

<style scoped>
.timeline {
  padding: 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background-color: #fafafa;
}
</style>