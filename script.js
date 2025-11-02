const habitInput = document.getElementById("habitInput");
const addHabitBtn = document.getElementById("addHabit");
const habitList = document.getElementById("habitList");

let habits = JSON.parse(localStorage.getItem("habits")) || [];

// Load habits on page load
window.onload = () => renderHabits();

addHabitBtn.addEventListener("click", addHabit);

function addHabit() {
  const habitText = habitInput.value.trim();
  if (habitText === "") return alert("Please enter a habit");

  const newHabit = { text: habitText, completed: false };
  habits.push(newHabit);
  habitInput.value = "";
  saveAndRender();
}

function toggleComplete(index) {
  habits[index].completed = !habits[index].completed;
  saveAndRender();
}

function deleteHabit(index) {
  habits.splice(index, 1);
  saveAndRender();
}

function saveAndRender() {
  localStorage.setItem("habits", JSON.stringify(habits));
  renderHabits();
}

function renderHabits() {
  habitList.innerHTML = "";
  habits.forEach((habit, index) => {
    const li = document.createElement("li");
    li.classList.toggle("completed", habit.completed);
    li.innerHTML = `
      <span onclick="toggleComplete(${index})">${habit.text}</span>
      <button class="delete" onclick="deleteHabit(${index})">✕</button>
    `;
    habitList.appendChild(li);
  });
}