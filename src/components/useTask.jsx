import { useState } from 'react';
import {
  initialTasks,
  initialInProgressTasks,
  initialCompletedTasks,
} from './taskData';

function useTask() {
  const [tasks, setTasks] = useState(initialTasks);
  const [inProgressTasks, setInProgressTasks] = useState(initialInProgressTasks);
  const [completedTasks, setCompletedTasks] = useState(initialCompletedTasks);

  function addTask(task) {
    setTasks((currentTasks) => [...currentTasks, {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      ...task,
    }]);
  }

  function updateTask(updatedTask) {
    setTasks((currentTasks) =>
      currentTasks.map((task) => task.id === updatedTask.id ? updatedTask : task)
    );
    setInProgressTasks((currentTasks) =>
      currentTasks.map((task) => task.id === updatedTask.id ? updatedTask : task)
    );
    setCompletedTasks((currentTasks) =>
      currentTasks.map((task) => task.id === updatedTask.id ? updatedTask : task)
    );
  }

  function deleteTask(id, column) {
    if (column === 'todo') {
      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
    } else if (column === 'inProgress') {
      setInProgressTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
    } else {
      setCompletedTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
    }
  }

  function moveTaskToInProgress(task) {
    setInProgressTasks((currentTasks) =>
      currentTasks.some((item) => item.id === task.id)
        ? currentTasks
        : [...currentTasks, task]
    );
    setTasks((currentTasks) =>
      currentTasks.filter((item) => item.id !== task.id)
    );
  }

  function moveTaskToCompleted(task) {
    setCompletedTasks((currentTasks) =>
      currentTasks.some((item) => item.id === task.id)
        ? currentTasks
        : [task, ...currentTasks]
    );
    setInProgressTasks((currentTasks) =>
      currentTasks.filter((item) => item.id !== task.id)
    );
  }

  return {
    tasks,
    inProgressTasks,
    completedTasks,
    addTask,
    updateTask,
    deleteTask,
    moveTaskToInProgress,
    moveTaskToCompleted,
  };
}

export default useTask;
