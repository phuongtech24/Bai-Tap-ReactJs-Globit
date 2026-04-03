import { makeAutoObservable, runInAction } from "mobx";
import { pagingProjects, getProject, saveProject, deleteProject } from "./ProjectService"

export default class ProjectStore {
    pageIndex = 1;
    pageSize = 10;
    totalElements = 0;
    keyword = "";
    projectList = [];
    loading = false;

    constructor() {
        makeAutoObservable(this);
    }

    searchByPage = async () => {
        this.loading = true;   

        try {
            let res = await pagingProjects({
                pageIndex: this.pageIndex,
                pageSize: this.pageSize,
                keyword: this.keyword
            })

            runInAction(() => {
                this.projectList = res?.data?.content || [];
                this.totalElements = res?.data?.totalElements || 0;
            })
        } catch (error) {
            console.error("Lỗi tải dữ liệu lên", error)
        } finally {
            runInAction(() => {
                this.loading = false; 
            });
        }
    }

    deleteProjectById = async (id) => {
        try {
            await deleteProject(id);
            this.searchByPage();
        } catch (error) {
            console.error("Lỗi xoá dữ liệu", error)
        }
    }

    saveProject = async (project) => {
        try {

            await saveProject(project);
            this.searchByPage();
        } catch (error) {
            console.error("Lỗi lưu dữ liệu", error)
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

    setKeyWord = (keyword) => {
        this.keyword = keyword;
    }

    handleSearch = () => {
        this.loading = true
        this.setPageIndex(1);
    }
}