
// Simple in-memory task list
let tasks = [];
let nextId = 1;


function getTasks() {
  return tasks;
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return false;

  task.done = !task.done;
  return true;

}

function reset() {
  tasks = [];
  nextId = 1;
}

module.exports = { getTasks, reset };

