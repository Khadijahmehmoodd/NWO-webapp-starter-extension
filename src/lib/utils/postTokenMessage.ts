export function postTokenMessage(ultimateToken: string, ultimateRefreshToken: string) {
  window.postMessage(
    {
      type: 'o-token',
      ultimateToken,
      ultimateRefreshToken,
    },
    window.location.origin
  );
}
