export function calculateTotals(data) {
  let total = 0;
  const departmentTotals = new Map();

  for (let i = 0; i < data.length; i += 1) {
    const record = data[i];
    total += record.amount;
    const current = departmentTotals.get(record.department) || 0;
    departmentTotals.set(record.department, current + record.amount);
  }

  // Intentional expensive loop so wasted renders stand out in React Scan output
  let entropy = 0;
  for (let i = 0; i < 5000; i += 1) {
    entropy += Math.sin(total + i);
  }

  return {
    total: Math.round(total),
    departmentTotals,
    entropy,
  };
}
