import axios from "axios";
import ConstantList from "../../appConfig";

const API_PATH = ConstantList.API_ENPOINT + "/api/staff";

export const pagingStaff = (searchObject) => {
    return axios.post(API_PATH + "/searchByPage", searchObject);
};

export const getStaff = (id) => {
    return axios.get(API_PATH + "/" + id);
};

export const createStaff = (obj) => {
    return axios.post(API_PATH, obj);
};

export const editStaff = (obj) => {
    return axios.put(API_PATH + "/" + obj.id, obj);
};

export const deleteStaff = (id) => {
    return axios.delete(API_PATH + "/" + id);
};