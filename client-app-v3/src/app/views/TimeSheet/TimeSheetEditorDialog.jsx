import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Grid,
    TextField,
    MenuItem,
    Paper,
    Chip,
    IconButton
} from '@material-ui/core';
import { Formik, Form, FieldArray } from 'formik';
import * as Yup from 'yup';
import { observer } from 'mobx-react';
import { useStore } from '../../stores';
import { StaffSelectDialog } from '../Project/StaffSelectDialog';
import AddIcon from '@material-ui/icons/Add';
import DeleteIcon from '@material-ui/icons/Delete';
import CustomTextField from '../../components/CustomInputs/CustomTextField';
import CustomSelect from '../../components/CustomInputs/CustomSelect';
import CustomDatePicker from '../../components/CustomInputs/CustomDatePicker';

const TimeSheetEditorDialog = observer((props) => {
    const { open, handleClose, itemId } = props;
    const { timeSheetStore, projectStore } = useStore();
    const [shouldOpenStaffSelect, setShouldOpenStaffSelect] = useState(false);

    const initialValues = {
        id: itemId || "",
        project: null,
        timeSheetStaff: [],
        workingDate: "",
        startTime: "",
        endTime: "",
        priority: 1,
        description: "",
        details: []
    };

    const validationSchema = Yup.object().shape({
        workingDate: Yup.string().required("Bắt buộc nhập"),
        startTime: Yup.string().required("Bắt buộc nhập"),
        endTime: Yup.string().required("Bắt buộc nhập"),
        project: Yup.object().nullable().required("Bắt buộc chọn")
    });

    const handleSubmit = async (values) => {
        try {
            const payload = {
                id: values.id || null, 
                project: values.project ? { id: values.project.id } : null,
                workingDate: values.workingDate ? new Date(values.workingDate).toISOString() : null,
                startTime: (values.workingDate && values.startTime) ? new Date(`${values.workingDate}T${values.startTime}:00`).toISOString() : null,
                endTime: (values.workingDate && values.endTime) ? new Date(`${values.workingDate}T${values.endTime}:00`).toISOString() : null,
                priority: values.priority,
                description: values.description,
                timeSheetStaff: values.timeSheetStaff.map(staff => ({
                    id: staff.id
                })),
                details: values.details.map(item => ({
                    workingItemTitle: item.workingItemTitle,
                    employee: item.employee ? { id: item.employee.id } : null
                }))
            };

            console.log(payload);

            await timeSheetStore.saveTimeSheet(payload);
            handleClose();
        } catch (error) {
            console.error(error);
        }
    }


    return (
        <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
            <DialogTitle>
                {itemId ? "Sửa thông tin" : "Thêm thông tin"}
            </DialogTitle>
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                enableReinitialize
                onSubmit={handleSubmit}
            >
                {({ values, handleChange, setFieldValue, touched, errors }) => (
                    <Form>
                        <DialogContent dividers>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <h4 style={{ margin: '0 0 10px 0', color: '#00bcd4', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
                                        1. Thông kết chung
                                    </h4>
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <CustomSelect 
                                        name="project"
                                        label="Chọn dự án"
                                        options={projectStore.projectList}
                                        isObject={true}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <CustomSelect 
                                        name="priority"
                                        label="Độ ưu tiên"
                                        options={[
                                            {id: 1, name: "Thấp"}, {id: 2, name: "Trung bình"},
                                            {id: 3, name: "Cao"}, {id: 4, name: "Cấp bách"}
                                        ]}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={4}>
                                    <CustomDatePicker label="Ngày làm việc" name="workingDate" />
                                </Grid>
                                <Grid item xs={12} sm={4}>
                                    <CustomTextField type="time" label="Giờ bắt đầu" name="startTime" />
                                </Grid>
                                <Grid item xs={12} sm={4}>
                                    <CustomTextField type="time" label="Giờ kết thúc" name="endTime" />
                                </Grid>
                                <Grid item xs={12}>
                                    <CustomTextField multiline rows={3} label="Mô tả công việc" name="description" />
                                </Grid>

                                <Grid item xs={12}>
                                    <h4 style={{ margin: '20px 0 10px 0', color: '#00bcd4', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
                                        2. Đội hình tham gia
                                    </h4>

                                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                                        <Button onClick={() => setShouldOpenStaffSelect(true)} size="small" variant="contained" color="primary">
                                            + Chọn nhân viên
                                        </Button>
                                        <span style={{ marginLeft: '10px', fontStyle: 'italic', color: '#666', fontSize: '0.85rem' }}>
                                            (Chọn những người sẽ được phân công làm TimeSheet này)
                                        </span>
                                    </div>
                                    <Paper variant="outlined" style={{ padding: '10px', minHeight: '60px', display: 'flex', flexWrap: 'wrap', gap: '8px', backgroundColor: '#fafafa' }}>
                                        {values.timeSheetStaff && values.timeSheetStaff.length > 0 ? (
                                            values.timeSheetStaff.map((staff, index) => (
                                                <Chip
                                                    key={staff.id || index}
                                                    label={staff.name || staff.id || staff.code}
                                                    color="secondary"
                                                    onDelete={() => {
                                                        const newStaffList = values.timeSheetStaff.filter((p) => p.id !== staff.id);
                                                        setFieldValue("timeSheetStaff", newStaffList)
                                                    }}
                                                />
                                            ))
                                        ) : (
                                            <span style={{ color: '#999', fontSize: '0.9rem', alignSelf: 'center' }}>
                                                Chưa có nhân viên nào được chọn...
                                            </span>
                                        )}
                                    </Paper>
                                    {shouldOpenStaffSelect && (
                                        <StaffSelectDialog
                                            open={shouldOpenStaffSelect}
                                            handleClose={() => setShouldOpenStaffSelect(false)}
                                            onSelect={(selectedStaff) => {
                                                setFieldValue("timeSheetStaff", selectedStaff);
                                            }}
                                        />
                                    )}
                                </Grid>
                            </Grid>
                            
                            <Grid>
                            </Grid>
                            
                            <Grid item xs={12}>
                                <h4 style={{ margin: '20px 0 10px 0', color: '#00bcd4', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
                                    3. Chi tiết công việc
                                </h4>
                                <FieldArray
                                    name="details"
                                    render={arrayHelpers => (
                                        <div>
                                            <Button
                                                variant="contained" color="primary" size="small" startIcon={<AddIcon />} style={{ marginBottom: '15px' }}
                                                onClick={() => {
                                                    arrayHelpers.push({ workingItemTitle: "", employee: null });
                                                }}
                                            >
                                                Thêm đầu việc
                                            </Button>

                                            {values.details && values.details.length > 0 ? (
                                                values.details.map((detail, index) => (
                                                    <Grid container spacing={2} alignItems="center" key={index} style={{ marginBottom: '10px' }}>
                                                        <Grid item xs={7}>
                                                            <CustomTextField label={`Tên công việc ${index + 1}`} name={`details[${index}].workingItemTitle`} />
                                                        </Grid>
                                                        <Grid item xs={4}>
                                                            <CustomSelect
                                                                name={`details[${index}].employee`}
                                                                label={`Người làm thứ ${index+1}`}
                                                                options={values.timeSheetStaff.map(staff => ({
                                                                    id: staff.id,
                                                                    name: staff.name || staff.displayName || staff.code
                                                                }))}
                                                                isObject={true}
                                                            />
                                                        </Grid>
                                                        <Grid item xs={1}>
                                                            <Grid item xs={1}>
                                                                <IconButton color="secondary" onClick={() => arrayHelpers.remove(index)}>
                                                                    <DeleteIcon />
                                                                </IconButton>
                                                            </Grid>
                                                        </Grid>
                                                    </Grid>
                                                ))
                                            ) : (
                                                <div style={{ fontStyle: 'italic', color: '#999', fontSize: '0.9rem' }}>
                                                    Chưa có đầu việc nào. Bấm nút Thêm để bắt đầu phân công.
                                                </div>
                                            )}
                                        </div>
                                    )}
                                />
                            </Grid>
                        </DialogContent>
                        
                        <DialogActions>
                            <Button type="submit" color="primary" variant="contained">Lưu</Button>
                            <Button onClick={handleClose} color="secondary" variant="contained">Huỷ</Button>
                        </DialogActions>

                    </Form>
                )}
            </Formik>
        </Dialog>
    );
})

export default TimeSheetEditorDialog;