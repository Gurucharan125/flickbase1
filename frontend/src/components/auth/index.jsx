import { useState } from "react";
import { useFormik } from 'formik'
import * as Yup from "yup";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { registerUser, loginUser } from "../../store/actions/users";
import { errorHelper, Loader } from "../../utils/tools";
import PreventSignIn from "../../hoc/preventsignin";

const Auth = () => {
    const [register, setRegister] = useState(false);
    let navigate = useNavigate();
    let dispatch = useDispatch();
    const users = useSelector((state) => state.users);
    const notification = useSelector((state) => state.notifications);
    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",

        },
        validationSchema: Yup.object({
            email: Yup.string().email("Invalid email address").required("Email is required"),
            password: Yup.string().required("Password is required")
        }),
        onSubmit: (values) => {
            onHandleSubmit(values)
        }
    })
    const onHandleSubmit = (values) => {
        if (register) {
            dispatch(registerUser(values));
        } else {
            dispatch(loginUser(values));
        }
    }
    return (
        <PreventSignIn>
            <div className="auth_container">
                <h1>Auth</h1>
                {users.loading ?
                    <Loader /> :
                    <Box sx={{
                        '& .MuiTextField-root': { m: 1, width: '100%', marginTop: '20px' }
                    }}
                        component="form"
                        onSubmit={formik.handleSubmit}
                    >
                        <TextField
                            name="email"
                            label="Email"
                            {...formik.getFieldProps("email")}
                            {...errorHelper(formik, "email")}
                        />
                        <TextField
                            name="password"
                            label="Password"
                            type="password"
                            {...formik.getFieldProps("password")}
                            {...errorHelper(formik, "password")}
                        />
                        <div className="mt-3">
                            <Button variant="outlined" type="submit" size="large">
                                {register ? "Register" : "Login"}
                            </Button>
                        </div>
                        <div>
                            <Button
                                type="button"
                                variant="text"
                                color="secondary"
                                size="small"
                                onClick={() => setRegister(!register)}

                            >
                                want to {register ? "Login" : "Register"}
                            </Button>
                        </div>
                    </Box>

                }

            </div>

        </PreventSignIn>
    );
};

export default Auth;