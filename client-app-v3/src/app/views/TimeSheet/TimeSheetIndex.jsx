import React, { useState, useEffect } from 'react';
import { Grid, TextField, Button, Paper, List, ListItem, TablePagination } from '@material-ui/core';
import MaterialTable from 'material-table';
import { observer } from 'mobx-react';
import { useStore } from '../../stores';
import SearchIcon from '@material-ui/icons/Search';
import { Pagination } from '@material-ui/lab';
import TimeSheetEditorDialog from './TimeSheetEditorDialog';
const TimeSheetIndex = observer(() => {
    const { timeSheetStore, projectStore } = useStore();
    const [open, setOpen] = useState(false);

    const [itemId, setItemId] = useState(null);
    useEffect(() => {
        projectStore.searchByPage();
        timeSheetStore.searchByPage();
    }, [])

    const columns = [
        {
            title: 'Công việc',
            render: rowData => (
                <div>
                    {rowData.details && rowData.details.map((item, index) => (
                        <div key={index}>
                            - {item.workingItemTitle}
                        </div>
                    ))}
                </div>
            )
        },
        {
            title: 'Thời gian',
            render: rowData => (
                <div>
                    <div style={{ color: '#00bcd4' }}>
                        Thời gian bắt đầu: {rowData.startTime} {rowData.workingDate}
                    </div>
                    <div style={{ color: '#00bcd4' }}>
                        Thời gian kết thúc: {rowData.endTime} {rowData.workingDate}
                    </div>
                    <div style={{ color: '#00bcd4' }}>
                        Tổng thời gian: {rowData.endTime - rowData.startTime}
                    </div>
                </div>

            )
        },
        {
            title: 'Mức độ ưu tiên',
            render: (rowData) => {
                let label = "";
                let color = "default";
                switch (rowData.priority) {
                    case 1: label = 'Thấp'; color = 'inherit'; break;
                    case 2: label = 'Trung bình'; color = 'primary'; break;
                    case 3: label = 'Cao'; color = 'secondary'; break;
                    case 4: label = 'Cấp bách'; color = 'secondary'; break;
                    default: label = 'Không rõ'; color = "default"; break;
                }
                return (
                    <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        color: rowData.priority >= 3 ? 'white' : 'black',
                        backgroundColor: rowData.priority >= 3 ? '#f44336' : '#e0e0e0',
                        fontSize: '0.8rem'
                    }}

                    >
                        {label}
                    </span>
                );
            }
        },
        {
            title: 'Người thực hiện',
            render: (rowData) => (
                <div>
                    {rowData.details && rowData.details.map((item, index) => (
                        <span key={index}>
                            {item.employee.displayName || item.employee.name}
                        </span>

                    ))
                    }
                </div>
            )
        },
    ]

    return (
        <div style={{ padding: '20px' }}>
            <Grid container spacing={2}>
                <Grid item xs={3}>
                    <Paper elevation={3} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ backgroundColor: '#00bcd4', color: 'white', padding: '15px', textAlign: 'center', fontWeight: 'bold' }}>
                            Danh sách dự án:
                        </div>

                        <List component="nav" style={{ padding: 0 }}>
                            <ListItem
                                button
                                selected={timeSheetStore.projectId === ""}
                                onClick={() => timeSheetStore.setProjectId("")}
                            >
                                <div style={{ width: '100%', textAlign: 'center', color: '#ff9800', fontWeight: 'bold' }}>
                                    Tất cả
                                </div>
                            </ListItem>
                        </List>

                        <div style={{ padding: '10px' }}>
                            <TextField
                                fullWidth
                                size="small"
                                variant="standard"
                                placeholder="Nhập từ khoá"
                                value={projectStore.keyword}
                                onChange={(e) => projectStore.setKeyWord(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        projectStore.handleSearch();
                                    }
                                }}
                            >
                            </TextField>
                        </div>

                        <List style={{ overflowY: 'auto', maxHeight: '500px' }}>
                            {projectStore.projectList.map((project) => (
                                <ListItem
                                    button
                                    key={project.id}
                                    selected={project.id === timeSheetStore.projectId}
                                    onClick={() => {
                                        timeSheetStore.setProjectId(project.id);
                                    }}

                                >
                                    <div style={{
                                        width: '100%',
                                        textAlign: 'center',
                                        color: timeSheetStore.projectId === project.id ? 'white' : '#ff9800',
                                        backgroundColor: timeSheetStore.projectId === project.id ? '#ff9800' : 'transparent',
                                        padding: '5px'
                                    }}>
                                        {project.name}
                                    </div>
                                </ListItem>
                            ))}
                        </List>
                    </Paper>
                </Grid>
                <Grid item xs={9}>
                    <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'flex-end' }}>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => {
                                setItemId(null);
                                setOpen(true);
                            }}
                        >
                            Thêm mới TimeSheet
                        </Button>
                    </div>
                    <MaterialTable
                        title="Bảng sheet công việc"
                        columns={columns}
                        data={timeSheetStore.timeSheetList}
                        options={{
                            search: false,
                            paging: true,
                            pageSize: timeSheetStore.pageSize,
                            pageSizeOptions: [10, 20, 50]
                        }}
                        actions={[
                            {
                                icon: 'edit',
                                toolTip: 'Sửa',
                                onClick: (evt, row) => {
                                    setItemId(row.id);
                                    setOpen(true);
                                }
                            },
                            {
                                icon: 'delete',
                                toolTip: 'Xoá',
                                onClick: (evt, row) => {
                                    timeSheetStore.deleteByTimeSheetId(row.id);
                                }
                            }
                        ]}
                        components={{
                            Pagination: (props) => (
                                <TablePagination
                                    {...props}
                                    count={timeSheetStore.totalElements}
                                    rowsPerPage={timeSheetStore.pageSize}
                                    page={timeSheetStore.pageIndex - 1}
                                    onPageChange={(e, row) => timeSheetStore.setPageIndex(row + 1)}
                                    onRowsPerPageChange={(e) => timeSheetStore.setPageSize(parseInt(e.target.value, 10))}
                                    ActionsComponent={() => (
                                        <Pagination
                                            color="primary"
                                            count={Math.ceil(timeSheetStore.totalElements / timeSheetStore.pageSize) || 1}
                                            page={timeSheetStore.pageIndex}
                                            onChange={(e, value) => timeSheetStore.setPageIndex(value)}
                                        >

                                        </Pagination>
                                    )}

                                >

                                </TablePagination>
                            )
                        }}
                    >

                    </MaterialTable>
                </Grid>
            </Grid>

            {open && (
                <TimeSheetEditorDialog
                    open={open}
                    handleClose={() => setOpen(false)}
                    itemId={itemId}
                />
            )}
        </div>
    )
})

export default TimeSheetIndex;