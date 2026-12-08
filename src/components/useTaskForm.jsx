import { useState } from 'react';

const emptyTask = {
  taskName: '',
  assignee: '',
  note: '',
};

function useTaskForm(addTask, updateTask) {
  const [isOpen, setIsOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formTask, setFormTask] = useState(emptyTask);

  function openAddForm() {
    setEditingTask(null);
    setFormTask(emptyTask);
    setIsOpen(true);
  }

  function openEditForm(task) {
    setEditingTask(task);
    setFormTask({
      taskName: task.taskName,
      assignee: task.assignee,
      note: task.note || '',
    });
    setIsOpen(true);
  }

  function closeForm() {
    setEditingTask(null);
    setFormTask(emptyTask);
    setIsOpen(false);
  }

  function saveTask() {
    if (!formTask.taskName.trim()) return;

    if (editingTask) {
      updateTask({
        ...editingTask,
        taskName: formTask.taskName.trim(),
        assignee: formTask.assignee.trim() || 'Unassigned',
        note: formTask.note,
      });
    } else {
      addTask({
        taskName: formTask.taskName.trim(),
        assignee: formTask.assignee.trim() || 'Unassigned',
        note: formTask.note,
      });
    }

    closeForm();
  }

  function handleTaskNameChange(event) {
    setFormTask((currentTask) => ({
      ...currentTask,
      taskName: event.target.value,
    }));
  }

  function handleAssigneeChange(event) {
    setFormTask((currentTask) => ({
      ...currentTask,
      assignee: event.target.value,
    }));
  }

  function handleNoteChange(event) {
    setFormTask((currentTask) => ({
      ...currentTask,
      note: event.target.value,
    }));
  }

  return {
    isOpen,
    editingTask,
    formTask,
    openAddForm,
    openEditForm,
    closeForm,
    saveTask,
    handleTaskNameChange,
    handleAssigneeChange,
    handleNoteChange,
  };
}

export default useTaskForm;
