import {interpolate, useCurrentFrame} from 'remotion';

type Props = {
  action: 'walk' | 'carry' | 'point' | 'hammer';
  frames: number;
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  cycles?: number;
  helmet?: boolean;
};

export function Stickman({action, frames, x, y, scale = 1, facing = 1, cycles = 1, helmet = true}: Props) {
  const frame = useCurrentFrame();
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, frames - 1)));
  const moving = action === 'walk' || action === 'carry';
  const stride = moving ? progress * cycles : 0;
  const phase = stride % 1;
  const swing = moving ? Math.cos(phase * Math.PI * 2) : 0;
  const hit = action === 'hammer' ? interpolate(progress, [0, .35, .6, .68, 1], [0, -.2, 1, 1, 0]) : 0;
  const reach = action === 'point' ? interpolate(progress, [0, .3, .8, 1], [0, 1, 1, 0]) : 0;
  const bob = moving ? -3 * Math.sin(phase * Math.PI * 2) ** 2 : 4 * hit;
  const ink = '#18232d';
  const leg = (p: number) => {
    const foot = moving ? Math.abs(p - .5) * 48 - 12 : (p === 0 ? 12 : -12);
    const lift = p > .5 ? Math.sin((p - .5) * Math.PI * 2) * 10 : 0;
    return <path d={`M0 ${-44 + bob} L${foot / 2 + 5 + lift} ${-24 - lift} L${foot} ${-4 - lift} h6`} />;
  };
  const handX = 34 + 18 * reach;
  const handY = -48 - 31 * reach + (action === 'carry' ? bob : 0);
  return (
    <svg viewBox="-60 -136 140 148" width={140 * scale} height={148 * scale}
      style={{position: 'absolute', left: x + (48 * stride * facing - 60) * scale, top: y - 136 * scale, overflow: 'visible', pointerEvents: 'none'}}>
      <g transform={`scale(${facing} 1)`} stroke={ink} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <ellipse cx="2" cy="0" rx="25" ry="4" fill="#0003" stroke="none" />
        {leg(phase)}{leg((phase + .5) % 1)}
        <g transform={`translate(0 ${bob})`}>
          <path d="M0 -44 V-86" />
          <path d={`M0 -76 l${action === 'carry' ? 9 : -12 + 10 * swing} 17 L${action === 'carry' ? 16 : -8 + 24 * swing} -46`} />
          {helmet && <path d="M-9 -80 H9 L12 -48 H-12 Z" fill="#ff922d" strokeWidth={3} />}
          {helmet && <path d="M-9 -58 H9" stroke="#fff2a1" strokeWidth={4} />}
          <g transform={`translate(${6 * hit} -99)`}>
            <circle r="16" fill="#fff8e8" strokeWidth={4} />
            <path d="M8 -1 v3" strokeWidth={4} />
            {helmet && <path d="M-18 -6 Q-17 -24 0 -24 Q16 -24 18 -6 H24 V-2 H-18 Z" fill="#ffca27" strokeWidth={3} />}
          </g>
          {action === 'walk' ? <path d={`M0 -76 l${5 - 13 * swing} 20 L${6 - 24 * swing} -43`} /> :
            <path d={`M0 -76 L${14 + 12 * reach} ${-54 - 23 * reach} L${handX} ${handY - bob}`} />}
        </g>
        {action === 'carry' && <rect x="12" y={-77 + bob} width="34" height="26" rx="2" fill="#bd8054" strokeWidth={3} />}
        {action === 'hammer' && <g transform={`translate(34 -48) rotate(${15 + 75 * hit})`}>
          <path d="M0 5 V-28" stroke="#99572f" strokeWidth={5} />
          <rect x="-10" y="-33" width="20" height="10" rx="2" fill="#81929c" strokeWidth={3} />
        </g>}
      </g>
    </svg>
  );
}
