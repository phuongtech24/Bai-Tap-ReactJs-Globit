import React, { useState, useEffect } from 'react';
import { Button, Grid, TextField, TablePagination } from '@material-ui/core';
import SearchIcon from '@material-ui/icons/Search';
import Pagination from '@material-ui/lab/Pagination';
import MaterialTable from 'material-table';

import { observer } from 'mobx-react';
import { useStore } from '../../stores';
import { DepartmentEditorDialog } from './DepartmentEditorDialog';

export default observer(function DepartmentIndex() {
    const { departmentStore } = useStore();

    const [open, setOpen] = useState(false);
    const [itemId, setItemId] = useState(null);

    useEffect(() => {
        departmentStore.searchByPage();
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
        { title: 'Mã phòng ban', field: 'code' },
        { title: 'Tên phòng ban', field: 'name' },
        { title: 'Trực thuộc', render: rowData => rowData.parent ? rowData.parent.name : '' },
        { title: 'Mô tả', field: 'description' }
    ];

    return (
        <div style={{ padding: '20px' }}>
            <Grid container spacing={2} style={{ marginBottom: '10px' }}>
                <Grid item xs={6}>
                    <Button variant="contained" color="primary" onClick={handleAdd}>
                        Thêm mới Phòng ban
                    </Button>
                </Grid>
                <Grid item xs={6} style={{ textAlign: 'right' }}>
                    <TextField
                        size="small"
                        variant="outlined"
                        placeholder="Tìm kiếm..."
                        value={departmentStore.keyword}
                        onChange={(e) => departmentStore.setKeyword(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') departmentStore.handleSearch();
                        }}
                        style={{ width: '300px', marginRight: '10px' }}
                    />
                    <Button
                        variant="contained"
                        style={{ backgroundColor: '#00bcd4', color: 'white' }}
                        onClick={() => departmentStore.handleSearch()}
                    >
                        <SearchIcon />
                    </Button>
                </Grid>
            </Grid>

            <MaterialTable
                title="Danh sách Phòng ban"
                columns={columns}
                data={departmentStore.departmentList}
                parentChildData={(row, rows) => rows.find(a => a.id === row.parent?.id)}
                options={{
                    search: false,
                    paging: true,
                    pageSize: departmentStore.pageSize,
                    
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
                            if (window.confirm("Xóa phòng ban này nhé?")) {
                                departmentStore.deleteDepartmentById(rowData.id);
                            }
                        }
                    }
                ]}
                components={{
                    Pagination: (props) => (
                        <TablePagination
                            {...props}
                            count={departmentStore.totalElements}
                            rowsPerPage={departmentStore.pageSize}
                            page={departmentStore.pageIndex - 1}
                            labelRowsPerPage="Số hàng mỗi trang:"
                            onPageChange={(e, newPage) => departmentStore.setPageIndex(newPage + 1)}
                            onRowsPerPageChange={(e) => {
                                departmentStore.setPageSize(parseInt(e.target.value, 10));
                            }}
                            ActionsComponent={() => (
                                <Pagination
                                    style={{ marginLeft: '20px', display: 'flex', alignItems: 'center' }}
                                    color="primary"
                                    count={Math.ceil(departmentStore.totalElements / departmentStore.pageSize) || 1}
                                    page={departmentStore.pageIndex}
                                    onChange={(event, newPage) => departmentStore.setPageIndex(newPage)}
                                    showFirstButton showLastButton
                                />
                            )}
                        />
                    )
                }}
            />

            {open && (
                <DepartmentEditorDialog
                    open={open}
                    handleClose={() => setOpen(false)}
                    itemId={itemId}
                />
            )}
        </div>
    );
});