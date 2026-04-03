import { makeAutoObservable } from "mobx";
import { pagingCountries, deleteCountry, createCountry, editCountry } from "./CountryService";
export default class CountryStore {
    countryList = [];
    pageIndex = 1;
    pageSize = 10;
    totalElements = 0;
    keyword = "";

    constructor() {
        makeAutoObservable(this);
    }

    searchByPage = async () => {
        try {
            let res = await pagingCountries({
                pageIndex: this.pageIndex,
                pageSize: this.pageSize,
                keyword: this.keyword
            });
            // FIX 1: Thêm this.
            this.totalElements = res.data.totalElements;
            this.countryList = res.data.content;
        } catch (error) {
            console.error("Lỗi tải dữ liệu", error);
        }
    }

    saveCountry = async (country) => {
        try {
            if (country.id) {
                await editCountry(country);
            } else {
                await createCountry(country);
            }

            this.searchByPage();
        } catch (error) {
            console.error("Lỗi khi lưu quốc gia", error);
        }
    }
    deleteCountryById = async (id) => {
        try {
            await deleteCountry(id);
            this.searchByPage();
        } catch (error) {
            console.error("Lỗi khi xoá ", error);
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