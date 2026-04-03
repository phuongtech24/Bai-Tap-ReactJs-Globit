import React from 'react';
import { TextField } from '@material-ui/core';
import { useField } from 'formik';

export default function CustomTextField({ name, label, type = "text", ...rest }) {
    const [field, meta] = useField(name);

    return (
        <TextField
            {...field}
            {...rest}
            fullWidth
            variant="outlined"
            size="small"
            type={type}
            label={label}
            error={Boolean(meta.touched && meta.error)}
            helperText={meta.touched && meta.error ? meta.error : ""}
            InputLabelProps={{ shrink: true }}
        />
    );
}
