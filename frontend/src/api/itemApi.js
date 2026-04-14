import axios from "./axios";

export const getItems = () => axios.get("/items");
export const getItem = (id) => axios.get(`/items/${id}`);
export const createItem = (data) => axios.post("/items", data);
export const updateItem = (id, data) => axios.put(`/items/${id}`, data);
export const deleteItem = (id) => axios.delete(`/items/${id}`);
export const getStats = () => axios.get("/items/stats");