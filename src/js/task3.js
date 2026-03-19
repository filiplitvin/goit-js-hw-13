const employees = {
  Anna: 10,
  Vladyslav: 16,
  Filip: 14,
  Maksym: 13,
};

function findBestEmployee(employees) {
  let bestEmployee;
  let maxTasks = 0;

  for (const [name, tasks] of Object.entries(employees)) {
    if (tasks > maxTasks) {
      maxTasks = tasks;
      bestEmployee = name;
    }
  }
  return bestEmployee;
}

console.log(findBestEmployee(employees));
