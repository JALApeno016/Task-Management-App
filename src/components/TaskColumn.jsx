import TaskCard from './TaskCard';

function TaskColumn({
  title,
  tasks,
  column,
  onEdit,
  onDelete,
  onMoveToInProgress,
  onMoveToCompleted,
}) {
  return (
    <div className="task-column">
      <h2>{title}</h2>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          taskName={task.taskName}
          assignee={task.assignee}
          date={task.date}
          onEdit={column === 'completed' ? undefined : () => onEdit(task)}
          onDelete={() => onDelete(task.id, column)}
          onMoveToInProgress={
            column === 'todo' ? () => onMoveToInProgress(task) : undefined
          }
          onMoveToCompleted={
            column === 'inProgress' ? () => onMoveToCompleted(task) : undefined
          }
        />
      ))}
    </div>
  );
}

export default TaskColumn;
