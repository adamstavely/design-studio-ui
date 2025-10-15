<template>
  <v-container class="py-8">
    <!-- Header -->
    <v-row class="mb-8">
      <v-col cols="12" class="text-center">
        <h1 class="text-h2 font-weight-bold mb-4">Leonardo Design Studio</h1>
        <p class="text-h6 text-grey-darken-1">Professional design tools for color, typography, and visual design</p>
      </v-col>
    </v-row>

    <!-- Color Tools Section -->
    <v-row class="mb-6">
      <v-col cols="12">
        <h2 class="text-h4 mb-4">🎨 Color Tools</h2>
        <v-row>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">Color Comparison</v-card-title>
              <v-card-text>Compare colors and test accessibility with contrast ratios.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'ColorComparison' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">Color Harmony</v-card-title>
              <v-card-text>Generate harmonious color palettes and schemes.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'ColorHarmony' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">Pantone Picker</v-card-title>
              <v-card-text>Browse and select Pantone color standards.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'PantonePicker' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">CMYK Editor</v-card-title>
              <v-card-text>Edit colors in CMYK color space for print.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'CmykEditor' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

           <!-- Gradient Tools Section -->
           <v-row class="mb-6">
             <v-col cols="12">
               <h2 class="text-h4 mb-4">🌈 Gradient Tools</h2>
               
               <!-- Featured Ultimate Gradient Tool -->
               <v-row class="mb-4">
                 <v-col cols="12">
                   <v-card class="pa-6 h-100" outlined hover elevation="2" color="primary" variant="tonal">
                     <v-card-title class="text-h5 d-flex align-center">
                       <v-icon class="mr-2" size="large">mdi-palette-advanced</v-icon>
                       Ultimate Gradient Tool
                       <v-chip class="ml-2" color="primary" size="small">NEW</v-chip>
                     </v-card-title>
                     <v-card-text class="text-body-1">
                       The complete gradient creation suite! Combines gradient generation, color ramp curves, 
                       and Bezier animation timing in one powerful tool. Create sophisticated gradients with 
                       custom color transitions and smooth animations.
                     </v-card-text>
                     <v-card-actions>
                       <v-btn color="primary" size="large" :to="{ name: 'UltimateGradientTool' }" block>
                         <v-icon class="mr-2">mdi-rocket-launch</v-icon>
                         Launch Ultimate Tool
                       </v-btn>
                     </v-card-actions>
                   </v-card>
                 </v-col>
               </v-row>
               
               <!-- Individual Gradient Tools -->
               <v-row>
                 <v-col cols="12" sm="6" md="4" lg="3">
                   <v-card class="pa-4 h-100" outlined hover>
                     <v-card-title class="text-h6">Gradient Editor</v-card-title>
                     <v-card-text>Create and edit beautiful gradients with curve control.</v-card-text>
                     <v-card-actions>
                       <v-btn color="primary" :to="{ name: 'Gradients' }" block>Open</v-btn>
                     </v-card-actions>
                   </v-card>
                 </v-col>
                 <v-col cols="12" sm="6" md="4" lg="3">
                   <v-card class="pa-4 h-100" outlined hover>
                     <v-card-title class="text-h6">Gradient Generator</v-card-title>
                     <v-card-text>Generate gradients with AI-powered suggestions.</v-card-text>
                     <v-card-actions>
                       <v-btn color="primary" :to="{ name: 'GradientGenerator' }" block>Open</v-btn>
                     </v-card-actions>
                   </v-card>
                 </v-col>
                 <v-col cols="12" sm="6" md="4" lg="3">
                   <v-card class="pa-4 h-100" outlined hover>
                     <v-card-title class="text-h6">Bezier Interpolator</v-card-title>
                     <v-card-text>Create smooth color transitions with Bezier curves.</v-card-text>
                     <v-card-actions>
                       <v-btn color="primary" :to="{ name: 'BezierInterpolator' }" block>Open</v-btn>
                     </v-card-actions>
                   </v-card>
                 </v-col>
                 <v-col cols="12" sm="6" md="4" lg="3">
                   <v-card class="pa-4 h-100" outlined hover>
                     <v-card-title class="text-h6">Curve Editor</v-card-title>
                     <v-card-text>Fine-tune gradient curves and color stops.</v-card-text>
                     <v-card-actions>
                       <v-btn color="primary" :to="{ name: 'CurveEditor' }" block>Open</v-btn>
                     </v-card-actions>
                   </v-card>
                 </v-col>
               </v-row>
             </v-col>
           </v-row>

    <!-- Accessibility Tools Section -->
    <v-row class="mb-6">
      <v-col cols="12">
        <h2 class="text-h4 mb-4">♿ Accessibility Tools</h2>
        <v-row>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">Contrast Checker</v-card-title>
              <v-card-text>Test color contrast ratios for WCAG compliance.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'ContrastRatioChecker' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">Color Blindness Sim</v-card-title>
              <v-card-text>Simulate how colors appear to color-blind users.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'ColorBlindnessSimulator' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">Visual Stress Tester</v-card-title>
              <v-card-text>Test designs for visual stress and readability.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'VisualStressTester' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">SVG Filters</v-card-title>
              <v-card-text>Apply SVG filters for accessibility enhancements.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'SvgColorBlindFilters' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- Animation & Motion Section -->
    <v-row class="mb-6">
      <v-col cols="12">
        <h2 class="text-h4 mb-4">🎬 Animation & Motion</h2>
        <v-row>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">Motion Timeline</v-card-title>
              <v-card-text>Design motion sequences and animation timelines.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'MotionTimeline' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">Typography</v-card-title>
              <v-card-text>Design and test typography with motion effects.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'Typography' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- Professional Tools Section -->
    <v-row class="mb-6">
      <v-col cols="12">
        <h2 class="text-h4 mb-4">⚙️ Professional Tools</h2>
        <v-row>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">Theme Editor</v-card-title>
              <v-card-text>Create and manage design system themes.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'ThemeEditor' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">Data Scales</v-card-title>
              <v-card-text>Build color scales for data visualization.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'DataScales' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">Export Tokens</v-card-title>
              <v-card-text>Export design tokens for development.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'ExportTokens' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
          <v-col cols="12" sm="6" md="4" lg="3">
            <v-card class="pa-4 h-100" outlined hover>
              <v-card-title class="text-h6">Toolbox</v-card-title>
              <v-card-text>Access utilities and advanced design tools.</v-card-text>
              <v-card-actions>
                <v-btn color="primary" :to="{ name: 'Toolbox' }" block>Open</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>

    <!-- Footer -->
    <v-row>
      <v-col cols="12" class="text-center">
        <v-divider class="mb-4"></v-divider>
        <p class="text-body-2 text-grey-darken-1">
          Leonardo Design Studio - Professional design tools for modern workflows
        </p>
      </v-col>
    </v-row>
  </v-container>
</template>
<script setup>
</script>