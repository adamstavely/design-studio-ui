<template>
  <v-container class="py-6">
    <!-- Header -->
    <v-row class="mb-6">
      <v-col cols="12" class="d-flex justify-space-between align-center">
        <div>
          <h1 class="text-h3 font-weight-bold">Bezier Interpolator</h1>
          <p class="text-subtitle-1 text-grey-darken-1">Create smooth curves for animations, gradients, and transitions</p>
        </div>
        <v-btn color="primary" :to="{ name: 'Home' }">Back to Landing</v-btn>
      </v-col>
    </v-row>

    <v-row>
      <!-- Curve Editor -->
      <v-col cols="12" md="6">
        <v-card class="pa-4 mb-4">
          <v-card-title>Curve Editor</v-card-title>
          <v-card-text>
            <canvas
              ref="canvas"
              width="400"
              height="200"
              @mousedown="onMouseDown"
              @mouseup="() => draggingPoint = null"
              @mousemove="onDrag"
              style="border:1px solid #ccc; cursor: pointer; width: 100%; max-width: 400px;"
            ></canvas>
            <div class="mt-4 d-flex gap-2 flex-wrap">
              <v-btn @click="resetCurve">Reset Curve</v-btn>
              <v-btn @click="mirrorCurve">Mirror Curve</v-btn>
              <v-btn @click="undo" :disabled="historyIndex <= 0">Undo</v-btn>
              <v-btn @click="redo" :disabled="historyIndex >= history.length - 1">Redo</v-btn>
            </div>
            
            <!-- Export Controls -->
            <div class="mt-4">
              <h4>Export & Share</h4>
              <div class="preset-grid">
                <v-btn @click="copyCurveCSS" color="primary" size="small">Copy CSS</v-btn>
                <v-btn @click="copyCurveJS" color="primary" size="small">Copy JS Array</v-btn>
                <v-btn @click="exportSVG" color="secondary" size="small">Export SVG</v-btn>
                <v-btn @click="exportJSON" color="secondary" size="small">Export JSON</v-btn>
                <v-btn @click="shareCurve" color="success" size="small">Share Curve</v-btn>
                <v-btn @click="importCurve" color="info" size="small">Import Curve</v-btn>
              </div>
            </div>
          </v-card-text>
        </v-card>

        <!-- Preset Curves -->
        <v-card class="pa-4 mb-4">
          <v-card-title>Preset Curves</v-card-title>
          <v-card-text>
            <div class="preset-grid">
              <v-btn
                v-for="preset in presets"
                :key="preset.name"
                variant="outlined"
                class="ma-1"
                @click="applyPreset(preset)"
              >
                {{ preset.name }}
              </v-btn>
            </div>
          </v-card-text>
        </v-card>

        <!-- Precision Controls -->
        <v-card class="pa-4">
          <v-card-title>Precision Controls</v-card-title>
          <v-card-text>
            <v-select
              v-model="selectedPoint"
              :items="[
                { title: 'Point P0', value: 0 },
                { title: 'Point P1', value: 1 },
                { title: 'Point P2', value: 2 },
                { title: 'Point P3', value: 3 }
              ]"
              label="Select Point for Precision Editing"
              @update:model-value="(val) => selectPointForPrecision(val)"
              class="mb-4"
            />
            <v-row v-if="precisionMode && selectedPoint !== null">
              <v-col cols="6">
                <v-text-field
                  v-model.number="pointX"
                  label="X Position"
                  type="number"
                  min="50"
                  max="350"
                  @update:model-value="updatePrecisionPoint"
                />
              </v-col>
              <v-col cols="6">
                <v-text-field
                  v-model.number="pointY"
                  label="Y Position"
                  type="number"
                  min="50"
                  max="200"
                  @update:model-value="updatePrecisionPoint"
                />
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Live Preview -->
      <v-col cols="12" md="6">
        <!-- Animation Preview -->
        <v-card class="pa-4 mb-4">
          <v-card-title>Animation Preview</v-card-title>
          <v-card-text>
            <div class="animation-demo">
              <div 
                class="animated-box" 
                :style="animationStyle"
                :class="{ 'is-animating': isAnimating }"
              ></div>
            </div>
            <div class="mt-4">
              <v-btn @click="toggleAnimation" :color="isAnimating ? 'error' : 'primary'">
                {{ isAnimating ? 'Stop' : 'Play' }} Animation
              </v-btn>
              <v-btn @click="() => { isAnimating = false; }" class="ml-2" variant="outlined">Reset</v-btn>
              <v-btn @click="testLinearAnimation" class="ml-2" variant="outlined" color="success">Test Linear</v-btn>
            </div>
          </v-card-text>
        </v-card>

        <!-- Gradient Preview -->
        <v-card class="pa-4 mb-4">
          <v-card-title>Gradient Preview</v-card-title>
          <v-card-text>
            <div class="gradient-preview">
              <div 
                class="gradient-demo" 
                :style="gradientStyle"
              ></div>
            </div>
            <div class="mt-4">
              <v-row>
                <v-col cols="6">
                  <v-color-picker
                    v-model="gradientStartColor"
                    mode="hex"
                    label="Start Color"
                  />
                </v-col>
                <v-col cols="6">
                  <v-color-picker
                    v-model="gradientEndColor"
                    mode="hex"
                    label="End Color"
                  />
                </v-col>
              </v-row>
            </div>
          </v-card-text>
        </v-card>

        <!-- Mathematical Analysis -->
        <v-card class="pa-4 mb-4">
          <v-card-title>Mathematical Analysis</v-card-title>
          <v-card-text>
            <div class="mt-2">
              <strong>Max Velocity:</strong> {{ curveAnalysis.maxVelocity.toFixed(3) }}
            </div>
            <div class="mt-2">
              <strong>Max Acceleration:</strong> {{ curveAnalysis.maxAcceleration.toFixed(3) }}
            </div>
            <div class="mt-2">
              <strong>Curve Smoothness:</strong> 
              <v-chip 
                :color="curveAnalysis.maxAcceleration < 2 ? 'green' : curveAnalysis.maxAcceleration < 5 ? 'orange' : 'red'"
                size="small"
              >
                {{ curveAnalysis.maxAcceleration < 2 ? 'Smooth' : curveAnalysis.maxAcceleration < 5 ? 'Moderate' : 'Sharp' }}
              </v-chip>
            </div>
            <div class="mt-2">
              <strong>Motion Complexity:</strong> 
              <v-chip 
                :color="curveAnalysis.maxVelocity < 10 ? 'blue' : curveAnalysis.maxVelocity < 20 ? 'orange' : 'red'"
                size="small"
              >
                {{ curveAnalysis.maxVelocity < 10 ? 'Simple' : curveAnalysis.maxVelocity < 20 ? 'Complex' : 'Very Complex' }}
              </v-chip>
            </div>
          </v-card-text>
        </v-card>

        <!-- Curve Data -->
        <v-card class="pa-4">
          <v-card-title>Curve Data</v-card-title>
          <v-card-text>
            <v-textarea
              :model-value="curveData"
              label="Curve Values (0-1)"
              rows="4"
              readonly
            ></v-textarea>
            <div class="mt-2">
              <strong>CSS cubic-bezier:</strong> {{ cssCurve }}
            </div>
            <div class="mt-2">
              <strong>Animation Status:</strong> {{ isAnimating ? 'Playing' : 'Stopped' }}
            </div>
            <div class="mt-2">
              <strong>Control Points:</strong>
              <div class="text-caption">
                P0: ({{ controlPoints[0].x }}, {{ controlPoints[0].y }}) | 
                P1: ({{ controlPoints[1].x }}, {{ controlPoints[1].y }}) | 
                P2: ({{ controlPoints[2].x }}, {{ controlPoints[2].y }}) | 
                P3: ({{ controlPoints[3].x }}, {{ controlPoints[3].y }})
              </div>
            </div>
            <div class="mt-2">
              <strong>History:</strong> {{ historyIndex + 1 }} / {{ history.length }} states
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>


<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue';

const canvas = ref<HTMLCanvasElement | null>(null);
const ctx = ref<CanvasRenderingContext2D | null>(null);

const controlPoints = ref([
  { x: 50, y: 150 },
  { x: 150, y: 50 },
  { x: 250, y: 50 },
  { x: 350, y: 150 },
]);

const draggingPoint = ref<number | null>(null);
const isAnimating = ref(false);
const gradientStartColor = ref('#ff6b6b');
const gradientEndColor = ref('#4ecdc4');

// History management for undo/redo
const history = ref<Array<typeof controlPoints.value>>([]);
const historyIndex = ref(-1);
const maxHistorySize = 50;

// Precision controls
const precisionMode = ref(false);
const selectedPoint = ref<number | null>(null);
const pointX = ref(0);
const pointY = ref(0);

// Mathematical analysis
const curveAnalysis = computed(() => {
  const samples = [];
  const velocities = [];
  const accelerations = [];
  
  for (let i = 0; i <= 100; i++) {
    const t = i / 100;
    const y = sampleBezier(t);
    samples.push({ t, y });
    
    if (i > 0) {
      const velocity = y - samples[i - 1].y;
      velocities.push({ t, velocity });
      
      if (i > 1) {
        const acceleration = velocity - velocities[i - 2].velocity;
        accelerations.push({ t, acceleration });
      }
    }
  }
  
  return {
    samples,
    velocities,
    accelerations,
    maxVelocity: Math.max(...velocities.map(v => Math.abs(v.velocity))),
    maxAcceleration: Math.max(...accelerations.map(a => Math.abs(a.acceleration)))
  };
});

// Enhanced preset curves
const presets = [
  {
    name: 'Linear',
    points: [
      { x: 50, y: 150 },
      { x: 150, y: 150 },
      { x: 250, y: 150 },
      { x: 350, y: 150 },
    ]
  },
  {
    name: 'Ease',
    points: [
      { x: 50, y: 150 },
      { x: 150, y: 100 },
      { x: 250, y: 100 },
      { x: 350, y: 150 },
    ]
  },
  {
    name: 'Ease-in',
    points: [
      { x: 50, y: 150 },
      { x: 150, y: 180 },
      { x: 250, y: 120 },
      { x: 350, y: 150 },
    ]
  },
  {
    name: 'Ease-out',
    points: [
      { x: 50, y: 150 },
      { x: 150, y: 120 },
      { x: 250, y: 80 },
      { x: 350, y: 150 },
    ]
  },
  {
    name: 'Ease-in-out',
    points: [
      { x: 50, y: 150 },
      { x: 150, y: 180 },
      { x: 250, y: 80 },
      { x: 350, y: 150 },
    ]
  },
  {
    name: 'Bounce',
    points: [
      { x: 50, y: 150 },
      { x: 150, y: 50 },
      { x: 250, y: 80 },
      { x: 350, y: 150 },
    ]
  },
  {
    name: 'Elastic',
    points: [
      { x: 50, y: 150 },
      { x: 150, y: 30 },
      { x: 250, y: 170 },
      { x: 350, y: 150 },
    ]
  },
  {
    name: 'Overshoot',
    points: [
      { x: 50, y: 150 },
      { x: 150, y: 60 },
      { x: 250, y: 190 },
      { x: 350, y: 150 },
    ]
  },
  {
    name: 'Anticipation',
    points: [
      { x: 50, y: 150 },
      { x: 150, y: 180 },
      { x: 250, y: 40 },
      { x: 350, y: 150 },
    ]
  },
  {
    name: 'Sharp',
    points: [
      { x: 50, y: 150 },
      { x: 200, y: 150 },
      { x: 200, y: 150 },
      { x: 350, y: 150 },
    ]
  },
  {
    name: 'Smooth',
    points: [
      { x: 50, y: 150 },
      { x: 120, y: 100 },
      { x: 280, y: 100 },
      { x: 350, y: 150 },
    ]
  },
  {
    name: 'Custom 1',
    points: [
      { x: 50, y: 150 },
      { x: 100, y: 50 },
      { x: 300, y: 200 },
      { x: 350, y: 150 },
    ]
  }
];

function sampleBezier(t: number): number {
  const [p0, p1, p2, p3] = controlPoints.value;
  const y =
    Math.pow(1 - t, 3) * p0.y +
    3 * Math.pow(1 - t, 2) * t * p1.y +
    3 * (1 - t) * t * t * p2.y +
    Math.pow(t, 3) * p3.y;
  return 1 - y / 200; // Normalize to 0-1
}

// Computed properties
const curveData = computed(() => {
  const samples = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    samples.push(sampleBezier(t).toFixed(3));
  }
  return samples.join(', ');
});

const cssCurve = computed(() => {
  const [p0, p1, p2, p3] = controlPoints.value;
  
  // Simplified calculation - normalize to 0-1 range
  // Canvas: x goes from 50 to 350 (300 range), y goes from 50 to 150 (100 range)
  const x1 = (p1.x - 50) / 300;
  const y1 = 1 - (p1.y - 50) / 100; // Invert Y for CSS
  const x2 = (p2.x - 50) / 300;
  const y2 = 1 - (p2.y - 50) / 100; // Invert Y for CSS
  
  // Clamp values to valid range
  const clampX1 = Math.max(0, Math.min(1, x1));
  const clampY1 = Math.max(0, Math.min(1, y1));
  const clampX2 = Math.max(0, Math.min(1, x2));
  const clampY2 = Math.max(0, Math.min(1, y2));
  
  return `cubic-bezier(${clampX1.toFixed(3)}, ${clampY1.toFixed(3)}, ${clampX2.toFixed(3)}, ${clampY2.toFixed(3)})`;
});

const animationStyle = computed(() => ({
  transition: isAnimating.value ? `transform 2s ${cssCurve.value}` : 'transform 0s',
  transform: isAnimating.value ? 'translateX(200px)' : 'translateX(0px)',
}));

const gradientStyle = computed(() => {
  // Create a more dramatic gradient to show the curve effect
  const stops = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const curveValue = sampleBezier(t);
    const color = i % 2 === 0 ? gradientStartColor.value : gradientEndColor.value;
    stops.push(`${color} ${t * 100}%`);
  }
  return {
    background: `linear-gradient(90deg, ${stops.join(', ')})`,
  };
});

function drawCurve() {
  if (!ctx.value || !canvas.value) return;
  ctx.value.clearRect(0, 0, canvas.value.width, canvas.value.height);

  // Draw grid
  ctx.value.strokeStyle = '#f0f0f0';
  ctx.value.lineWidth = 1;
  for (let i = 0; i <= 10; i++) {
    const x = (i / 10) * 400;
    const y = (i / 10) * 200;
    ctx.value.beginPath();
    ctx.value.moveTo(x, 0);
    ctx.value.lineTo(x, 200);
    ctx.value.stroke();
    ctx.value.beginPath();
    ctx.value.moveTo(0, y);
    ctx.value.lineTo(400, y);
    ctx.value.stroke();
  }

  // Draw control lines
  ctx.value.strokeStyle = '#aaa';
  ctx.value.lineWidth = 1;
  ctx.value.beginPath();
  ctx.value.moveTo(controlPoints.value[0].x, controlPoints.value[0].y);
  for (let i = 1; i < controlPoints.value.length; i++) {
    ctx.value.lineTo(controlPoints.value[i].x, controlPoints.value[i].y);
  }
  ctx.value.stroke();

  // Draw Bezier curve
  ctx.value.strokeStyle = '#3f51b5';
  ctx.value.lineWidth = 3;
  ctx.value.beginPath();
  ctx.value.moveTo(controlPoints.value[0].x, controlPoints.value[0].y);
  ctx.value.bezierCurveTo(
    controlPoints.value[1].x,
    controlPoints.value[1].y,
    controlPoints.value[2].x,
    controlPoints.value[2].y,
    controlPoints.value[3].x,
    controlPoints.value[3].y
  );
  ctx.value.stroke();

  // Draw control points
  controlPoints.value.forEach((pt, idx) => {
    ctx.value.fillStyle = idx === 0 || idx === 3 ? '#ff4081' : '#4caf50';
    ctx.value.beginPath();
    ctx.value.arc(pt.x, pt.y, 6, 0, 2 * Math.PI);
    ctx.value.fill();
  });
}

function getMousePos(evt: MouseEvent) {
  if (!canvas.value) return { x: 0, y: 0 };
  const rect = canvas.value.getBoundingClientRect();
  return {
    x: (evt.clientX - rect.left) * (canvas.value.width / rect.width),
    y: (evt.clientY - rect.top) * (canvas.value.height / rect.height),
  };
}

function startDrag(evt: MouseEvent) {
  const pos = getMousePos(evt);
  controlPoints.value.forEach((pt, idx) => {
    const dx = pt.x - pos.x;
    const dy = pt.y - pos.y;
    if (dx * dx + dy * dy < 36) {
      draggingPoint.value = idx;
    }
  });
}

function stopDrag() {
  draggingPoint.value = null;
}

function onDrag(evt: MouseEvent) {
  if (draggingPoint.value === null) return;
  const pos = getMousePos(evt);
  const x = Math.min(Math.max(0, pos.x), 400);
  const y = Math.min(Math.max(0, pos.y), 200);
  
  if (draggingPoint.value === 0) {
    controlPoints.value[0].x = x;
    controlPoints.value[0].y = 150;
  } else if (draggingPoint.value === controlPoints.value.length - 1) {
    controlPoints.value[controlPoints.value.length - 1].x = x;
    controlPoints.value[controlPoints.value.length - 1].y = 150;
  } else {
    controlPoints.value[draggingPoint.value].x = x;
    controlPoints.value[draggingPoint.value].y = y;
  }
  drawCurve();
}

function reset() {
  controlPoints.value = [
    { x: 50, y: 150 },
    { x: 150, y: 50 },
    { x: 250, y: 50 },
    { x: 350, y: 150 },
  ];
  drawCurve();
}

function applyPreset(preset: typeof presets[0]) {
  saveToHistory();
  controlPoints.value = [...preset.points];
  drawCurve();
}

function toggleAnimation() {
  if (isAnimating.value) {
    isAnimating.value = false;
  } else {
    // Reset position first
    isAnimating.value = false;
    // Force a reflow
    setTimeout(() => {
      isAnimating.value = true;
      // Auto-stop after animation completes
      setTimeout(() => {
        isAnimating.value = false;
      }, 2100); // Slightly longer than 2s to ensure completion
    }, 50);
  }
}

function resetAnimation() {
  isAnimating.value = false;
}

function testLinearAnimation() {
  // Test with a simple linear animation to verify the system works
  isAnimating.value = false;
  setTimeout(() => {
    const originalTransition = animationStyle.value.transition;
    // Force a linear animation
    document.querySelector('.animated-box')?.style.setProperty('transition', 'transform 2s linear');
    document.querySelector('.animated-box')?.style.setProperty('transform', 'translateX(200px)');
    
    setTimeout(() => {
      document.querySelector('.animated-box')?.style.setProperty('transform', 'translateX(0px)');
      setTimeout(() => {
        document.querySelector('.animated-box')?.style.setProperty('transition', originalTransition);
      }, 2100);
    }, 100);
  }, 50);
}

// History management functions
function saveToHistory() {
  // Remove any history after current index
  history.value = history.value.slice(0, historyIndex.value + 1);
  
  // Add current state
  history.value.push(JSON.parse(JSON.stringify(controlPoints.value)));
  historyIndex.value = history.value.length - 1;
  
  // Limit history size
  if (history.value.length > maxHistorySize) {
    history.value.shift();
    historyIndex.value--;
  }
}

function undo() {
  if (historyIndex.value > 0) {
    historyIndex.value--;
    controlPoints.value = JSON.parse(JSON.stringify(history.value[historyIndex.value]));
    drawCurve();
  }
}

function redo() {
  if (historyIndex.value < history.value.length - 1) {
    historyIndex.value++;
    controlPoints.value = JSON.parse(JSON.stringify(history.value[historyIndex.value]));
    drawCurve();
  }
}

// Enhanced export functions
function copyCurveCSS() {
  navigator.clipboard.writeText(cssCurve.value);
  // You could add a toast notification here
}

function copyCurveJS() {
  const samples = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    samples.push(sampleBezier(t));
  }
  navigator.clipboard.writeText(JSON.stringify(samples));
  // You could add a toast notification here
}

function exportSVG() {
  const [p0, p1, p2, p3] = controlPoints.value;
  const svgPath = `M ${p0.x} ${p0.y} C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`;
  const svgContent = `<svg width="400" height="200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .curve { fill: none; stroke: #3f51b5; stroke-width: 3; }
      .control-line { fill: none; stroke: #aaa; stroke-width: 1; }
      .control-point { fill: #ff4081; }
      .end-point { fill: #ff4081; }
    </style>
  </defs>
  <line x1="${p0.x}" y1="${p0.y}" x2="${p1.x}" y2="${p1.y}" class="control-line"/>
  <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" class="control-line"/>
  <line x1="${p2.x}" y1="${p2.y}" x2="${p3.x}" y2="${p3.y}" class="control-line"/>
  <path d="${svgPath}" class="curve"/>
  <circle cx="${p0.x}" cy="${p0.y}" r="6" class="end-point"/>
  <circle cx="${p1.x}" cy="${p1.y}" r="6" class="control-point"/>
  <circle cx="${p2.x}" cy="${p2.y}" r="6" class="control-point"/>
  <circle cx="${p3.x}" cy="${p3.y}" r="6" class="end-point"/>
</svg>`;
  
  const blob = new Blob([svgContent], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'bezier-curve.svg';
  a.click();
  URL.revokeObjectURL(url);
}

function exportJSON() {
  const curveData = {
    controlPoints: controlPoints.value,
    cssCurve: cssCurve.value,
    samples: curveData.value.split(', ').map(Number),
    metadata: {
      created: new Date().toISOString(),
      version: '1.0'
    }
  };
  
  const blob = new Blob([JSON.stringify(curveData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'bezier-curve.json';
  a.click();
  URL.revokeObjectURL(url);
}

function shareCurve() {
  const curveData = {
    points: controlPoints.value.map(p => ({ x: p.x, y: p.y }))
  };
  const encoded = btoa(JSON.stringify(curveData));
  const url = `${window.location.origin}${window.location.pathname}#/bezier-interpolator?curve=${encoded}`;
  navigator.clipboard.writeText(url);
}

function importCurve() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          if (data.controlPoints) {
            controlPoints.value = data.controlPoints;
            saveToHistory();
            drawCurve();
          }
        } catch (error) {
          console.error('Error importing curve:', error);
        }
      };
      reader.readAsText(file);
    }
  };
  input.click();
}

function loadCurveFromURL() {
  const urlParams = new URLSearchParams(window.location.search);
  const curveParam = urlParams.get('curve');
  if (curveParam) {
    try {
      const decoded = atob(curveParam);
      const data = JSON.parse(decoded);
      if (data.points && data.points.length === 4) {
        controlPoints.value = data.points;
        saveToHistory();
        drawCurve();
      }
    } catch (error) {
      console.error('Error loading curve from URL:', error);
    }
  }
}

// Precision control functions
function selectPointForPrecision(index: number) {
  selectedPoint.value = index;
  const point = controlPoints.value[index];
  pointX.value = point.x;
  pointY.value = point.y;
  precisionMode.value = true;
}

function updatePrecisionPoint() {
  if (selectedPoint.value !== null) {
    saveToHistory();
    controlPoints.value[selectedPoint.value] = {
      x: Math.max(50, Math.min(350, pointX.value)),
      y: Math.max(50, Math.min(200, pointY.value))
    };
    drawCurve();
  }
}

function resetCurve() {
  saveToHistory();
  controlPoints.value = [
    { x: 50, y: 150 },
    { x: 150, y: 50 },
    { x: 250, y: 50 },
    { x: 350, y: 150 },
  ];
  drawCurve();
}

function mirrorCurve() {
  saveToHistory();
  const [p0, p1, p2, p3] = controlPoints.value;
  controlPoints.value = [
    { x: 400 - p3.x, y: p3.y },
    { x: 400 - p2.x, y: p2.y },
    { x: 400 - p1.x, y: p1.y },
    { x: 400 - p0.x, y: p0.y },
  ];
  drawCurve();
}

onMounted(() => {
  if (canvas.value) {
    ctx.value = canvas.value.getContext('2d');
    saveToHistory(); // Save initial state
    loadCurveFromURL(); // Load curve from URL if present
    drawCurve();
  }
});

watch(controlPoints, () => {
  drawCurve();
}, { deep: true });
</script>

<style scoped>
.preset-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.animation-demo {
  height: 100px;
  background: #f5f5f5;
  border-radius: 8px;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  padding: 0 20px;
}

.animated-box {
  width: 40px;
  height: 40px;
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.gradient-preview {
  height: 60px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  overflow: hidden;
}

.gradient-demo {
  width: 100%;
  height: 100%;
}

.v-color-picker {
  max-width: 150px;
}
</style>
