import React, { useState, useEffect } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Grid, Select, MenuItem, InputLabel, FormControl, IconButton, Tooltip } from "@material-ui/core";
import { Autocomplete } from "@material-ui/lab";
import DeleteIcon from "@material-ui/icons/Delete";
// Dùng Component Formik và FieldArray thay vì hook useFormik để xử lý mảng dễ hơn
import { Formik, Form, FieldArray } from "formik";
import * as Yup from "yup";
import { observer } from "mobx-react";
import { useStore } from "../../stores";
import { getStaff } from "./StaffService";
import CustomTextField from "../../components/CustomInputs/CustomTextField";
import CustomSelect from "../../components/CustomInputs/CustomSelect";
import CustomDatePicker from "../../components/CustomInputs/CustomDatePicker";

const StaffEditorDialog = observer(({ open, handleClose, itemId }) => {
    // Gọi TẤT CẢ các kho ra để lấy dữ liệu cho Combobox
    const { staffStore, departmentStore, ethnicsStore, religionStore, countryStore, familyRelationshipStore } = useStore();

    const [initData, setInitData] = useState({
        id: null, code: "", firstName: "", lastName: "", displayName: "", gender: "U",
        birthDate: "", birthPlace: "", permanentResidence: "", currentResidence: "",
        email: "", phoneNumber: "", idNumber: "",
        nationality: null, ethnics: null, religion: null, department: null,
        familyRelationships: [] // Mảng thân nhân ban đầu rỗng
    });

    // Khi vừa mở form, lấy dữ liệu của tất cả các danh mục để nhét vào Autocomplete
    useEffect(() => {
        if (open) {
            departmentStore.searchByPage();
            ethnicsStore.searchByPage();
            religionStore.searchByPage();
            countryStore.searchByPage();
            familyRelationshipStore.searchByPage(); // Lấy list quan hệ (Bố, Mẹ, Vợ...)

            // Nếu là chế độ sửa, lấy dữ liệu nhân viên cũ đắp vào
            if (itemId) {
                getStaff(itemId).then((res) => {
                    setInitData(res.data);
                });
            }
        }
    }, [itemId, open]);

    const schema = Yup.object({
        code: Yup.string().required("Mã không được để trống"),
        lastName: Yup.string().required("Họ không được để trống"),
        firstName: Yup.string().required("Tên không được để trống")
    });

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
            <DialogTitle style={{ backgroundColor: '#00bcd4', color: 'white' }}>
                {itemId ? "Cập nhật Nhân viên" : "Thêm mới Nhân viên"}
            </DialogTitle>

            <Formik
                enableReinitialize
                initialValues={initData}
                validationSchema={schema}
                onSubmit={async (values) => {
                    await staffStore.saveStaff(values);
                    handleClose();
                }}
            >
                {/* Formik truyền xuống một đống công cụ (values, handleChange...) */}
                {({ values, handleChange, setFieldValue, errors, touched }) => (
                    <Form>
                        <DialogContent dividers>
                            <Grid container spacing={2}>
                                {/* --- PHẦN 1: THÔNG TIN CƠ BẢN --- */}
                                <Grid item xs={3}>
                                    <CustomTextField label="Mã nhân viên (*)" name="code" />
                                </Grid>
                                <Grid item xs={3}>
                                    <CustomTextField label="Họ (*)" name="lastName"
                                        onChange={(e) => {
                                            handleChange(e);
                                            setFieldValue("displayName", e.target.value + " " + values.firstName);
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={3}>
                                    <CustomTextField label="Tên (*)" name="firstName"
                                        onChange={(e) => {
                                            handleChange(e);
                                            setFieldValue("displayName", values.lastName + " " + e.target.value);
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={3}>
                                    <CustomTextField label="Tên hiển thị" name="displayName" disabled />
                                </Grid>

                                {/* --- PHẦN 2: COMBOBOX GIỚI TÍNH & NGÀY THÁNG --- */}
                                <Grid item xs={3}>
                                    <CustomSelect 
                                        name="gender" 
                                        label="Giới tính" 
                                        options={[{id: "M", name: "Nam"}, {id: "F", name: "Nữ"}, {id: "U", name: "Không rõ"}]} 
                                    />
                                </Grid>
                                <Grid item xs={3}>
                                    <CustomDatePicker label="Ngày sinh" name="birthDate" />
                                </Grid>
                                <Grid item xs={3}>
                                    <CustomTextField label="Số CMND/CCCD" name="idNumber" />
                                </Grid>
                                <Grid item xs={3}>
                                    <CustomTextField label="Số điện thoại" name="phoneNumber" />
                                </Grid>

                                {/* --- PHẦN 3: AUTOCOMPLETE TỪ CÁC KHO (MASTER DATA) --- */}
                                <Grid item xs={3}>
                                    <Autocomplete
                                        options={departmentStore.departmentList || []}
                                        getOptionLabel={(option) => option.name || ""}
                                        value={values.department}
                                        onChange={(event, newValue) => setFieldValue("department", newValue)}
                                        renderInput={(params) => <TextField {...params} label="Phòng ban" variant="outlined" size="small" />}
                                    />
                                </Grid>
                                <Grid item xs={3}>
                                    <Autocomplete
                                        options={countryStore.countryList || []}
                                        getOptionLabel={(option) => option.name || ""}
                                        value={values.nationality}
                                        onChange={(event, newValue) => setFieldValue("nationality", newValue)}
                                        renderInput={(params) => <TextField {...params} label="Quốc tịch" variant="outlined" size="small" />}
                                    />
                                </Grid>
                                <Grid item xs={3}>
                                    <Autocomplete
                                        options={ethnicsStore.ethnicsList || []}
                                        getOptionLabel={(option) => option.name || ""}
                                        value={values.ethnics}
                                        onChange={(event, newValue) => setFieldValue("ethnics", newValue)}
                                        renderInput={(params) => <TextField {...params} label="Dân tộc" variant="outlined" size="small" />}
                                    />
                                </Grid>
                                <Grid item xs={3}>
                                    <Autocomplete
                                        options={religionStore.religionList || []}
                                        getOptionLabel={(option) => option.name || ""}
                                        value={values.religion}
                                        onChange={(event, newValue) => setFieldValue("religion", newValue)}
                                        renderInput={(params) => <TextField {...params} label="Tôn giáo" variant="outlined" size="small" />}
                                    />
                                </Grid>

                                {/* --- PHẦN 4: FIELD ARRAY - BẢNG QUAN HỆ THÂN NHÂN --- */}
                                <Grid item xs={12}>
                                    <h4 style={{ margin: '15px 0 5px 0', color: '#3f51b5' }}>Quan hệ thân nhân</h4>

                                    <FieldArray name="familyRelationships">
                                        {/* FieldArray cung cấp sẵn hàm push (thêm dòng) và remove (xóa dòng) */}
                                        {({ push, remove }) => (
                                            <div>
                                                <Button
                                                    variant="contained" style={{ backgroundColor: '#00bcd4', color: 'white', marginBottom: '10px' }}
                                                    onClick={() => push({ fullName: "", profession: "", birthDate: "", familyRelationship: null, address: "", description: "" })}
                                                >
                                                    + Thêm mới thân nhân
                                                </Button>

                                                {values.familyRelationships.map((item, index) => (
                                                    <Grid container spacing={1} key={index} style={{ marginBottom: 10, paddingBottom: 10, borderBottom: '1px solid #ccc' }}>
                                                        <Grid item xs={2}>
                                                            <CustomTextField label="Tên người thân" name={`familyRelationships[${index}].fullName`} />
                                                        </Grid>
                                                        <Grid item xs={2}>
                                                            <CustomTextField label="Nghề nghiệp" name={`familyRelationships[${index}].profession`} />
                                                        </Grid>
                                                        <Grid item xs={2}>
                                                            <CustomDatePicker label="Ngày sinh" name={`familyRelationships[${index}].birthDate`} />
                                                        </Grid>
                                                        <Grid item xs={2}>
                                                            {/* Autocomplete cho loại quan hệ (Bố, Mẹ...) */}
                                                            <Autocomplete
                                                                options={familyRelationshipStore.familyRelationshipList || []}
                                                                getOptionLabel={(opt) => opt.name || ""}
                                                                value={item.familyRelationship}
                                                                onChange={(evt, newVal) => setFieldValue(`familyRelationships[${index}].familyRelationship`, newVal)}
                                                                renderInput={(params) => <TextField {...params} label="Mối quan hệ" variant="outlined" size="small" />}
                                                            />
                                                        </Grid>
                                                        <Grid item xs={3}>
                                                            <CustomTextField label="Địa chỉ" name={`familyRelationships[${index}].address`} />
                                                        </Grid>
                                                        <Grid item xs={1} style={{ textAlign: 'center' }}>
                                                            <Tooltip title="Xóa dòng này">
                                                                <IconButton color="secondary" onClick={() => remove(index)}>
                                                                    <DeleteIcon />
                                                                </IconButton>
                                                            </Tooltip>
                                                        </Grid>
                                                    </Grid>
                                                ))}
                                            </div>
                                        )}
                                    </FieldArray>
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={handleClose} variant="contained" style={{ backgroundColor: '#ff9800', color: 'white' }}>Hủy</Button>
                            <Button type="submit" variant="contained" color="primary">Lưu dữ liệu</Button>
                        </DialogActions>
                    </Form>
                )}
            </Formik>
        </Dialog>
    );
});

export default StaffEditorDialog;