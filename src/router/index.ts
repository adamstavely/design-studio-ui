import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Landing.vue'),
  },
  // Color Tools
  {
    path: '/color-comparison',
    name: 'ColorComparison',
    component: () => import('../views/ColorComparisonView.vue'),
  },
  {
    path: '/color-harmony',
    name: 'ColorHarmony',
    component: () => import('../components/ColorHarmony.vue'),
  },
  {
    path: '/pantone-picker',
    name: 'PantonePicker',
    component: () => import('../components/PantonePicker.vue'),
  },
  {
    path: '/cmyk-editor',
    name: 'CmykEditor',
    component: () => import('../components/CmykEditor.vue'),
  },
  // Gradient Tools
  {
    path: '/ultimate-gradient',
    name: 'UltimateGradientTool',
    component: () => import('../components/UltimateGradientTool.vue'),
  },
  {
    path: '/gradients',
    name: 'Gradients',
    component: () => import('../views/Gradients.vue'),
  },
  {
    path: '/gradient-generator',
    name: 'GradientGenerator',
    component: () => import('../components/GradientGenerator.vue'),
  },
  {
    path: '/bezier-interpolator',
    name: 'BezierInterpolator',
    component: () => import('../components/BezierInterpolator.vue'),
  },
  {
    path: '/curve-editor',
    name: 'CurveEditor',
    component: () => import('../components/CurveEditor.vue'),
  },
  // Accessibility Tools
  {
    path: '/contrast-checker',
    name: 'ContrastRatioChecker',
    component: () => import('../components/ContrastRatioChecker.vue'),
  },
  {
    path: '/color-blindness-sim',
    name: 'ColorBlindnessSimulator',
    component: () => import('../components/ColorBlindnessSimulator.vue'),
  },
  {
    path: '/visual-stress-tester',
    name: 'VisualStressTester',
    component: () => import('../components/VisualStressTester.vue'),
  },
  {
    path: '/svg-filters',
    name: 'SvgColorBlindFilters',
    component: () => import('../components/SvgColorBlindFilters.vue'),
  },
  // Animation & Motion
  {
    path: '/motion-timeline',
    name: 'MotionTimeline',
    component: () => import('../views/MotionTimeline.vue')
  },
  {
    path: '/typography',
    name: 'Typography',
    component: () => import('../views/Typography.vue')
  },
  // Professional Tools
  {
    path: '/theme-editor',
    name: 'ThemeEditor',
    component: () => import('../views/ThemeEditor.vue')
  },
  {
    path: '/data-scales',
    name: 'DataScales',
    component: () => import('../views/DataScales.vue')
  },
  {
    path: '/export-tokens',
    name: 'ExportTokens',
    component: () => import('../components/ExportTokens.vue')
  },
  {
    path: '/toolbox',
    name: 'Toolbox',
    component: () => import('../views/Toolbox.vue')
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;