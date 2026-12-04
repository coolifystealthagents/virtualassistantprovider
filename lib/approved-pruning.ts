import approvedPaths from './approved-prune-paths.json';
const removed = new Set<string>(approvedPaths);
export function isPruned(path: string): boolean {
  return removed.has(path.replace(/\/+$/, ''));
}
