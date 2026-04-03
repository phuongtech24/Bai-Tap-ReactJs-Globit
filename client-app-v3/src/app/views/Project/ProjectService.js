import axios from "axios";
import ConstantList from "../../appConfig";

const API_PATH = ConstantList.API_ENPOINT + "/api/project";

export const pagingProjects = (searchObject) => {
    return axios.post(API_PATH + "/search-by-page", searchObject);
};

export const getProject = (id) => {
    return axios.get(API_PATH + "/" + id);
};

export const saveProject = (obj) => {
    if (obj.id) return axios.put(API_PATH + "/" + obj.id, obj);
    return axios.post(API_PATH, obj);
};

export const deleteProject = (id) => {
    return axios.delete(API_PATH + "/" + id);
};

