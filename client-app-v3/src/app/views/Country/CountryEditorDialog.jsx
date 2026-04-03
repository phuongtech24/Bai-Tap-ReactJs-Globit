import React, { useEffect } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Grid } from "@material-ui/core";
import { useFormik } from "formik";
import * as Yup from "yup";

// Nhập "Bộ đôi phép thuật" để móc nối với MobX
import { observer } from "mobx-react";
import { useStore } from "../../stores";

import { getCountry } from "./CountryService"; // Chỉ giữ lại getCountry để lấy dữ liệu đổ vào form khi Sửa

// 1. BỌC OBSERVER CHO DIALOG
export const CountryEditorDialog = observer(({ open, handleClose, itemId }) => {

    // 2. RÚT THẺ ATM
    const { countryStore } = useStore();

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            id: null,
            name: "",
            code: "",
            description: ""
        },

        validationSchema: Yup.object({
            name: Yup.string().required("Tên không được để trống"),
            code: Yup.string().required("Mã không được để trống").max(5, "Mã tối đa 5 ký tự")
        }),

        onSubmit: async (values) => {
            try {
                // Ném cục dữ liệu vào Store. Store sẽ tự phân biệt Thêm/Sửa và tự gọi API load lại bảng.
                await countryStore.saveCountry(values);

                // Lưu xong thì đóng cửa sổ
                handleClose();
            }
            catch (error) {
                console.error("Lỗi khi lưu dữ liệu:", error);
            }
        }
    });

    useEffect(() => {
        if (itemId && open) {
            getCountry(itemId).then((res) => {
                formik.setValues(res.data);
            });
        }
    }, [itemId, open]);

    return (
        <Dialog open={open} onClose={handleClose}>
            <DialogTitle>
                {formik.values.id ? "Cập nhật quốc gia" : "Thêm mới quốc gia"}
            </DialogTitle>
            <form onSubmit={formik.handleSubmit}>
                <DialogContent dividers>
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Tên quốc gia"
                                name="name"
                                variant="outlined"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                error={formik.touched.name && Boolean(formik.errors.name)}
                                helperText={formik.touched.name && formik.errors.name}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Mã quốc gia"
                                name="code"
                                variant="outlined"
                                value={formik.values.code}
                                onChange={formik.handleChange}
                                error={formik.touched.code && Boolean(formik.errors.code)}
                                helperText={formik.touched.code && formik.errors.code}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Mô tả"
                                name="description"
                                multiline
                                variant="outlined"
                                value={formik.values.description}
                                onChange={formik.handleChange}
                                error={formik.touched.description && Boolean(formik.errors.description)}
                                helperText={formik.touched.description && formik.errors.description}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} variant="contained">Hủy</Button>
                    <Button type="submit" variant="contained" color="primary">Lưu</Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}); 