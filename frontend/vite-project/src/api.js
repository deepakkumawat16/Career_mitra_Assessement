import axios from "axios";
const BASE_URL = "http://127.0.0.1:8000"
export const add = (data) => {
    return axios.post(`${BASE_URL}/students`,data);
}

export const get = () => {
    return axios.get(`${BASE_URL}/students`);
}

export const del = async (id) => {
    return await axios.delete(`${BASE_URL}/students/${id}`)
}

export const update = (id,data) => {
    return axios.put(`${BASE_URL}/students/${id}`,data)
}