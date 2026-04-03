import React, { useState, useEffect } from 'react';
import { Grid, TextField, Button, Paper, List, ListItem, TablePagination } from '@material-ui/core'; 
import SearchIcon from '@material-ui/icons/Search';
import MaterialTable from 'material-table';
import { observer } from 'mobx-react';
import { useStore } from '../../stores';
import { ProjectEditorDialog } from './ProjectEditorDialog';
import { Pagination } from '@material-ui/lab';

const ProjectIndex = observer(() => {
    const { projectStore } = useStore();

    const [open, setOpen] = useState(false);

    const [itemId, setItemId] = useState(null);

    useEffect(() => {
        projectStore.searchByPage();
    }, []);

    const columns = [
        { title: 'Mã dự án', field: "code" },
        { title: 'Tên dự án', field: 'name' },
        {
            title: 'Số nhân sự tham gia',
            render: (rowData) => rowData.projectStaff ? rowData.projectStaff.length : 0
        }
    ];

    return (
        <div style={{ padding: '20px' }}>
            <Grid container spacing={2}>
                <Grid item xs={6}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={() => {
                            setOpen(true)
                            setItemId(false)
                        }}
                    >
                        Thêm mới dự án
                    </Button>
                </Grid>
                <Grid item xs={6} style={{ textAlign: 'right' }}>
                    <TextField
                        variant="outlined"
                        size="small"
                        placeholder="Tìm kiếm"
                        value={projectStore.keyword}
                        onChange={(e) => { projectStore.setKeyWord(e.target.value) }}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                projectStore.handleSearch();
                            }
                        }}
                    >
                    </TextField>
                    <Button
                        variant="contained"
                        onClick={() => projectStore.handleSearch()}
                    >
                        <SearchIcon />
                    </Button>
                </Grid>
            </Grid>
            <MaterialTable
                title="Danh sách dự án"
                columns={columns}
                data={projectStore.projectList}
                options={{
                    search: false,
                    paging: true,
                    pageSize: projectStore.pageSize,
                    pageSizeOptions: [10, 20, 50]
                }}
                actions={[
                    {
                        icon: 'edit',
                        tooltip: 'Sửa',
                        onClick: (evt, row) => {
                            setItemId(row.id);
                            setOpen(true);
                        }
                    },
                    {
                        icon: 'delete',
                        tooltip: 'Xoá',
                        onClick: (evt, row) => {
                            projectStore.deleteProjectById(row.id);
                        }
                    }
                ]}
                components={{
                    Pagination: (props) => (
                        <TablePagination
                            {...props}
                            count={projectStore.totalElements}
                            rowsPerPage={projectStore.pageSize}
                            page={projectStore.pageIndex - 1}
                            onPageChange={(e, value) => { projectStore.setPageIndex(value + 1) }}
                            onRowsPerPageChange={(e) => projectStore.setPageSize(parseInt(e.target.value, 10))}
                            ActionsComponent={() => (
                                <Pagination
                                    color="primary"
                                    count={Math.ceil(projectStore.totalElements / projectStore.pageSize) || 1}
                                    page={projectStore.pageIndex}
                                    onChange={(e, value) => projectStore.setPageIndex(value)}
                                >

                                </Pagination>
                            )}
                        >

                        </TablePagination>
                    )
                }}
            >

            </MaterialTable>
            {open && (
                <ProjectEditorDialog
                    open={open}
                    itemId={itemId}
                    handleClose={() => setOpen(false)}
                >

                </ProjectEditorDialog>
            )}
        </div>
    );
})

export default ProjectIndex;