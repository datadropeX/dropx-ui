'use client';

import * as React from 'react';
import { cn } from '@/registry/dropx/lib/utils';

type Board = {
  box: React.RefObject<HTMLDivElement | null>;
  nodes: React.RefObject<Map<string, HTMLElement>>;
  /** Goes up when a node arrives or leaves. */
  version: number;
  refresh: () => void;
};
const BoardContext = React.createContext<Board | null>(null);
const useBoard = (part: string) => {
  const board = React.useContext(BoardContext);
  if (!board) throw new Error(`${part} must be inside BeamGroup`);
  return board;
};

/** The area that holds the nodes and the beams. Lay the nodes out with any classes you like. */
function BeamGroup({ className, children, ...props }: React.ComponentProps<'div'>) {
  const box = React.useRef<HTMLDivElement>(null);
  const nodes = React.useRef(new Map<string, HTMLElement>());
  const [version, refresh] = React.useReducer((n: number) => n + 1, 0);
  const board = React.useMemo(() => ({ box, nodes, version, refresh }), [version]);
  return (
    <BoardContext.Provider value={board}>
      <div ref={box} data-slot="beam-group" className={cn('relative isolate', className)} {...props}>{children}</div>
    </BoardContext.Provider>
  );
}

const nodeLooks = {
  raised: 'bg-card shadow-dx-2',
  bezel: 'bg-card shadow-dx-bezel',
  brand: 'dx-brand-gradient text-brand-foreground shadow-dx-brand',
  plain: '',
};

type BeamNodeProps = Omit<React.ComponentProps<'div'>, 'id'> & {
  /** The name a Beam uses to find this node. Unique in its BeamGroup. */
  name: string;
  variant?: keyof typeof nodeLooks;
};

/** A point the beams can join. */
function BeamNode({ name, variant = 'raised', className, ...props }: BeamNodeProps) {
  const { nodes, refresh } = useBoard('BeamNode');
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const all = nodes.current;
    if (ref.current) all.set(name, ref.current);
    refresh();
    return () => {
      all.delete(name);
      refresh();
    };
  }, [name, nodes, refresh]);
  return <div ref={ref} data-slot="beam-node" className={cn('relative z-10 grid size-12 shrink-0 place-items-center rounded-2xl [&_svg]:size-5', nodeLooks[variant], className)} {...props} />;
}

const colors = { brand: 'var(--brand)', success: 'var(--success)', warning: 'var(--warning)', mono: 'var(--foreground)' };

type BeamProps = {
  /** name of the node it leaves. */
  from: string;
  /** name of the node it reaches. */
  to: string;
  /** straight, a soft bow, or a step with round corners. */
  shape?: 'straight' | 'curve' | 'step';
  /** How far a curve bows, in px. Negative bows the other way. Default 40. */
  bend?: number;
  color?: keyof typeof colors;
  /** Seconds for one trip. Default 2.4. */
  duration?: number;
  /** Seconds before the first trip. */
  delay?: number;
  /** Seconds of rest between trips. Default 0.6. */
  rest?: number;
  /** Light goes out and comes back. */
  bothWays?: boolean;
  /** Dots in place of a solid line. */
  dotted?: boolean;
  className?: string;
};

// Three strokes of different length with the same head make a tail that fades.
const tail = [
  [0.26, 0.22, 2],
  [0.15, 0.5, 2],
  [0.06, 1, 2.5],
];

function route(a: DOMRect, b: DOMRect, box: DOMRect, shape: NonNullable<BeamProps['shape']>, bend: number) {
  const [x1, y1, x2, y2] = [a.left + a.width / 2 - box.left, a.top + a.height / 2 - box.top, b.left + b.width / 2 - box.left, b.top + b.height / 2 - box.top];
  if (shape === 'curve') {
    const length = Math.hypot(x2 - x1, y2 - y1) || 1;
    // The middle of a quadratic curve sits halfway to its control point.
    const push = (bend * 2) / length;
    return `M${x1} ${y1}Q${(x1 + x2) / 2 + (y2 - y1) * push} ${(y1 + y2) / 2 - (x2 - x1) * push} ${x2} ${y2}`;
  }
  if (shape === 'step' && Math.abs(y2 - y1) > 1 && Math.abs(x2 - x1) > 1) {
    const middle = (x1 + x2) / 2;
    const r = Math.min(14, Math.abs(y2 - y1) / 2, Math.abs(x2 - x1) / 2);
    const [sx, sy] = [Math.sign(x2 - x1), Math.sign(y2 - y1)];
    return `M${x1} ${y1}H${middle - r * sx}Q${middle} ${y1} ${middle} ${y1 + r * sy}V${y2 - r * sy}Q${middle} ${y2} ${middle + r * sx} ${y2}H${x2}`;
  }
  return `M${x1} ${y1}L${x2} ${y2}`;
}

/** A line between two nodes with light running along it. It follows the nodes when the layout changes. */
function Beam({ from, to, shape = 'curve', bend = 40, color = 'brand', duration = 2.4, delay = 0, rest = 0.6, bothWays = false, dotted = false, className }: BeamProps) {
  const { box, nodes, version } = useBoard('Beam');
  const [path, setPath] = React.useState('');
  React.useLayoutEffect(() => {
    const board = box.current;
    if (!board) return;
    // Runs once at the start, then each time the board or any node changes size.
    const observer = new ResizeObserver(() => {
      const [a, b] = [nodes.current.get(from), nodes.current.get(to)];
      setPath(a && b ? route(a.getBoundingClientRect(), b.getBoundingClientRect(), board.getBoundingClientRect(), shape, bend) : '');
    });
    observer.observe(board);
    nodes.current.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [box, nodes, version, from, to, shape, bend]);
  if (!path) return null;

  const trip = duration * (bothWays ? 2 : 1) + rest;
  const there = duration / trip;
  return (
    <svg aria-hidden data-slot="beam" className={cn('pointer-events-none absolute inset-0 size-full overflow-visible', className)} fill="none" style={{ color: colors[color] }}>
      <path d={path} className="stroke-input" strokeWidth={2} strokeLinecap="round" strokeDasharray={dotted ? '0.1 7' : undefined} />
      <g className="motion-reduce:hidden" stroke="currentColor" strokeLinecap="butt" style={{ filter: 'drop-shadow(0 0 5px currentColor)' }}>
        {tail.map(([length, opacity, width]) => {
          const [start, end] = [length, length - 1 - tail[0][0]];
          return (
            <path key={length} d={path} pathLength={1} strokeWidth={width} strokeOpacity={opacity} strokeDasharray={`${length} 3`} strokeDashoffset={start}>
              <animate
                attributeName="stroke-dashoffset"
                dur={`${trip}s`}
                begin={`${delay}s`}
                repeatCount="indefinite"
                values={bothWays ? `${start};${end};${start};${start}` : `${start};${end};${end}`}
                keyTimes={bothWays ? `0;${there};${there * 2};1` : `0;${there};1`}
              />
            </path>
          );
        })}
      </g>
    </svg>
  );
}

export { BeamGroup, BeamNode, Beam };
