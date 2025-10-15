declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module 'colorjs.io' {
  export class Color {
    constructor(input: string | Color)
    deltaE(color: Color, options?: { method: string }): number
    to(space: string): Color
    toString(): string
    [key: string]: any
  }
}
