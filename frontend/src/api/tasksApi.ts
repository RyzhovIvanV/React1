import axiosInstance from "./axiosInstance";
import { Task } from "../store/tasksSlice";

interface CreateTaskPayload {
  title: string;
  description: string;
}

interface UpdateTaskPayload {
  title: string;
  description: string;
}

export const getTasksRequest = async (): Promise<Task[]> => {
  const response = await axiosInstance.get<Task[]>(
    "/tasks"
  );

  return response.data;
};

export const createTaskRequest = async (
  payload: CreateTaskPayload
): Promise<Task> => {
  const response = await axiosInstance.post<Task>(
    "/tasks",
    payload
  );

  return response.data;
};

export const updateTaskRequest = async (
  id: number,
  payload: UpdateTaskPayload
): Promise<Task> => {
  const response = await axiosInstance.put<Task>(
    `/tasks/${id}`,
    payload
  );

  return response.data;
};

export const completeTaskRequest = async (
  id: number
): Promise<Task> => {
  const response = await axiosInstance.patch<Task>(
    `/tasks/${id}/complete`
  );

  return response.data;
};

export const deleteTaskRequest = async (
  id: number
): Promise<void> => {
  await axiosInstance.delete(
    `/tasks/${id}`
  );
};