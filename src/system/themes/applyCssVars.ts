export type CssVarMap = Record<string, string>

export function applyCssVars(vars: CssVarMap, target: HTMLElement = document.documentElement) {
  for (const [k, v] of Object.entries(vars)) {
    target.style.setProperty(k, v)
  }
}



