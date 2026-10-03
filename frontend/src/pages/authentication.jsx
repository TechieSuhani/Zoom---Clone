import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { AuthContext } from '../contexts/AuthContext';
import { Snackbar } from '@mui/material';



// TODO remove, this demo shouldn't need to reset the theme.

const defaultTheme = createTheme();

export default function Authentication() {

    

    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [name, setName] = React.useState("");
    const [error, setError] = React.useState("");
    const [message, setMessage] = React.useState();
    const [isSubmitting, setIsSubmitting] = React.useState(false);


    const [formState, setFormState] = React.useState(0);

    const [open, setOpen] = React.useState(false)


    const { handleRegister, handleLogin } = React.useContext(AuthContext);

    let handleAuth = async () => {
        setError("");
        setIsSubmitting(true);
        try {
            if (formState === 0) {
                await handleLogin(username.trim(), password);
            }
            if (formState === 1) {
                const result = await handleRegister(name.trim(), username.trim(), password);
                setUsername("");
                setName("");
                setMessage(result);
                setOpen(true);
                setFormState(0)
                setPassword("")
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                (err.response ? "Unable to sign in. Please check your details." : "Unable to reach the server. Please try again.")
            );
        } finally {
            setIsSubmitting(false);
        }
    }


    return (
        <ThemeProvider theme={defaultTheme}>
            <Grid container component="main" sx={{ minHeight: '100dvh' }}>
                <CssBaseline />
                <Grid
                    size={{ sm: 4, md: 7 }}
                    sx={{
                        display: { xs: 'none', sm: 'block' },
                        backgroundImage: 'url(https://source.unsplash.com/random?wallpapers)',
                        backgroundRepeat: 'no-repeat',
                        backgroundColor: (t) =>
                            t.palette.mode === 'light' ? t.palette.grey[50] : t.palette.grey[900],
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />
                <Grid size={{ xs: 12, sm: 8, md: 5 }} component={Paper} elevation={6} square>
                    <Box
                        sx={{
                            my: { xs: 4, sm: 8 },
                            mx: { xs: 3, sm: 4 },
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                        }}
                    >
                        <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
                            <LockOutlinedIcon />
                        </Avatar>


                        <div>
                            <Button variant={formState === 0 ? "contained" : ""} onClick={() => { setError(""); setFormState(0) }}>
                                Sign In
                            </Button>
                            <Button variant={formState === 1 ? "contained" : ""} onClick={() => { setError(""); setFormState(1) }}>
                                Sign Up
                            </Button>
                        </div>

                        <Box
                            component="form"
                            noValidate
                            sx={{ mt: 1, width: '100%' }}
                            onSubmit={(event) => {
                                event.preventDefault();
                                handleAuth();
                            }}
                        >
                            {formState === 1 ? <TextField
                                margin="normal"
                                required
                                fullWidth
                                id="username"
                                label="Full Name"
                                name="username"
                                value={name}
                                disabled={isSubmitting}
                                inputProps={{ maxLength: 100 }}
                                autoFocus
                                onChange={(e) => setName(e.target.value)}
                            /> : <></>}

                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                id="username"
                                label="Username"
                                name="username"
                                value={username}
                                disabled={isSubmitting}
                                inputProps={{ maxLength: 100 }}
                                autoFocus
                                onChange={(e) => setUsername(e.target.value)}

                            />
                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                name="password"
                                label="Password"
                                value={password}
                                type="password"
                                disabled={isSubmitting}
                                inputProps={{ maxLength: 100 }}
                                onChange={(e) => setPassword(e.target.value)}

                                id="password"
                            />

                            <p style={{ color: "red" }}>{error}</p>

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                sx={{ mt: 3, mb: 2 }}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Please wait..." : formState === 0 ? "Login" : "Register"}
                            </Button>

                        </Box>
                    </Box>
                </Grid>
            </Grid>

            <Snackbar

                open={open}
                autoHideDuration={4000}
                message={message}
            />

        </ThemeProvider>
    );
}