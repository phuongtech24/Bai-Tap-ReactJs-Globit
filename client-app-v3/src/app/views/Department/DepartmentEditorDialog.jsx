import React, { useState, useEffect } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Grid, InputAdornment } from "@material-ui/core";
import { Formik, Form } from "formik";
import * as Yup from "yup";

import { observer } from "mobx-react";
import { useStore } from "../../stores";
import { getDepartment } from "./DepartmentService";
import { DepartmentSelectDialog } from "./DepartmentSelectDialog";

import CustomTextField from "../../components/CustomInputs/CustomTextField";
import CustomDatePicker from "../../components/CustomInputs/CustomDatePicker";

export const DepartmentEditorDialog = observer(({ open, handleClose, itemId }) => {
    const { departmentStore } = useStore();
    const [openSelectParent, setOpenSelectParent] = useState(false);

    const [initData, setInitData] = useState({
        id: null,
        parent: null,
        name: "",
        code: "",
        description: "",
        func: "",
        industryBlock: "",
        foundedNumber: "",
        foundedDate: null,
        displayOrder: ""
    });

    useEffect(() => {
        if (itemId && open) {
            getDepartment(itemId).then((res) => {
                setInitData(res.data);
            });
        }
    }, [itemId, open]);

    const validationSchema = Yup.object({
        name: Yup.string().required("Tên không được để trống"),
        code: Yup.string().required("Mã không được để trống")
    });

    const handleSubmit = async (values) => {
        try {
            await departmentStore.saveDepartment(values);
            handleClose();
        } catch (error) {
            console.error("Lỗi khi lưu dữ liệu:", error);
        }
    };

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
            <DialogTitle style={{ backgroundColor: '#00bcd4', color: 'white' }}>
                {initData.id ? "Cập nhật Phòng ban" : "Thêm mới Phòng ban"}
            </DialogTitle>
            
            <Formik
                enableReinitialize
                initialValues={initData}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ values, setFieldValue }) => (
                    <Form>
                        <DialogContent dividers>
                            <Grid container spacing={2}>
                                {/* TRƯỜNG ĐẶC BIỆT: ĐƠN VỊ TRỰC THUỘC (PARENT) */}
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Đơn vị trực thuộc"
                                        variant="outlined"
                                        disabled 
                                        size="small"
                                        value={values.parent ? values.parent.name : ""} 
                                        InputProps={{
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <Button 
                                                        variant="contained" 
                                                        style={{ backgroundColor: '#00bcd4', color: 'white' }}
                                                        onClick={() => setOpenSelectParent(true)} 
                                                    >
                                                        Lựa chọn
                                                    </Button>
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                </Grid>

                                <Grid item xs={6}>
                                    <CustomTextField label="Mã phòng ban (*)" name="code" />
                                </Grid>
                                <Grid item xs={6}>
                                    <CustomTextField label="Tên phòng ban (*)" name="name" />
                                </Grid>
                                <Grid item xs={12}>
                                    <CustomTextField label="Mô tả" name="description" multiline rows={2} />
                                </Grid>
                                
                                <Grid item xs={6}>
                                    <CustomTextField label="Chức năng (func)" name="func" />
                                </Grid>
                                <Grid item xs={6}>
                                    <CustomTextField label="Khối ngành (industryBlock)" name="industryBlock" />
                                </Grid>
                                <Grid item xs={4}>
                                    <CustomTextField label="Số thành lập (foundedNumber)" name="foundedNumber" />
                                </Grid>
                                <Grid item xs={4}>
                                    <CustomDatePicker label="Ngày thành lập (foundedDate)" name="foundedDate" />
                                </Grid>
                                <Grid item xs={4}>
                                    <CustomTextField label="Thứ tự hiển thị (displayOrder)" name="displayOrder" type="number" />
                                </Grid>

                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={handleClose} variant="contained" style={{ backgroundColor: '#ff9800', color: 'white' }}>Hủy</Button>
                            <Button type="submit" variant="contained" color="primary">Lưu</Button>
                        </DialogActions>

                        {/* GỌI POPUP SỐ 2 RA Ở ĐÂY */}
                        {openSelectParent && (
                            <DepartmentSelectDialog
                                open={openSelectParent}
                                handleClose={() => setOpenSelectParent(false)}
                                onSelect={(selectedDepartment) => {
                                    setFieldValue("parent", selectedDepartment); 
                                }}
                            />
                        )}
                    </Form>
                )}
            </Formik>
        </Dialog>
    );
});
