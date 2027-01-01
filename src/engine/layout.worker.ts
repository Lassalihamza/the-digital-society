import { computeForceLayout } from './layout';

export interface LayoutRequest {
  adjacency: number[][];
  seed: number;
}

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<LayoutRequest>) => void) | null;
  postMessage: (message: Float32Array, transfer: Transferable[]) => void;
};

scope.onmessage = ({ data }) => {
  const positions = computeForceLayout(data.adjacency, data.seed);
  scope.postMessage(positions, [positions.buffer]);
};
