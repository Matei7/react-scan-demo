export function calculateQuotaPreview(quota) {
  let total = 0;
  for (let i = 0; i < 10000; i += 1) {
    total += Math.sqrt(quota * (i + 1));
  }
  return Math.round(total);
}
