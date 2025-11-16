import apiInstance from "../axiosInstance/axiosInstance"

export const signupUser = async (payload) => {
    try {
        const response = await apiInstance.post("/auth/signup", payload)
        return response.data
    } catch (error) {
        console.error(error);
        return error;
    }
}

export const loginUser = async (payload) => {
    try {
        const response = await apiInstance.post("/auth/login", payload);
        return response;
    } catch (error) {
        console.error(error);
        return error;
    }
};

