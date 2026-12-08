import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskColumn from './components/TaskColumn';
import useTask from './components/useTask';
import useTaskForm from './components/useTaskForm';

function getTaskColumns(tasks, inProgressTasks, completedTasks) {
  return [
    { title: 'To Do', column: 'todo', tasks },
    { title: 'In Progress', column: 'inProgress', tasks: inProgressTasks },
    { title: 'Completed', column: 'completed', tasks: completedTasks },
  ];
}

function App() {
  const {
    tasks,
    inProgressTasks,
    completedTasks,
    addTask,
    updateTask,
    deleteTask,
    moveTaskToInProgress,
    moveTaskToCompleted,
  } = useTask();

  const {
    isOpen: isTaskFormOpen,
    editingTask,
    formTask: newTask,
    openAddForm: openAddTaskForm,
    openEditForm: openEditTaskForm,
    closeForm: closeTaskForm,
    saveTask,
    handleTaskNameChange,
    handleAssigneeChange,
    handleNoteChange,
  } = useTaskForm(addTask, updateTask);

  function handleDeleteTask(taskId, column) {
    deleteTask(taskId, column);
  }

  function handleMoveToInProgress(task) {
    moveTaskToInProgress(task);
  }

  function handleMoveToCompleted(task) {
    moveTaskToCompleted(task);
  }

  return (
    <div>
      <Header />
      <button type="button" onClick={openAddTaskForm} className="primary-add">+</button>
      {isTaskFormOpen && (
        <div className="task-form-modal">
          <TaskForm 
            onAddTask={saveTask}
            submitLabel={editingTask ? 'Save' : 'Add'}
            onCancel={closeTaskForm}
            onTaskNameChange={handleTaskNameChange} 
            onAssigneeChange={handleAssigneeChange} 
            onNoteChange={handleNoteChange}
            taskName={newTask.taskName}
            assignee={newTask.assignee}
            note={newTask.note}
          />
        </div>
      )}
      <div className="task-container">
        {getTaskColumns(tasks, inProgressTasks, completedTasks).map((column) => (
          <TaskColumn
            key={column.column}
            title={column.title}
            tasks={column.tasks}
            column={column.column}
            onEdit={openEditTaskForm}
            onDelete={handleDeleteTask}
            onMoveToInProgress={handleMoveToInProgress}
            onMoveToCompleted={handleMoveToCompleted}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
