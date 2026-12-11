import { useCallback, useState } from 'react';

/**
 * Bounded Undo / Redo history hook for immutable studio project snapshots.
 */
export function useHistory(initialPresent, maxDepth = 40) {
  const [state, setState] = useState(() => ({
    past: [],
    present: initialPresent,
    future: [],
  }));

  const set = useCallback(
    (nextOrUpdater, { recordHistory = true } = {}) => {
      setState((curr) => {
        const nextPresent =
          typeof nextOrUpdater === 'function' ? nextOrUpdater(curr.present) : nextOrUpdater;

        if (!recordHistory) {
          return { ...curr, present: nextPresent };
        }

        const nextPast = [...curr.past, curr.present].slice(-maxDepth);
        return {
          past: nextPast,
          present: nextPresent,
          future: [],
        };
      });
    },
    [maxDepth]
  );

  const undo = useCallback(() => {
    setState((curr) => {
      if (curr.past.length === 0) return curr;
      const previous = curr.past[curr.past.length - 1];
      return {
        past: curr.past.slice(0, -1),
        present: previous,
        future: [curr.present, ...curr.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setState((curr) => {
      if (curr.future.length === 0) return curr;
      const next = curr.future[0];
      return {
        past: [...curr.past, curr.present],
        present: next,
        future: curr.future.slice(1),
      };
    });
  }, []);

  const resetHistory = useCallback((freshPresent) => {
    setState({
      past: [],
      present: freshPresent,
      future: [],
    });
  }, []);

  return {
    state: state.present,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    set,
    undo,
    redo,
    resetHistory,
  };
}
