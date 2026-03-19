const employees = {
  Anna: 1100,
  Vladyslav: 1600,
  Filip: 1400,
  Maksym: 1300,
};

function countTotalSalary(employees) {
  let total = 0;

  for (const [name, salary] of Object.entries(employees)) {
    total += salary;
  }
  return total;
}

console.log(countTotalSalary(employees));
// тут використав за тим ж самим принципом що і 3-тє
