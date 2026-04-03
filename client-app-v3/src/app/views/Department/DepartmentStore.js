import { makeAutoObservable } from "mobx";
import { 
    pagingAllDepartments, 
    createDepartment, 
    editDepartment, 
    deleteDepartment,
    getTreeView 
} from "./DepartmentService";
export default class DepartmentStore {
  pageIndex = 1;
  pageSize = 10;
  totalElements = 0;
  keyword = "";
  departmentList = [];

  treeData = [];

  constructor() {
    makeAutoObservable(this);
  }

  searchByPage = async () => {
    try {
      let res = await pagingAllDepartments({
        pageIndex: this.pageIndex,
        pageSize: this.pageSize,
        keyword: this.keyword
      });

      this.totalElements = res.data.totalElements;
      this.departmentList = res.data.content;
    } catch (error) {
      console.error("Lỗi tải dữ liệu phòng ban", error);
    }
  }

  getTreeDepartment = async () => {
      try {
          let res = await getTreeView();
          this.treeData = res.data; 
      } catch (error) {
          console.error("Lỗi tải dữ liệu cây phòng ban", error);
      }
  }

  deleteDepartmentById = async (id) => {
    try {
      await deleteDepartment(id);
      this.searchByPage();
    } catch (error) {
      console.error("Lỗi xoá dữ liệu", error);
    }
  }

  saveDepartment = async (department) => {
    try {
      if (department.id) {
        await editDepartment(department);
      } else {
        await createDepartment(department);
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

  setKeyword = (keyword) => {
    this.keyword = keyword;
  }

  handleSearch = () => {
    this.setPageIndex(1);
  }

}
