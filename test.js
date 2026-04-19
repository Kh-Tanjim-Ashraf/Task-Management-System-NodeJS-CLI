const date = new Date(2026, 3, 18);
console.log(date);
console.log(date.getMonth() - 1);

// Step 4: get today's date (no time)
const today = new Date();
const todayOnly = new Date(
  today.getFullYear(),
  today.getMonth(),
  today.getDate(),
);

console.log("today's date:", todayOnly);
console.log(date >= todayOnly);
