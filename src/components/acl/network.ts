export interface Point { x: number; y: number }
export interface Edge { from: Point; to: Point; layer: number }

/** A vertical column of evenly spaced nodes, centred on `cy`. */
export const column = (x: number, cy: number, count: number, gap: number): Point[] =>
  Array.from({ length: count }, (_, i) => ({ x, y: cy + (i - (count - 1) / 2) * gap }))

/** Fully connects each layer to the next. */
export const connect = (layers: Point[][]): Edge[] =>
  layers.slice(0, -1).flatMap((nodes, layer) =>
    nodes.flatMap(from => layers[layer + 1].map(to => ({ from, to, layer }))),
  )
