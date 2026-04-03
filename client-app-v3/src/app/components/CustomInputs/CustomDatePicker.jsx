import React from 'react';
import { KeyboardDatePicker, MuiPickersUtilsProvider } from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';
import { useField, useFormikContext } from 'formik';
import { vi } from "date-fns/locale";

export default function CustomDatePicker({ name, label, format = "dd/MM/yyyy", ...rest }) {
    const [field, meta] = useField(name);
    const { setFieldValue } = useFormikContext();

    return (
        <MuiPickersUtilsProvider utils={DateFnsUtils} locale={vi}>
            <KeyboardDatePicker
                fullWidth
                autoOk
                variant="inline"
                inputVariant="outlined"
                size="small"
                format={format}
                label={label}
                name={name}
                value={field.value || null}
                onChange={(date) => {
                    setFieldValue(name, date);
                }}
                onBlur={() => field.onBlur({ target: { name } })}
                error={Boolean(meta.touched && meta.error)}
                helperText={meta.touched && meta.error ? String(meta.error) : ""}
                InputLabelProps={{ shrink: true }}
                {...rest}
            />
        </MuiPickersUtilsProvider>
    );
}
