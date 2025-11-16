import apiInstance from "../axiosInstance/axiosInstance"

export const createTask = async (payload) => {
    try {
        const response = await apiInstance.post("/tasks", payload)
        return response.data
    } catch (error) {
        console.error(error);
        return error;
    }
}

export const getAllTasks = async () => {
    try {
        const response = await apiInstance.get("/tasks")
        return response.data
    } catch (error) {
        console.error(error);
        return error;
    }
}

export const getTasksByWeeks = async () => {
    try {
        const response = await apiInstance.get("/tasks/weeks")
        return response.data
    } catch (error) {
        console.error(error);
        return error;
    }
}

export const searchTasks = async (query) => {
    try {
        const response = await apiInstance.get(`/tasks/search?q=${encodeURIComponent(query)}`)
        return response.data
    } catch (error) {
        console.error(error);
        return error;
    }
}

export const updateTask = async (taskId, payload) => {
    try {
        const response = await apiInstance.put(`/tasks/${taskId}`, payload)
        return response.data
    } catch (error) {
        console.error(error);
        return error;
    }
}

export const deleteTask = async (taskId) => {
    try {
        const response = await apiInstance.delete(`/tasks/${taskId}`)
        return response.data
    } catch (error) {
        console.error(error);
        return error;
    }
}

export const updateTaskStatus = async (taskId, status) => {
    try {
        const response = await apiInstance.patch(`/tasks/${taskId}/status`, { status })
        return response.data
    } catch (error) {
        console.error(error);
        return error;
    }
}

