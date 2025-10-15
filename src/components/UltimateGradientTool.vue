<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4 mb-6">Ultimate Gradient Tool</h1>
        <p class="text-body-1 mb-6">
          Create beautiful gradients with advanced Bezier curve controls and color ramp editing.
        </p>
      </v-col>
    </v-row>

    <!-- Basic Gradient Generator -->
    <v-card class="pa-4 mb-4">
      <v-card-title>Gradient Generator</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12" sm="6">
            <h4>Color Stops</h4>
            <div v-for="(stop, index) in stops" :key="stop.id" class="d-flex align-center mb-2">
              <input 
                type="color" 
                :value="stop.color" 
                @input="updateStopColor(index, $event)"
                class="mr-2"
              />
              <v-text-field
                :model-value="stop.color"
                @input="updateStopColor(index, $event)"
                label="Color"
                density="compact"
                class="mr-2"
              />
              <v-slider
                :model-value="stop.position"
                @update:model-value="updateStopPosition(index, $event)"
                min="0"
                max="100"
                step="1"
                density="compact"
                class="mr-2"
                :disabled="rampLocked"
              />
              <v-btn 
                @click="removeStop(index)" 
                size="small" 
                color="error" 
                variant="outlined"
              >
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </div>
            <v-btn @click="addStop" color="primary" variant="outlined">
              <v-icon>mdi-plus</v-icon>
              Add Stop
            </v-btn>
          </v-col>
          <v-col cols="12" sm="6">
            <h4>Preview</h4>
            <div 
              class="gradient-preview" 
              :style="{ background: gradientCSS }"
            ></div>
            <div class="mt-2">
              <v-textarea
                :model-value="gradientCSS"
                label="CSS Code"
                readonly
                density="compact"
                rows="2"
              />
            </div>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Color Ramp Curve Editor -->
    <v-card class="pa-4 mb-4">
      <v-card-title>Color Ramp Curve Editor</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12" sm="6">
            <h4>Color Distribution</h4>
            <v-switch
              v-model="rampLocked"
              label="Lock Color Positions"
              color="primary"
            />
            <p class="text-caption mt-2">
              When locked, color stop positions are controlled by the curve below instead of sliders.
            </p>
          </v-col>
          <v-col cols="12" sm="6">
            <h4>Ramp Preview</h4>
            <div class="ramp-preview">
              <svg 
                :width="rampWidth" 
                :height="rampHeight" 
                class="ramp-svg"
                @mousemove="onRampDrag"
                @mouseup="stopRampDrag"
                @mouseleave="stopRampDrag"
              >
                <defs>
                  <linearGradient id="rampGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop 
                      v-for="stop in stops" 
                      :key="stop.id"
                      :offset="`${stop.position}%`" 
                      :stop-color="stop.color"
                    />
                  </linearGradient>
                </defs>
                <rect width="100%" height="100%" fill="url(#rampGradient)" />
                <path :d="rampPathD" stroke="#333" stroke-width="2" fill="none" />
                <circle 
                  v-for="(point, index) in rampPoints" 
                  :key="index"
                  :cx="point.x" 
                  :cy="point.y" 
                  r="6" 
                  :fill="index === 0 || index === rampPoints.length - 1 ? '#4caf50' : '#ff9800'"
                  @mousedown="startRampDrag(index, $event)"
                />
              </svg>
            </div>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
    <v-card class="pa-4 mb-4">
      <v-card-title>Advanced Bezier Curve Editor</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12" sm="4">
            <v-select
              v-model="animationPreset"
              :items="animationPresets"
              label="Animation Preset"
              density="compact"
            />
          </v-col>
          <v-col cols="12" sm="4">
            <v-select
              v-model="curveComplexity"
              :items="complexityOptions"
              label="Curve Complexity"
              density="compact"
            />
          </v-col>
          <v-col cols="12" sm="4">
            <div class="d-flex align-center">
              <v-btn 
                @click="toggleAnimation" 
                :color="isAnimating ? 'error' : 'success'"
                size="small"
                class="mr-2"
              >
                <v-icon>{{ isAnimating ? 'mdi-pause' : 'mdi-play' }}</v-icon>
                {{ isAnimating ? 'Stop' : 'Play' }}
              </v-btn>
              <v-btn @click="resetAnimation" size="small" variant="outlined">
                <v-icon>mdi-refresh</v-icon>
                Reset
              </v-btn>
            </div>
          </v-col>
        </v-row>
        
        <!-- Advanced Curve Editor -->
        <div class="mt-4">
          <h4>Complex Bezier Curve</h4>
          <div class="advanced-curve-editor">
            <canvas 
              ref="curveCanvas"
              :width="curveCanvasWidth" 
              :height="curveCanvasHeight" 
              class="curve-canvas"
              @mousedown="startCanvasDrag"
              @mousemove="onCanvasDrag"
              @mouseup="stopCanvasDrag"
              @mouseleave="stopCanvasDrag"
            ></canvas>
          </div>
          
          <!-- Curve Controls -->
          <div class="mt-4">
            <v-row>
              <v-col cols="12" sm="6">
                <h5>Control Points</h5>
                <div class="control-points-info">
                  <div v-for="(point, index) in advancedControlPoints" :key="index" class="point-info">
                    <span class="point-label">P{{ index }}:</span>
                    <span class="point-coords">({{ point.x }}, {{ point.y }})</span>
                  </div>
                </div>
              </v-col>
              <v-col cols="12" sm="6">
                <h5>Curve Analysis</h5>
                <div class="curve-metrics">
                  <div><strong>CSS:</strong> {{ advancedCssCurve }}</div>
                  <div><strong>Complexity:</strong> {{ curveComplexity }}</div>
                  <div><strong>Points:</strong> {{ advancedControlPoints.length }}</div>
                </div>
              </v-col>
            </v-row>
          </div>
          
          <!-- Animation Preview -->
          <div class="mt-4">
            <div class="animation-demo">
              <div 
                class="animated-box"
                :style="advancedAnimationStyle"
              ></div>
            </div>
            <div class="mt-2">
              <div 
                class="gradient-preview" 
                :style="{ background: gradientCSS }"
              ></div>
            </div>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';

interface ColorStop {
  id: string;
  color: string;
  position: number;
}

// Color Stops
const stops = ref<ColorStop[]>([
  { id: '1', color: '#ff0000', position: 0 },
  { id: '2', color: '#0000ff', position: 100 }
]);

// Animation
const animationPreset = ref('ease');
const isAnimating = ref(false);
const animationDuration = ref(2);

const animationPresets = [
  { title: 'Linear', value: 'linear' },
  { title: 'Ease', value: 'ease' },
  { title: 'Ease In', value: 'ease-in' },
  { title: 'Ease Out', value: 'ease-out' },
  { title: 'Ease In Out', value: 'ease-in-out' },
  { title: 'Custom', value: 'custom' }
];

// Advanced Bezier Curve Editor
const curveCanvasWidth = 400;
const curveCanvasHeight = 200;
const curveCanvas = ref<HTMLCanvasElement | null>(null);
const curveCtx = ref<CanvasRenderingContext2D | null>(null);

const curveComplexity = ref('cubic');
const complexityOptions = [
  { title: 'Quadratic (3 points)', value: 'quadratic' },
  { title: 'Cubic (4 points)', value: 'cubic' },
  { title: 'Quartic (5 points)', value: 'quartic' },
  { title: 'Quintic (6 points)', value: 'quintic' }
];

const advancedControlPoints = ref([
  { x: 50, y: 150 },
  { x: 150, y: 50 },
  { x: 250, y: 50 },
  { x: 350, y: 150 },
]);

const canvasDraggingPoint = ref<number | null>(null);

// Color Ramp Curve Editor
const rampLocked = ref(false);
const rampWidth = 300;
const rampHeight = 100;
const rampPoints = ref([
  { x: 0, y: rampHeight },
  { x: rampWidth, y: 0 }
]);
const rampDraggingIndex = ref<number | null>(null);

// Computed Properties
const gradientCSS = computed(() => {
  const sortedStops = [...stops.value].sort((a, b) => a.position - b.position);
  const stopStr = sortedStops.map(stop => `${stop.color} ${stop.position}%`).join(', ');
  return `linear-gradient(90deg, ${stopStr})`;
});

const cssCurve = computed(() => {
  return animationPreset.value;
});

const animationStyle = computed(() => ({
  transition: isAnimating.value ? `transform ${animationDuration.value}s ${cssCurve.value}` : 'transform 0s',
  transform: isAnimating.value ? 'translateX(200px)' : 'translateX(0px)',
}));

// Advanced CSS Curve
const advancedCssCurve = computed(() => {
  if (animationPreset.value === 'custom') {
    const points = advancedControlPoints.value;
    if (points.length >= 4) {
      const [p0, p1, p2, p3] = points;
      
      // Normalize to 0-1 range
      const x1 = (p1.x - 50) / 300;
      const y1 = 1 - (p1.y - 50) / 100;
      const x2 = (p2.x - 50) / 300;
      const y2 = 1 - (p2.y - 50) / 100;
      
      // Clamp values to valid range
      const clampX1 = Math.max(0, Math.min(1, x1));
      const clampY1 = Math.max(0, Math.min(1, y1));
      const clampX2 = Math.max(0, Math.min(1, x2));
      const clampY2 = Math.max(0, Math.min(1, y2));
      
      return `cubic-bezier(${clampX1.toFixed(3)}, ${clampY1.toFixed(3)}, ${clampX2.toFixed(3)}, ${clampY2.toFixed(3)})`;
    }
  }
  return animationPreset.value;
});

// Advanced Animation Style
const advancedAnimationStyle = computed(() => ({
  transition: isAnimating.value ? `transform ${animationDuration.value}s ${advancedCssCurve.value}` : 'transform 0s',
  transform: isAnimating.value ? 'translateX(200px)' : 'translateX(0px)',
}));

// Color Ramp Path
const rampPathD = computed(() => {
  if (rampPoints.value.length < 2) return '';
  
  let path = `M ${rampPoints.value[0].x} ${rampPoints.value[0].y}`;
  
  if (rampPoints.value.length === 2) {
    // Linear ramp
    path += ` L ${rampPoints.value[1].x} ${rampPoints.value[1].y}`;
  } else if (rampPoints.value.length === 3) {
    // Quadratic curve
    path += ` Q ${rampPoints.value[1].x} ${rampPoints.value[1].y} ${rampPoints.value[2].x} ${rampPoints.value[2].y}`;
  } else {
    // Cubic curve
    path += ` C ${rampPoints.value[1].x} ${rampPoints.value[1].y} ${rampPoints.value[2].x} ${rampPoints.value[2].y} ${rampPoints.value[3].x} ${rampPoints.value[3].y}`;
  }
  
  return path;
});

// Functions
function updateStopColor(index: number, event: Event) {
  const target = event.target as HTMLInputElement;
  stops.value[index].color = target.value;
}

function updateStopPosition(index: number, value: number) {
  stops.value[index].position = value;
}

function addStop() {
  const newStop: ColorStop = {
    id: Date.now().toString(),
    color: '#ffffff',
    position: 50
  };
  stops.value.push(newStop);
}

function removeStop(index: number) {
  if (stops.value.length > 2) {
    stops.value.splice(index, 1);
  }
}

function toggleAnimation() {
  isAnimating.value = !isAnimating.value;
}

function resetAnimation() {
  isAnimating.value = false;
  setTimeout(() => {
    isAnimating.value = true;
  }, 100);
}

// Color Ramp Functions
function startRampDrag(index: number, event: MouseEvent) {
  event.preventDefault();
  rampDraggingIndex.value = index;
}

function onRampDrag(event: MouseEvent) {
  if (rampDraggingIndex.value === null) return;
  
  const rect = (event.target as SVGElement).getBoundingClientRect();
  const x = Math.max(0, Math.min(rampWidth, event.clientX - rect.left));
  const y = Math.max(0, Math.min(rampHeight, event.clientY - rect.top));
  
  // Constrain endpoints
  if (rampDraggingIndex.value === 0) {
    rampPoints.value[0].x = 0;
    rampPoints.value[0].y = y;
  } else if (rampDraggingIndex.value === rampPoints.value.length - 1) {
    rampPoints.value[rampPoints.value.length - 1].x = rampWidth;
    rampPoints.value[rampPoints.value.length - 1].y = y;
  } else {
    rampPoints.value[rampDraggingIndex.value].x = x;
    rampPoints.value[rampDraggingIndex.value].y = y;
  }
  
  if (rampLocked.value) {
    applyRampCurveToStops();
  }
}

function stopRampDrag() {
  rampDraggingIndex.value = null;
}

function applyRampCurveToStops() {
  if (!rampLocked.value) return;
  
  // Sample the curve at regular intervals and update stop positions
  const numStops = stops.value.length;
  stops.value.forEach((stop, index) => {
    const t = index / (numStops - 1);
    const position = sampleRampCurve(t) * 100;
    stop.position = Math.max(0, Math.min(100, position));
  });
}

function sampleRampCurve(t: number): number {
  // Simple linear interpolation for now
  // This could be enhanced to sample actual curve points
  const startY = rampPoints.value[0].y;
  const endY = rampPoints.value[rampPoints.value.length - 1].y;
  return startY + (endY - startY) * t;
}

// Advanced Canvas Functions
function startCanvasDrag(event: MouseEvent) {
  if (!curveCanvas.value) return;
  const rect = curveCanvas.value.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  
  // Find closest control point
  advancedControlPoints.value.forEach((point, index) => {
    const dx = point.x - x;
    const dy = point.y - y;
    if (dx * dx + dy * dy < 100) { // 10px radius
      canvasDraggingPoint.value = index;
    }
  });
}

function onCanvasDrag(event: MouseEvent) {
  if (canvasDraggingPoint.value === null || !curveCanvas.value) return;
  const rect = curveCanvas.value.getBoundingClientRect();
  const x = Math.min(Math.max(0, event.clientX - rect.left), curveCanvasWidth);
  const y = Math.min(Math.max(0, event.clientY - rect.top), curveCanvasHeight);
  
  // Constrain endpoints to bottom corners
  if (canvasDraggingPoint.value === 0) {
    advancedControlPoints.value[0].x = x;
    advancedControlPoints.value[0].y = curveCanvasHeight - 50;
  } else if (canvasDraggingPoint.value === advancedControlPoints.value.length - 1) {
    advancedControlPoints.value[advancedControlPoints.value.length - 1].x = x;
    advancedControlPoints.value[advancedControlPoints.value.length - 1].y = curveCanvasHeight - 50;
  } else {
    advancedControlPoints.value[canvasDraggingPoint.value].x = x;
    advancedControlPoints.value[canvasDraggingPoint.value].y = y;
  }
  
  drawAdvancedCurve();
}

function stopCanvasDrag() {
  canvasDraggingPoint.value = null;
}

function drawAdvancedCurve() {
  if (!curveCtx.value || !curveCanvas.value) return;
  
  curveCtx.value.clearRect(0, 0, curveCanvasWidth, curveCanvasHeight);
  
  // Draw grid
  curveCtx.value.strokeStyle = '#e0e0e0';
  curveCtx.value.lineWidth = 1;
  for (let i = 0; i <= 10; i++) {
    const x = (i / 10) * curveCanvasWidth;
    const y = (i / 10) * curveCanvasHeight;
    curveCtx.value.beginPath();
    curveCtx.value.moveTo(x, 0);
    curveCtx.value.lineTo(x, curveCanvasHeight);
    curveCtx.value.stroke();
    
    curveCtx.value.beginPath();
    curveCtx.value.moveTo(0, y);
    curveCtx.value.lineTo(curveCanvasWidth, y);
    curveCtx.value.stroke();
  }
  
  // Draw control lines
  curveCtx.value.strokeStyle = '#ccc';
  curveCtx.value.lineWidth = 1;
  curveCtx.value.beginPath();
  curveCtx.value.moveTo(advancedControlPoints.value[0].x, advancedControlPoints.value[0].y);
  for (let i = 1; i < advancedControlPoints.value.length; i++) {
    curveCtx.value.lineTo(advancedControlPoints.value[i].x, advancedControlPoints.value[i].y);
  }
  curveCtx.value.stroke();
  
  // Draw Bezier curve
  curveCtx.value.strokeStyle = '#3f51b5';
  curveCtx.value.lineWidth = 3;
  curveCtx.value.beginPath();
  curveCtx.value.moveTo(advancedControlPoints.value[0].x, advancedControlPoints.value[0].y);
  
  if (advancedControlPoints.value.length >= 4) {
    curveCtx.value.bezierCurveTo(
      advancedControlPoints.value[1].x,
      advancedControlPoints.value[1].y,
      advancedControlPoints.value[2].x,
      advancedControlPoints.value[2].y,
      advancedControlPoints.value[3].x,
      advancedControlPoints.value[3].y
    );
  }
  curveCtx.value.stroke();
  
  // Draw control points
  advancedControlPoints.value.forEach((point, index) => {
    curveCtx.value!.fillStyle = index === 0 || index === advancedControlPoints.value.length - 1 ? '#4caf50' : '#ff9800';
    curveCtx.value!.beginPath();
    curveCtx.value!.arc(point.x, point.y, 6, 0, 2 * Math.PI);
    curveCtx.value!.fill();
    
    // Draw point labels
    curveCtx.value!.fillStyle = '#333';
    curveCtx.value!.font = '12px Arial';
    curveCtx.value!.fillText(`P${index}`, point.x + 10, point.y - 10);
  });
}

// Lifecycle
onMounted(() => {
  if (curveCanvas.value) {
    curveCtx.value = curveCanvas.value.getContext('2d');
    drawAdvancedCurve();
  }
});

// Watch for advanced control points changes
watch(advancedControlPoints, () => {
  drawAdvancedCurve();
}, { deep: true });
</script>

<style scoped>
.gradient-preview {
  height: 200px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.animation-demo {
  height: 100px;
  background: #f5f5f5;
  border-radius: 8px;
  position: relative;
  overflow: hidden;
}

.animated-box {
  width: 50px;
  height: 50px;
  background: #3f51b5;
  border-radius: 4px;
  position: absolute;
  top: 25px;
  left: 0;
}

.advanced-curve-editor {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  background: #fafafa;
}

.curve-canvas {
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: crosshair;
}

.control-points-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.point-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.point-label {
  font-weight: bold;
  min-width: 30px;
}

.point-coords {
  font-family: monospace;
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 4px;
}

.curve-metrics {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ramp-preview {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  background: #fafafa;
}

.ramp-svg {
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: crosshair;
}
</style>