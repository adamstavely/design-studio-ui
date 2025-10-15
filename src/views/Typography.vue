<template>
  <v-container class="py-6">
    <!-- Header -->
    <v-row class="mb-6">
      <v-col cols="12" class="d-flex justify-space-between align-center">
        <div>
          <h1 class="text-h3 font-weight-bold">Typography Designer</h1>
          <p class="text-subtitle-1 text-grey-darken-1">Design and test typography with live preview</p>
        </div>
        <v-btn color="primary" :to="{ name: 'Home' }">Back to Landing</v-btn>
      </v-col>
    </v-row>

    <v-row>
      <!-- Controls Panel -->
      <v-col cols="12" md="4">
        <v-card class="pa-4 mb-4">
          <v-card-title>Typography Controls</v-card-title>
          <v-card-text>
            <!-- Font Family -->
            <v-select
              v-model="selectedFont"
              :items="fontOptions"
              label="Font Family"
              class="mb-4"
              @update:model-value="updatePreview"
            />
            
            <!-- Font Size -->
            <v-slider
              v-model="fontSize"
              label="Font Size"
              min="12"
              max="72"
              step="1"
              thumb-label
              class="mb-4"
              @update:model-value="updatePreview"
            />
            
            <!-- Font Weight -->
            <v-select
              v-model="fontWeight"
              :items="fontWeightOptions"
              label="Font Weight"
              class="mb-4"
              @update:model-value="updatePreview"
            />
            
            <!-- Line Height -->
            <v-slider
              v-model="lineHeight"
              label="Line Height"
              min="1"
              max="3"
              step="0.1"
              thumb-label
              class="mb-4"
              @update:model-value="updatePreview"
            />
            
            <!-- Letter Spacing -->
            <v-slider
              v-model="letterSpacing"
              label="Letter Spacing"
              min="-0.1"
              max="0.5"
              step="0.01"
              thumb-label
              class="mb-4"
              @update:model-value="updatePreview"
            />
            
            <!-- Text Color -->
            <v-color-picker
              v-model="textColor"
              mode="hex"
              class="mb-4"
              @update:model-value="updatePreview"
            />
            
            <!-- Background Color -->
            <v-color-picker
              v-model="backgroundColor"
              mode="hex"
              class="mb-4"
              @update:model-value="updatePreview"
            />
          </v-card-text>
        </v-card>

        <!-- Preset Styles -->
        <v-card class="pa-4">
          <v-card-title>Preset Styles</v-card-title>
          <v-card-text>
            <v-btn
              v-for="preset in presets"
              :key="preset.name"
              variant="outlined"
              class="ma-1"
              @click="applyPreset(preset)"
            >
              {{ preset.name }}
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>

      <!-- Preview Panel -->
      <v-col cols="12" md="8">
        <v-card class="pa-6 mb-4" :style="previewStyle">
          <v-card-title class="mb-4">Live Preview</v-card-title>
          
          <!-- Sample Text -->
          <div class="preview-text" :style="textStyle">
            <h1 :style="headingStyle">The Quick Brown Fox</h1>
            <h2 :style="headingStyle">Jumps Over The Lazy Dog</h2>
            <h3 :style="headingStyle">Typography Design Tool</h3>
            <p :style="bodyStyle">
              This is a sample paragraph to demonstrate the typography settings. 
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod 
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim 
              veniam, quis nostrud exercitation ullamco laboris.
            </p>
            <p :style="captionStyle">
              Caption text - smaller and lighter for secondary information
            </p>
          </div>
        </v-card>

        <!-- Typography Scale -->
        <v-card class="pa-6">
          <v-card-title>Typography Scale</v-card-title>
          <v-card-text>
            <div class="typography-scale">
              <div class="scale-item">
                <span class="scale-label">H1</span>
                <span class="scale-preview" :style="{ ...headingStyle, fontSize: `${fontSize * 2.5}px` }">
                  Heading 1
                </span>
              </div>
              <div class="scale-item">
                <span class="scale-label">H2</span>
                <span class="scale-preview" :style="{ ...headingStyle, fontSize: `${fontSize * 2}px` }">
                  Heading 2
                </span>
              </div>
              <div class="scale-item">
                <span class="scale-label">H3</span>
                <span class="scale-preview" :style="{ ...headingStyle, fontSize: `${fontSize * 1.5}px` }">
                  Heading 3
                </span>
              </div>
              <div class="scale-item">
                <span class="scale-label">Body</span>
                <span class="scale-preview" :style="bodyStyle">
                  Body Text
                </span>
              </div>
              <div class="scale-item">
                <span class="scale-label">Caption</span>
                <span class="scale-preview" :style="captionStyle">
                  Caption Text
                </span>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

// Font options
const fontOptions = [
  'Arial, sans-serif',
  'Helvetica, sans-serif',
  'Georgia, serif',
  'Times New Roman, serif',
  'Courier New, monospace',
  'Verdana, sans-serif',
  'Trebuchet MS, sans-serif',
  'Arial Black, sans-serif',
  'Comic Sans MS, cursive',
  'Impact, sans-serif',
  'Lucida Console, monospace',
  'Palatino, serif',
  'Garamond, serif',
  'Bookman, serif',
  'Avant Garde, sans-serif'
];

const fontWeightOptions = [
  { title: '100 - Thin', value: '100' },
  { title: '200 - Extra Light', value: '200' },
  { title: '300 - Light', value: '300' },
  { title: '400 - Normal', value: '400' },
  { title: '500 - Medium', value: '500' },
  { title: '600 - Semi Bold', value: '600' },
  { title: '700 - Bold', value: '700' },
  { title: '800 - Extra Bold', value: '800' },
  { title: '900 - Black', value: '900' }
];

// Typography settings
const selectedFont = ref('Arial, sans-serif');
const fontSize = ref(16);
const fontWeight = ref('400');
const lineHeight = ref(1.5);
const letterSpacing = ref(0);
const textColor = ref('#000000');
const backgroundColor = ref('#ffffff');

// Preset styles
const presets = [
  {
    name: 'Modern',
    settings: {
      selectedFont: 'Helvetica, sans-serif',
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 1.6,
      letterSpacing: 0,
      textColor: '#333333',
      backgroundColor: '#ffffff'
    }
  },
  {
    name: 'Classic',
    settings: {
      selectedFont: 'Times New Roman, serif',
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 1.5,
      letterSpacing: 0,
      textColor: '#000000',
      backgroundColor: '#ffffff'
    }
  },
  {
    name: 'Bold',
    settings: {
      selectedFont: 'Arial Black, sans-serif',
      fontSize: 18,
      fontWeight: '700',
      lineHeight: 1.4,
      letterSpacing: 0.05,
      textColor: '#000000',
      backgroundColor: '#ffffff'
    }
  },
  {
    name: 'Elegant',
    settings: {
      selectedFont: 'Garamond, serif',
      fontSize: 17,
      fontWeight: '400',
      lineHeight: 1.7,
      letterSpacing: 0.02,
      textColor: '#2c2c2c',
      backgroundColor: '#fafafa'
    }
  }
];

// Computed styles
const textStyle = computed(() => ({
  fontFamily: selectedFont.value,
  fontSize: `${fontSize.value}px`,
  fontWeight: fontWeight.value,
  lineHeight: lineHeight.value,
  letterSpacing: `${letterSpacing.value}em`,
  color: textColor.value
}));

const headingStyle = computed(() => ({
  ...textStyle.value,
  fontWeight: fontWeight.value === '400' ? '600' : fontWeight.value,
  marginBottom: '0.5em'
}));

const bodyStyle = computed(() => ({
  ...textStyle.value,
  marginBottom: '1em'
}));

const captionStyle = computed(() => ({
  ...textStyle.value,
  fontSize: `${fontSize.value * 0.875}px`,
  fontWeight: '300',
  opacity: 0.7
}));

const previewStyle = computed(() => ({
  backgroundColor: backgroundColor.value,
  minHeight: '400px'
}));

// Methods
const updatePreview = () => {
  // This method is called when any control changes
  // The computed properties will automatically update the preview
};

const applyPreset = (preset: typeof presets[0]) => {
  const settings = preset.settings;
  selectedFont.value = settings.selectedFont;
  fontSize.value = settings.fontSize;
  fontWeight.value = settings.fontWeight;
  lineHeight.value = settings.lineHeight;
  letterSpacing.value = settings.letterSpacing;
  textColor.value = settings.textColor;
  backgroundColor.value = settings.backgroundColor;
};
</script>

<style scoped>
.preview-text {
  line-height: 1.6;
}

.typography-scale {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.scale-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.scale-label {
  min-width: 60px;
  font-weight: 600;
  color: #666;
}

.scale-preview {
  flex: 1;
}

.v-color-picker {
  max-width: 200px;
}
</style>