
export enum GhostState {
  IDLE = 'idle',
  WALK = 'walk',
  JUMP = 'jump',
  HAPPY = 'happy',
  THINKING = 'thinking'
}

export interface Position {
  x: number;
  y: number;
}

export interface Velocity {
  vx: number;
  vy: number;
}
