export function calculateFocusStats(allTasks, team) {
  let focus = 0;
  let blocked = 0;
  let dueSoon = 0;

  for (let i = 0; i < allTasks.length; i += 1) {
    const task = allTasks[i];
    if (task.team === team) {
      focus += 1;
      if (task.blocked) {
        blocked += 1;
      }
      if (task.dueInDays <= 3) {
        dueSoon += 1;
      }
    }
  }

  // extra CPU work to make wasted renders visible when React Scan flags them
  let micro = 0;
  for (let j = 0; j < 6000; j += 1) {
    micro += Math.sin(j + focus) * Math.cos(blocked + j / 10);
  }

  return {
    focus,
    blocked,
    dueSoon,
    micro: micro.toFixed(3),
  };
}
