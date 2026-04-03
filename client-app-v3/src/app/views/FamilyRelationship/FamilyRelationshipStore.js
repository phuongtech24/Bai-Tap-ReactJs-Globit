import { makeAutoObservable } from "mobx";
// Tương tự, kiểm tra lại tên hàm API cho khớp
import { pagingFamilyRelationship, createFamilyRelationship, editFamilyRelationship, deleteFamilyRelationship } from "./FamilyRelationshipService";

export default class FamilyRelationshipStore {
  pageIndex = 1;
  pageSize = 10;
  totalElements = 0;
  keyword = "";
  familyRelationshipList = []; // Mảng chứa danh sách quan hệ

  constructor() {
    makeAutoObservable(this);
  }

  searchByPage = async () => {
    try {
      let res = await pagingFamilyRelationship({
        pageIndex: this.pageIndex,
        pageSize: this.pageSize,
        keyword: this.keyword
      });

      this.totalElements = res.data.totalElements;
      this.familyRelationshipList = res.data.content;
    } catch (error) {
      console.error("Lỗi tải dữ liệu", error);
    }
  }

  deleteFamilyRelationshipById = async (id) => {
    try {
      await deleteFamilyRelationship(id);
      this.searchByPage();
    } catch (error) {
      console.error("Lỗi xoá dữ liệu", error);
    }
  }

  saveFamilyRelationship = async (relationship) => {
    try {
      if (relationship.id) {
        await editFamilyRelationship(relationship);
      } else {
        await createFamilyRelationship(relationship);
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