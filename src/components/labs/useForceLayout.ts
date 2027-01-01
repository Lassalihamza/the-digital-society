import { useEffect, useState } from 'react';

/** Runs the force layout off the main thread; null until the first result. */
export function useForceLayout(
  adjacency: number[][],
  seed: number,
): Float32Array | null {
  const [positions, setPositions] = useState<Float32Array | null>(null);

  useEffect(() => {
    const worker = new Worker(
      new URL('../../engine/layout.worker.ts', import.meta.url),
      { type: 'module' },
    );
    worker.onmessage = (event: MessageEvent<Float32Array>) => {
      setPositions(event.data);
      worker.terminate();
    };
    worker.postMessage({ adjacency, seed });
    return () => worker.terminate();
  }, [adjacency, seed]);

  return positions;
}
