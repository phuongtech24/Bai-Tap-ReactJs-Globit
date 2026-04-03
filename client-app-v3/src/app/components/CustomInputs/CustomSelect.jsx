import React from 'react';
import { TextField, MenuItem } from '@material-ui/core';
import { useField, useFormikContext } from 'formik';

export default function CustomSelect({ 
    name, 
    label, 
    options = [], 
    valueField = "id", 
    labelField = "name", 
    isObject = false, 
    ...rest 
}) {
    const [field, meta] = useField(name);
    const { setFieldValue } = useFormikContext();

    const handleChange = (e) => {
        if (isObject) {
            const selectedItem = options.find((opt) => opt[valueField] === e.target.value) || null;
            setFieldValue(name, selectedItem);
        } else {
            field.onChange(e); 
        }
    };

    const currentValue = isObject ? (field.value ? field.value[valueField] : "") : (field.value || "");

    return (
        <TextField
            select
            fullWidth
            variant="outlined"
            size="small"
            label={label}
            name={name}
            value={currentValue}
            onChange={handleChange}
            onBlur={field.onBlur}
            error={Boolean(meta.touched && meta.error)}
            helperText={meta.touched && meta.error ? (typeof meta.error === 'string' ? meta.error : "Bắt buộc chọn") : ""}
            {...rest}
        >
            {options.map((opt) => (
                <MenuItem key={opt[valueField]} value={opt[valueField]}>
                    {opt[labelField]}
                </MenuItem>
            ))}
        </TextField>
    );
}
