import { useState } from "react";
import { Link as RouterLink } from "react-router";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import DehazeIcon from "@mui/icons-material/Dehaze";
import MailIcon from "@mui/icons-material/Mail";
import HomeIcon from "@mui/icons-material/Home";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LogoutIcon from "@mui/icons-material/Logout";

const SideNavigation = ({ users, signOutUser }) => {
    const [state, setState] = useState(false);



    return (
        <>
            <DehazeIcon className="drawer_btn" onClick={() => setState(true)} />
            <Drawer
                anchor="left"
                open={state}
                onClose={() => setState(false)}
            >
                <Box
                    sx={{ width: 250 }}
                    role="presentation"
                    onClick={() => setState(false)}
                    onKeyDown={() => setState(false)}
                >
                    <List>
                        <ListItem disablePadding>
                            <ListItemButton
                                component={RouterLink}
                                to="/"
                                onClick={() => setState(false)}
                            >
                                <ListItemIcon>
                                    <HomeIcon />
                                </ListItemIcon>
                                <ListItemText primary="Home" />
                            </ListItemButton>
                        </ListItem>

                        <ListItem disablePadding>
                            <ListItemButton
                                component={RouterLink}
                                to="/contact"
                                onClick={() => setState(false)}
                            >
                                <ListItemIcon>
                                    <MailIcon />
                                </ListItemIcon>
                                <ListItemText primary="Contact Us" />
                            </ListItemButton>
                        </ListItem>

                        {!users.auth ?
                            <ListItem disablePadding>
                                <ListItemButton
                                    component={RouterLink}
                                    to="/auth"
                                    onClick={() => setState(false)}
                                >
                                    <ListItemIcon>
                                        <VpnKeyIcon />
                                    </ListItemIcon>
                                    <ListItemText primary="Login/Register" />
                                </ListItemButton>
                            </ListItem>
                            :
                            <>
                                <ListItem disablePadding>
                                    <ListItemButton
                                        onClick={() => {
                                            signOutUser();
                                            setState(false);
                                        }}
                                    >
                                        <ListItemIcon>
                                            <LogoutIcon />
                                        </ListItemIcon>
                                        <ListItemText primary="Sign Out" />
                                    </ListItemButton>
                                </ListItem>

                                <Divider />

                                <ListItem disablePadding>
                                    <ListItemButton
                                        component={RouterLink}
                                        to="/dashboard"
                                        onClick={() => setState(false)}
                                    >
                                        <ListItemIcon>
                                            <DashboardIcon />
                                        </ListItemIcon>
                                        <ListItemText primary="Dashboard" />
                                    </ListItemButton>
                                </ListItem>
                            </>
                        }
                    </List>
                </Box>
            </Drawer>
        </>
    );
};

export default SideNavigation;