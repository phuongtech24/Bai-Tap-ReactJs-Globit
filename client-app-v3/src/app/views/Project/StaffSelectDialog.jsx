import React, { useState, useEffect } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@material-ui/core";
import MaterialTable from "material-table";
import { observer } from "mobx-react";
import { useStore } from "../../stores";

export const StaffSelectDialog = observer(({ open, handleClose, onSelect,
    selectedStaff = [] }) => {
    const { staffStore } = useStore();

    const [selection, setSelection] = useState([]);

    useEffect(() => {
        if (open) {
            staffStore.searchByPage();
            setSelection(selectedStaff);
        }
    }, [open]);

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
            <DialogTitle>
                Chọn nhân viên tham gia dự án
            </DialogTitle>
            <DialogContent>
                <MaterialTable
                    title=""
                    columns={[
                        { title: "Mã NV", field: "code" },
                        { title: "Tên NV", field: "displayName" }
                    ]}
                    data={staffStore.staffList}
                    options={{
                        selection: true,

                        padding: "dense",
                        search: true
                    }}
                    onSelectionChange={(rows) => setSelection(rows)}
                >

                </MaterialTable>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} variant="contained">Huỷ</Button>
                <Button variant="contained" color="primary" onClick={() => {
                    onSelect(selection);
                    handleClose();
                }}>
                    Xác nhận chọn
                </Button>
            </DialogActions>
        </Dialog>
    );
}
)