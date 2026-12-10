// lcl-observe tracker (https://obs.lifecarelog.co.kr/t.js); absent when blocked or opted out.
interface Window {
  obs?: { track(name: string, props?: Record<string, string | number | boolean>): void }
}
