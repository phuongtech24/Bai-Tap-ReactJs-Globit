import { makeAutoObservable, runInAction } from "mobx";
import { pagingTimeSheets, deleteTimeSheet, saveTimeSheet as saveTimeSheetApi } from "./TimeSheetService";
export default class TimeSheetStore {
    pageIndex = 1;
    pageSize = 10;
    totalElements = 0;
    keyword = "";
    projectId = "";
    timeSheetList = [];
    loading = false;

    constructor() {
        makeAutoObservable(this);
    }

    searchByPage = async () => {
        this.loading = true;
        try {
            // Lọc ra các tham số thực sự có giá trị để gửi đi
            const searchPayload = {
                pageIndex: this.pageIndex,
                pageSize: this.pageSize,
            };
            if (this.keyword) searchPayload.keyword = this.keyword;
            if (this.projectId) searchPayload.projectId = this.projectId;

            let res = await pagingTimeSheets(searchPayload);
            runInAction(() => {
                this.timeSheetList = res?.data?.content || [];
                this.totalElements = res?.data?.totalElements || 0;
                // ALERT to help user debug
                if (!this.timeSheetList || this.timeSheetList.length === 0) {
                    console.log("Dữ liệu trả về trống:", res.data);
                }
            })
        } catch (error) {
            console.error("Lỗi tải dữ liệu lên", error)
            alert("Lỗi Load TimeSheet: " + JSON.stringify(error?.response?.data || error));
        } finally {
            runInAction(() => {
                this.loading = false;
            })
        }
    }

    deleteByTimeSheetId = async (id) => {
        try {
            await deleteTimeSheet(id);
            this.searchByPage();
        } catch (error) {
            console.error("Lỗi xoá dữ liệu", error)
        }

    }

    saveTimeSheet = async (timesheet) => {
        try {
            await saveTimeSheetApi(timesheet);
            alert("Lưu TimeSheet thành công!"); // Chặn lại để báo User biết
            this.searchByPage();
        } catch (error) {
            console.error("Lỗi lưu dữ liệu", error);
            alert("Lỗi lưu TimeSheet: " + JSON.stringify(error?.response?.data || error.message));
            throw error; // Quăng lỗi ra để UI không đóng form
        }


    }

    setPageIndex = (pageIndex) => {
        this.pageIndex = pageIndex;
        this.searchByPage();
    }

    setPageSize = (pageSize) => {
        this.pageSize = pageSize;
        this.pageIndex = 1;
        this.searchByPage();
    }

    setKeyword = (keyword) => {
        this.keyword = keyword;
    }

    setProjectId = (id) => {
        this.projectId = id;
        this.pageIndex = 1;
        this.searchByPage();
    }

    handleSearch = () => {
        this.loading = true
        this.setPageIndex(1);

    }

    
}