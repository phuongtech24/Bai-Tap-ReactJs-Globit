import React, { useState, useEffect } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Grid } from "@material-ui/core";
import MaterialTable from "material-table";
import { Formik, Form, FieldArray } from "formik";
import { observer } from "mobx-react";
import { useStore } from "../../stores";
import { getProject, saveProject } from "./ProjectService";
import { StaffSelectDialog } from "./StaffSelectDialog";
import CustomTextField from "../../components/CustomInputs/CustomTextField";

export const ProjectEditorDialog = observer(({ open, itemId, handleClose }) => {
    const { projectStore } = useStore();
    const [openStaffSelect, setOpenStaffSelect] = useState(false);
    const [initData, setInitData] = useState({
        name: "", code: "", description: "", projectStaff: []
    });

    useEffect(() => {
        if (itemId) {
            getProject(itemId).then(res => setInitData(res.data));
        }
    }, [itemId, open]);

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth >
            <DialogTitle style={{ backgroundColor: '#00bcd4', color: 'white' }}>
                {itemId ? "Sửa thông tin dự án" : "Thêm dự án mới"}
            </DialogTitle>
            <Formik
                enableReinitialize
                initialValues={initData}
                onSubmit={async (values) => {
                    await projectStore.saveProject(values);
                    handleClose();
                }}
            >
                {({ values, handleChange, setFieldValue }) => (
                    <Form>
                        <DialogContent dividers>
                            <Grid container spacing={2}>
                                <Grid item xs={6}>
                                    <CustomTextField label="Mã dự án" name="code" />
                                </Grid>
                                <Grid item xs={6}>
                                    <CustomTextField label="Tên dự án" name="name" />
                                </Grid>
                                <Grid item xs={12}>
                                    <Button variant="contained" color="secondary" onClick={() => { setOpenStaffSelect(true) }}>
                                        Thêm nhân sự
                                    </Button>
                                </Grid>
                                <Grid item xs={12}>
                                    <MaterialTable
                                        title="Danh sách nhân viên"
                                        columns={[
                                            { title: "Mã NV", field: "code" },
                                            { title: "Tên nhân viên", field: "displayName" }
                                        ]}
                                        data={values.projectStaff}
                                        options={
                                            {
                                                paging: false,
                                                search: false,
                                                actionsColumnIndex: -1
                                            }
                                        }
                                        actions={[
                                            {
                                                icon: 'delete',
                                                tooltip: 'Xoá khỏi dự án',
                                                onClick: (event, dataRow) => {
                                                    const newList = values.projectStaff.filter(s => s.id != dataRow.id);
                                                    setFieldValue("projectStaff", newList);
                                                }
                                            }
                                        ]}

                                    >
                                    </MaterialTable>
                                </Grid>

                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={handleClose} variant="contained">
                                Huỷ
                            </Button>
                            <Button type="submit" variant="contained" >
                                Lưu dự án
                            </Button>
                        </DialogActions>

                        {openStaffSelect && (
                            <StaffSelectDialog
                                open={openStaffSelect}
                                handleClose={() => setOpenStaffSelect(false)}
                                selectedStaff={values.projectStaff}
                                onSelect={(data) => setFieldValue("projectStaff", data)}
                            >

                            </StaffSelectDialog>
                        )}
                    </Form>
                )}

            </Formik>


        </Dialog>
    );
}

)