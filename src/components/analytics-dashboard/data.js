export const departments = ['Sales', 'Marketing', 'Engineering', 'Finance', 'Support'];
export const statuses = ['closed', 'open', 'in-review'];

export const transactions = Array.from({ length: 800 }, (_, index) => ({
  id: index + 1,
  department: departments[index % departments.length],
  owner: `Agent ${index % 32}`,
  amount: (index * 57) % 7500,
  status: statuses[index % statuses.length],
}));

export const activityLog = Array.from({ length: 40 }, (_, index) => ({
  id: index,
  description: `Workflow automation #${index + 1} recalculated metrics`,
}));
