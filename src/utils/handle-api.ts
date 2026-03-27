import axios from 'axios';
import React from 'react';
import { Alert } from 'react-native';

const baseURL = 'https://todo-app-express-backend-rtbt.onrender.com';

const api = axios.create({
  baseURL,
  timeout: 10000,
});

const apiErrorHandler = (operation: string, err: any) => {
  const status = err.response?.status;
  console.log(`${operation} error`, { status, message: err.message, data: err.response?.data });
  if (status === 502 || status === 503) {
    Alert.alert('Serviço indisponível', 'Backend temporariamente indisponível. Tente novamente em alguns segundos.');
  }
};

export interface TaskItem {
  _id: string;
  text: string;
}

export const getAllTasks = (setTasks: React.Dispatch<React.SetStateAction<TaskItem[]>>) => {
  console.log('getAllTasks: request', baseURL);
  api
    .get<TaskItem[]>('/')
    .then(({ data }) => {
      console.log('getAllTasks: success', data.length);
      setTasks(data);
    })
    .catch((err) => apiErrorHandler('getAllTasks', err));
};

export const addTask = (
  text: string,
  setText: React.Dispatch<React.SetStateAction<string>>,
  setTasks: React.Dispatch<React.SetStateAction<TaskItem[]>>
) => {
  console.log('addTask: request', { text });
  api
    .post('/save', { text })
    .then(() => {
      console.log('addTask: success');
      setText('');
      getAllTasks(setTasks);
    })
    .catch((err) => apiErrorHandler('addTask', err));
};

export const updateTask = (
  taskId: string,
  text: string,
  setTasks: React.Dispatch<React.SetStateAction<TaskItem[]>>,
  setText: React.Dispatch<React.SetStateAction<string>>,
  setIsUpdating: React.Dispatch<React.SetStateAction<boolean>>
) => {
  console.log('updateTask: request', { taskId, text });
  api
    .post('/update', { _id: taskId, text })
    .then(() => {
      console.log('updateTask: success');
      setText('');
      setIsUpdating(false);
      getAllTasks(setTasks);
    })
    .catch((err) => apiErrorHandler('updateTask', err));
};

export const deleteTask = (
  _id: string,
  setTasks: React.Dispatch<React.SetStateAction<TaskItem[]>>
) => {
  console.log('deleteTask: request', { _id });
  api
    .post('/delete', { _id })
    .then(() => {
      console.log('deleteTask: success');
      getAllTasks(setTasks);
    })
    .catch((err) => apiErrorHandler('deleteTask', err));
};
