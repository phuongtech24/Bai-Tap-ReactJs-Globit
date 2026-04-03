import React, { useState, useEffect } from 'react';
import { Button, Grid, TextField, TablePagination } from '@material-ui/core';
import SearchIcon from '@material-ui/icons/Search';
import Pagination from '@material-ui/lab/Pagination';
import MaterialTable from 'material-table';

// 1. IMPORT "BỘ ĐÔI PHÉP THUẬT" CỦA MOBX
import { observer } from 'mobx-react';
import { useStore } from '../../stores';
import { CountryEditorDialog } from './CountryEditorDialog';

export default observer(function CountryIndex() {
    const { countryStore } = useStore();

    const [open, setOpen] = useState(false);
    const [itemId, setItemId] = useState(null);

    useEffect(() => {
        countryStore.searchByPage();
    }, []);

    const handleAdd = () => {
        setOpen(true);
        setItemId(null);
    }

    const handleEdit = (id) => {
        setOpen(true);
        setItemId(id);
    }

    const columns = [
        { title: 'Tên quốc gia', field: 'name' },
        { title: 'Mã (Code)', field: 'code' },
        { title: 'Mô tả', field: 'description' }
    ];

    return (
        <div style={{ padding: '20px' }}>
            <Grid container spacing={2} style={{ marginBottom: '10px' }}>
                <Grid item xs={6}>
                    <Button
                        onClick={handleAdd}
                        variant="contained"
                        color="primary"
                    >Thêm mới quốc gia</Button>
                </Grid>
                {/* Đã thêm textAlign: 'right' để đẩy thanh Search sang góc phải */}
                <Grid item xs={6} style={{ textAlign: 'right' }}>
                    <TextField
                        size="small" // Thêm size small cho vừa vặn với Button
                        variant="outlined" // Thêm viền cho đẹp
                        placeholder="Tìm kiếm quốc gia..."
                        value={countryStore.keyword}
                        onChange={(e) => countryStore.setKeyWord(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                countryStore.handleSearch();
                            }
                        }}
                        style={{ width: '300px', marginRight: '10px' }}
                    />
                    <Button
                        variant="contained"
                        style={{ backgroundColor: '#00bcd4', color: 'white' }}
                        onClick={() => countryStore.handleSearch()}
                    >
                        <SearchIcon />
                    </Button>
                </Grid>
            </Grid>

            <MaterialTable
                title="Danh sách quốc gia"
                columns={columns}
                data={countryStore.countryList}
                options={{
                    search: false,
                    paging: true,
                    pageSize: countryStore.pageSize,
                    pageSizeOptions: [10, 20, 50],
                }}
                actions={[
                    {
                        icon: 'edit',
                        tooltip: 'Sửa quốc gia',
                        onClick: (event, rowData) => handleEdit(rowData.id)
                    },
                    {
                        icon: 'delete',
                        tooltip: 'Xóa',
                        onClick: (event, rowData) => {
                            if (window.confirm("Xóa nhé?")) {
                                countryStore.deleteCountryById(rowData.id);
                            }
                        }
                    }
                ]}
                components={{
                    Pagination: (props) => (
                        <TablePagination
                            {...props}
                            count={countryStore.totalElements}
                            rowsPerPage={countryStore.pageSize}
                            page={countryStore.pageIndex - 1}
                            labelRowsPerPage="Số hàng mỗi trang:"
                            onPageChange={(e, newPage) => countryStore.setPageIndex(newPage + 1)}
                            onRowsPerPageChange={(e) => {
                                countryStore.setPageSize(parseInt(e.target.value, 10));
                            }}
                            ActionsComponent={() => (
                                <Pagination
                                    style={{ marginLeft: '20px', display: 'flex', alignItems: 'center' }}
                                    color="primary"
                                    count={Math.ceil(countryStore.totalElements / countryStore.pageSize) || 1}
                                    page={countryStore.pageIndex}
                                    onChange={(event, newPage) => countryStore.setPageIndex(newPage)}
                                    showFirstButton
                                    showLastButton
                                />
                            )}
                        />
                    )
                }}
            />

            {open && (
                <CountryEditorDialog
                    open={open}
                    handleClose={() => setOpen(false)}
                    itemId={itemId}
                    loadCountries={() => countryStore.searchByPage()} // DÒNG NÀY BÂY GIỜ THỪA
                />
            )}
        </div>
    );
}); // <-- Đã xóa dấu ngoặc thừa ở đây