export type AnimPhase = 'intro-burst' | 'intro-build' | 'active' | 'done' | 'skipped' | 'reduced';
export type AnimSpeed = 1 | 2;

export interface ActiveLayerBox {
  id: string;
  el: HTMLElement;
  startedAt: number;
  durationMs: number;
}

export interface EngineMutableState {
  phase: AnimPhase;
  introStartedAt: number;
  introPhaseMs: number;
  speed: AnimSpeed;
  activeLayers: Map<string, ActiveLayerBox>;
  smileyMode: boolean;
  smileyAnchor: { x: number; y: number } | null;
  pointer: { x: number; y: number; active: boolean };
  cursorCount: number;
}
