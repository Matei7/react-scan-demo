export const columns = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'blocked', title: 'Blocked' },
  { id: 'done', title: 'Done' },
];

export const teams = ['Platform', 'Growth', 'Mobile', 'Infrastructure'];
export const owners = ['Alex', 'Priya', 'Mei', 'Luis', 'Jordan', 'Sasha', 'Elliot', 'Daria'];

export const tasks = Array.from({ length: 160 }, (_, index) => {
  const status = columns[index % columns.length].id;
  const team = teams[index % teams.length];
  const owner = owners[index % owners.length];
  const dueInDays = (index * 3) % 21;
  const blocked = status === 'blocked' || (index % 17 === 0 && status !== 'done');

  return {
    id: `T-${index + 101}`,
    title: `Project track ${index % 12} capability kickoff`,
    status,
    team,
    owner,
    dueInDays,
    blocked,
    comments: Math.floor((index * 7) % 12),
  };
});

export const activityFeed = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  time: `${(8 + (index % 9)).toString().padStart(2, '0')}:00`,
  summary: `Standup sync ${index % 4 === 0 ? 'escalated' : 'updated'} ${owners[index % owners.length]}'s workstream`,
}));
