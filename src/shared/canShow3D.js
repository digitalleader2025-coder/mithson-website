// Is the connection fast enough to fetch a 3D model without being asked?
// Chrome, Edge and Android report their speed. iPhone, Safari and Firefox do not, so there we go
// by how long this visit took to load.
export function canShow3D(connection, loadMs) {
  if (connection?.effectiveType) {
    return !connection.saveData && connection.effectiveType === '4g' && (connection.downlink ?? 10) >= 3;
  }
  return loadMs > 0 && loadMs < 2500;
}

export const fastEnoughFor3D = () =>
  canShow3D(navigator.connection, performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd ?? 0);
