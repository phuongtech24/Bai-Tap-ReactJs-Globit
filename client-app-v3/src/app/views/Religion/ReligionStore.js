import { makeAutoObservable } from "mobx";
// Chú ý: Đổi tên các hàm import này nếu file ReligionService.js của bạn đặt tên khác nhé
import { pagingReligions, createReligion, editReligion, deleteReligion } from "./ReligionService";

export default class ReligionStore {
  pageIndex = 1;
  pageSize = 10;
  totalElements = 0;
  keyword = "";
  religionList = []; // Mảng chứa danh sách tôn giáo

  constructor() {
    makeAutoObservable(this);
  }

  searchByPage = async () => {
    try {
      let res = await pagingReligions({
        pageIndex: this.pageIndex,
        pageSize: this.pageSize,
        keyword: this.keyword
      });

      this.totalElements = res.data.totalElements;
      this.religionList = res.data.content;
    } catch (error) {
      console.error("Lỗi tải dữ liệu", error);
    }
  }

  deleteReligionById = async (id) => {
    try {
      await deleteReligion(id);
      this.searchByPage();
    } catch (error) {
      console.error("Lỗi xoá dữ liệu", error);
    }
  }

  saveReligion = async (religion) => {
    try {
      if (religion.id) {
        await editReligion(religion);
      } else {
        await createReligion(religion);
      }
      this.searchByPage();
    } catch (error) {
      console.error("Lỗi cập nhật dữ liệu", error);
    }
  }

  setPageIndex = (pageIndex) => {
    this.pageIndex = pageIndex;
    this.searchByPage();
  }

  setPageSize = (pageSize) => {
    this.pageSize = pageSize;
    this.setPageIndex(1);
  }

  setKeyWord = (keyword) => {
    this.keyword = keyword;
  }

  handleSearch = () => {
    this.setPageIndex(1);
  }
}