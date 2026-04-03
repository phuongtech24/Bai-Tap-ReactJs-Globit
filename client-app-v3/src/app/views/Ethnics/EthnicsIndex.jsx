import React, { useState, useEffect } from 'react';
import { Button, Grid, TextField, TablePagination } from '@material-ui/core';
import SearchIcon from '@material-ui/icons/Search';
import Pagination from '@material-ui/lab/Pagination';
import MaterialTable from 'material-table';

import { observer } from 'mobx-react';
import { useStore } from '../../stores';

export default observer(function EthnicsIndex() {
    // 1. Sửa chữ "E" thành "e" cho khớp với file stores.js
    const { ethnicsStore } = useStore();

    const [open, setOpen] = useState(false);
    const [itemId, setItemId] = useState(null);

    useEffect(() => {
        // 2. Gọi hàm lấy dữ liệu từ Store
        ethnicsStore.searchByPage();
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
        { title: 'Tên dân tộc', field: 'name' },
        { title: 'Mã dân tộc', field: 'code' },
        { title: 'Mô tả', field: 'description' }
    ];

    return (
        <div style={{ padding: '20px' }}>
            {/* Thanh công cụ: Nút Thêm và Ô Tìm kiếm */}
            <Grid container spacing={2} style={{ marginBottom: '10px' }}>
                <Grid item xs={6}>
                    <Button variant="contained" color="primary" onClick={handleAdd}>
                        Thêm dân tộc
                    </Button>
                </Grid>
                <Grid item xs={6} style={{ textAlign: 'right' }}>
                    <TextField
                        size="small"
                        variant="outlined"
                        placeholder="Tìm kiếm dân tộc..."
                        value={ethnicsStore.keyword}
                        onChange={(e) => ethnicsStore.setKeyWord(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                ethnicsStore.handleSearch();
                            }
                        }}
                        style={{ width: '300px', marginRight: '10px' }}
                    />
                    <Button
                        variant="contained"
                        style={{ backgroundColor: '#00bcd4', color: 'white' }}
                        onClick={() => ethnicsStore.handleSearch()}
                    >
                        <SearchIcon />
                    </Button>
                </Grid>
            </Grid>

            {/* BẢNG HIỂN THỊ DỮ LIỆU */}
            <MaterialTable
                title="Danh sách Dân tộc"
                columns={columns}
                // Gắn mảng dữ liệu từ Store vào đây
                data={ethnicsStore.ethnicsList}
                options={{
                    search: false,
                    paging: true,
                    pageSize: ethnicsStore.pageSize,
                    pageSizeOptions: [10, 20, 50],
                }}
                actions={[
                    {
                        icon: 'edit',
                        tooltip: 'Sửa',
                        onClick: (event, rowData) => handleEdit(rowData.id)
                    },
                    {
                        icon: 'delete',
                        tooltip: 'Xóa',
                        onClick: (event, rowData) => {
                            if (window.confirm("Xóa dân tộc này nhé?")) {
                                ethnicsStore.deleteEthnicsById(rowData.id);
                            }
                        }
                    }
                ]}
                components={{
                    Pagination: (props) => (
                        <TablePagination
                            {...props}
                            count={ethnicsStore.totalElements}
                            rowsPerPage={ethnicsStore.pageSize}
                            page={ethnicsStore.pageIndex - 1}
                            labelRowsPerPage="Số hàng mỗi trang:"
                            onPageChange={(e, newPage) => ethnicsStore.setPageIndex(newPage + 1)}
                            onRowsPerPageChange={(e) => {
                                ethnicsStore.setPageSize(parseInt(e.target.value, 10));
                            }}
                            ActionsComponent={() => (
                                <Pagination
                                    style={{ marginLeft: '20px', display: 'flex', alignItems: 'center' }}
                                    color="primary"
                                    count={Math.ceil(ethnicsStore.totalElements / ethnicsStore.pageSize) || 1}
                                    page={ethnicsStore.pageIndex}
                                    onChange={(event, newPage) => ethnicsStore.setPageIndex(newPage)}
                                    showFirstButton
                                    showLastButton
                                />
                            )}
                        />
                    )
                }}
            />
        </div>
    );
});