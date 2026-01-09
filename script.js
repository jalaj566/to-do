let todos = [];
const tbody = document.getElementById("todoBody");

// Task 1: Fetch todos
fetch("https://jsonplaceholder.typicode.com/todos")
  .then(res => res.json())
  .then(data => {
    todos = data.slice(0, 20); // limit for better display
    renderTodos(todos);
  });

// Task 2, 3, 4: Display todos in table with colors
function renderTodos(data) {
  tbody.innerHTML = "";
  data.forEach(todo => {
    const row = document.createElement("tr");
    row.className = todo.completed ? "completed" : "uncompleted";

    row.innerHTML = `
      <td>${todo.id}</td>
      <td>${todo.title}</td>
      <td>${todo.completed ? "Completed" : "Not Completed"}</td>
      <td>
        <button onclick="toggleStatus(${todo.id})">Toggle</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

// Task 5: Change task status
function toggleStatus(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  renderTodos(todos);
}

// Task 6: Show uncompleted tasks
function showUncompleted() {
  const uncompleted = todos.filter(todo => !todo.completed);
  renderTodos(uncompleted);
}

// Task 7: Show completed tasks
function showCompleted() {
  const completed = todos.filter(todo => todo.completed);
  renderTodos(completed);
}

// Show all tasks
function showAll() {
  renderTodos(todos);
}
