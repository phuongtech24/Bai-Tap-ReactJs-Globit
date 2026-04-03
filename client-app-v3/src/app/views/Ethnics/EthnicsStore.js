import { makeAutoObservable } from "mobx";
import { pagingEthnicities, createEthnics, editEthnics, deleteEthnics } from "./EthnicsService";
export default class EthnicsStore {
  pageIndex = 1;
  pageSize = 10;
  totalElements = 0;
  keyword = "";
  ethnicsList = [];

  constructor() {
    makeAutoObservable(this);
  }

  searchByPage = async () => {
    try {
      let res = await pagingEthnicities({
        pageIndex: this.pageIndex,
        pageSize: this.pageSize,
        keyword: this.keyword

      })

      this.totalElements = res.data.totalElements;
      this.ethnicsList = res.data.content;
    } catch (error) {
      console.error("Lỗi tải dữ liệu", error)
    }
  }

  deleteEthnicsById = async (id) => {
    try {
      await deleteEthnics(id);
      this.searchByPage();
    } catch (error) {
      console.error("Lỗi xoá dữ liệu", error)
    }
  }

  saveEthnics = async (ethnics) => {
    try {
      if (ethnics.id) {
        await editEthnics(ethnics);
      }
      else {
        await createEthnics(ethnics);
      }
      this.searchByPage();
    }
    catch (error) {
      console.error("Lỗi cập nhật dữ liệu", error)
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
