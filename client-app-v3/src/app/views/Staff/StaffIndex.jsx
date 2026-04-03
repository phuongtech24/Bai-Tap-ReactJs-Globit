import React, { useState, useEffect } from 'react';
import { Button, Grid, TextField, TablePagination } from '@material-ui/core';
import SearchIcon from '@material-ui/icons/Search';
import Pagination from '@material-ui/lab/Pagination';
import MaterialTable from 'material-table';
import { observer } from 'mobx-react';
import { useStore } from '../../stores';
import StaffEditorDialog from './StaffEditorDialog'; // Lát nữa ta sẽ tạo file này

export default observer(function StaffIndex() {
    const { staffStore } = useStore();
    const [open, setOpen] = useState(false);
    const [itemId, setItemId] = useState(null);

    useEffect(() => {
        staffStore.searchByPage();
    }, []);

    const columns = [
        { title: 'Mã NV', field: 'code' },
        { title: 'Tên hiển thị', field: 'displayName' },
        { title: 'Giới tính', render: row => row.gender === 'M' ? 'Nam' : row.gender === 'F' ? 'Nữ' : 'Không rõ' },
        { title: 'SĐT', field: 'phoneNumber' },
        { title: 'Email', field: 'email' },
        { title: 'Phòng ban', render: row => row.department?.name }
    ];

    return (
        <div style={{ padding: '20px' }}>
            <Grid container spacing={2} style={{ marginBottom: '10px' }}>
                <Grid item xs={6}>
                    <Button variant="contained" color="primary" onClick={() => { setOpen(true); setItemId(null); }}>
                        Thêm mới Nhân viên
                    </Button>
                </Grid>
                <Grid item xs={6} style={{ textAlign: 'right' }}>
                    <TextField
                        size="small" variant="outlined" placeholder="Tìm kiếm..."
                        value={staffStore.keyword} onChange={(e) => staffStore.setKeyword(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') staffStore.handleSearch(); }}
                    />
                    <Button variant="contained" style={{ backgroundColor: '#00bcd4', color: 'white', marginLeft: 10 }} onClick={() => staffStore.handleSearch()}>
                        <SearchIcon />
                    </Button>
                </Grid>
            </Grid>

            <MaterialTable
                title="Danh sách Nhân viên"
                columns={columns}
                data={staffStore.staffList}
                options={{ search: false, paging: true, pageSize: staffStore.pageSize, pageSizeOptions: [10, 20, 50] }}
                actions={[
                    { icon: 'edit', tooltip: 'Sửa', onClick: (evt, row) => { setOpen(true); setItemId(row.id); } },
                    {
                        icon: 'delete', tooltip: 'Xóa', onClick: (evt, row) => {
                            if (window.confirm("Xóa nhân viên này?")) staffStore.deleteStaffById(row.id);
                        }
                    }
                ]}
                components={{
                    Pagination: (props) => (
                        <TablePagination {...props} count={staffStore.totalElements} rowsPerPage={staffStore.pageSize} page={staffStore.pageIndex - 1}
                            onPageChange={(e, newPage) => staffStore.setPageIndex(newPage + 1)}
                            onRowsPerPageChange={(e) => staffStore.setPageSize(parseInt(e.target.value, 10))}
                            ActionsComponent={() => (
                                <Pagination color="primary" count={Math.ceil(staffStore.totalElements / staffStore.pageSize) || 1} page={staffStore.pageIndex} onChange={(e, newPage) => staffStore.setPageIndex(newPage)} />
                            )}
                        />
                    )
                }}
            />
            {open && <StaffEditorDialog open={open} handleClose={() => setOpen(false)} itemId={itemId} />}
        </div>
    );
});