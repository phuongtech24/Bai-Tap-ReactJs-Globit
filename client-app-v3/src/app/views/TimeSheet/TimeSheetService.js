import axios from "axios";
import ConstantList from "../../appConfig";

// Thay đổi Endpoint từ project sang timesheet
const API_PATH = ConstantList.API_ENPOINT + "/api/timesheet";

export const pagingTimeSheets = (searchObject) => {
    return axios.post(API_PATH + "/search-by-page", searchObject);
};

export const getTimeSheet = (id) => {
    return axios.get(API_PATH + "/" + id);
};

export const saveTimeSheet = (obj) => {
    if (obj.id) {
        return axios.put(API_PATH + "/" + obj.id, obj);
    }
    return axios.post(API_PATH, obj);
};

export const deleteTimeSheet = (id) => {
    return axios.delete(API_PATH + "/" + id);
};