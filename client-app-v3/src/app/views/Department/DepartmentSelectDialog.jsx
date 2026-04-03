import React, { useState, useEffect } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Radio } from "@material-ui/core";
import MaterialTable from "material-table";
import { observer } from "mobx-react";
import { useStore } from "../../stores";

export const DepartmentSelectDialog = observer(({ open, handleClose, onSelect }) => {
    // 1. Rút thẻ ATM
    const { departmentStore } = useStore();
    
    // 2. State lưu dòng đang được chọn (Radio button)
    const [selectedRow, setSelectedRow] = useState(null);

    // 3. Khi mở popup thì tải lại dữ liệu cho mới nhất
    useEffect(() => {
        if (open) {
            departmentStore.searchByPage(); // Lấy danh sách phòng ban
            setSelectedRow(null); // Reset lựa chọn mỗi khi mở lại popup
        }
    }, [open]);

    // 4. Cấu hình các cột (Thêm cột Custom chứa Radio button)
    const columns = [
        {
            title: "Chọn",
            // Render ra nút Radio. Nếu id của dòng trùng với id đang chọn thì tích xanh
            render: (rowData) => (
                <Radio
                    checked={selectedRow?.id === rowData.id}
                    onChange={() => setSelectedRow(rowData)}
                    value={rowData.id}
                    color="primary"
                />
            ),
            width: "10%"
        },
        { title: "Mã", field: "code" },
        { title: "Tên phòng ban", field: "name" },
        { title: "Mô tả", field: "description" }
    ];

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
            <DialogTitle style={{ backgroundColor: '#00bcd4', color: 'white' }}>
                Lựa Chọn Phòng Ban
            </DialogTitle>
            <DialogContent dividers>
                <MaterialTable
                    title=""
                    columns={columns}
                    data={departmentStore.departmentList}
                    options={{
                        search: true, // Bật thanh tìm kiếm nhỏ trên bảng
                        paging: true,
                        pageSize: 5, // Popup thì để 5 dòng 1 trang cho gọn
                        pageSizeOptions: [5, 10, 20],
                        headerStyle: { backgroundColor: '#3f51b5', color: 'white' }, // Màu tiêu đề cột giống trong ảnh
                        
                        // Cấu hình dạng Tree (Nếu Backend trả về cây có thuộc tính parent)
                        // parentChildData: (row, rows) => rows.find(a => a.id === row.parent?.id)
                    }}
                    // UX xịn: Click vào bất kỳ đâu trên dòng đó thì nút Radio cũng được tích luôn
                    onRowClick={(evt, rowData) => setSelectedRow(rowData)} 
                />
            </DialogContent>
            <DialogActions>
                <Button 
                    onClick={handleClose} 
                    variant="contained" 
                    style={{ backgroundColor: '#ff9800', color: 'white' }} // Nút Hủy màu cam
                >
                    Hủy
                </Button>
                <Button
                    // Khi bấm Lựa chọn, ném selectedRow ra ngoài form cha
                    onClick={() => {
                        onSelect(selectedRow); 
                        handleClose(); 
                    }}
                    variant="contained"
                    style={{ backgroundColor: '#00bcd4', color: 'white' }} 
                    disabled={!selectedRow} 
                >
                    Lựa chọn
                </Button>
            </DialogActions>
        </Dialog>
    );
});
