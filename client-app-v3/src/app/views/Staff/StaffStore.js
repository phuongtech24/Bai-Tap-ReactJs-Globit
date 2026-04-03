import { makeAutoObservable } from "mobx";
import { pagingStaff, createStaff, editStaff, deleteStaff } from "./StaffService";

export default class StaffStore {
    pageIndex = 1;
    pageSize = 10;
    totalElements = 0;
    keyword = "";
    staffList = [];

    constructor() {
        makeAutoObservable(this);
    }

    searchByPage = async () => {
        try {
            let res = await pagingStaff({
                pageIndex: this.pageIndex,
                pageSize: this.pageSize,
                keyword: this.keyword
            });
            this.totalElements = res.data.totalElements;
            this.staffList = res.data.content;
        } catch (error) {
            console.error("Lỗi tải dữ liệu", error);
        }
    }

    deleteStaffById = async (id) => {
        try {
            await deleteStaff(id);
            this.searchByPage();
        } catch (error) {
            console.error("Lỗi xoá dữ liệu", error);
        }
    }

    saveStaff = async (staff) => {
        try {
            if (staff.id) {
                await editStaff(staff);
            } else {
                await createStaff(staff);
            }
            this.searchByPage();
        } catch (error) {
            console.error("Lỗi cập nhật dữ liệu", error);
        }
    }

    setPageIndex = (pageIndex) => { this.pageIndex = pageIndex; this.searchByPage(); }
    setPageSize = (pageSize) => { this.pageSize = pageSize; this.setPageIndex(1); }
    setKeyword = (keyword) => { this.keyword = keyword; }
    handleSearch = () => { this.setPageIndex(1); }
}