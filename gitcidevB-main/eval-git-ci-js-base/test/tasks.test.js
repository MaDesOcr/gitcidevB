const { getTasks, addTask, reset } = require('../lib/tasks');

beforeEach(() => {
  reset();
});

test('initial task list is empty', () => {
  expect(getTasks()).toEqual([]);
});

test('ajout de tache', () => {
  const task = addTask('ranger ma chambre');
  expect(task).toEqual({ id: 1, name: 'ranger ma chambre', done: false });
  expect(getTasks()).toHaveLength(1);
});
