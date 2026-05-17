import React, { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { styled, useTheme, alpha } from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Button from "@mui/material/Button";
import { getCurrentSession, logoutUser } from "../services/UserService";

const drawerWidth = 240;
const surface = "#081018";
const surfaceSoft = "#0d151f";
const border = "rgba(255,255,255,0.1)";
const accent = "#8db649";

const dashboardNavItems = [
  {
    label: "Dashboard",
    title: "Dashboard",
    to: "/dashboard",
    icon: "DB",
  },
  {
    label: "Reports",
    title: "Reports",
    to: "/dashboard/reports",
    icon: "RP",
  },
  {
    label: "Articles",
    title: "Articles",
    to: "/dashboard/articles",
    icon: "AR",
  },
  {
    label: "Users",
    title: "Users",
    to: "/dashboard/users",
    icon: "US",
    roles: ["Admin"],
  },
];

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "0.8rem",
  fontWeight: 700,
}));

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(3),
    width: "auto",
  },
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },
}));

const getPageTitle = (pathname) =>
  dashboardNavItems.find(
    (item) => item.to === pathname || (pathname === "/dashboard/article" && item.to === "/dashboard/articles")
  )?.title ?? "Dashboard";

const DashLayout = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const session = getCurrentSession();
  const allowedNavItems = dashboardNavItems.filter(
    (item) => !item.roles || item.roles.includes(session?.user.role)
  );
  const pageTitle = getPageTitle(location.pathname);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        color: "#f8fafc",
        backgroundColor: "#04070c",
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "32px 32px",
      }}
    >
      <CssBaseline />

      <AppBar
        position="fixed"
        open={open}
        elevation={0}
        sx={{
          borderBottom: `1px solid ${border}`,
          background: "rgba(7, 11, 16, 0.92)",
          backdropFilter: "blur(18px)",
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 64, sm: 72 } }}>
          <IconButton
            color="inherit"
            aria-label="toggle drawer"
            onClick={() => setOpen((prevOpen) => !prevOpen)}
            edge="start"
            sx={{
              mr: 2,
              border: `1px solid ${border}`,
              borderRadius: 2,
              color: "#dce7c4",
            }}
          >
            {open ? "<<" : ">>"}
          </IconButton>

          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography
              variant="caption"
              sx={{
                display: { xs: "none", sm: "block" },
                color: "#b9d48a",
                fontWeight: 700,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
              }}
            >
              Lex Corp Command
            </Typography>
            <Typography variant="h6" noWrap component="div" fontWeight={800}>
              {pageTitle}
            </Typography>
          </Box>

          <Search>
            <SearchIconWrapper>SR</SearchIconWrapper>
            <StyledInputBase
              placeholder="Search..."
              inputProps={{ "aria-label": "search" }}
            />
          </Search>

          <Button
            color="inherit"
            variant="outlined"
            onClick={handleLogout}
            sx={{
              borderColor: "rgba(185,212,138,0.35)",
              borderRadius: 2,
              color: "#dce7c4",
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                borderColor: accent,
                backgroundColor: "rgba(141,182,73,0.1)",
              },
            }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        open={open}
        sx={{
          "& .MuiDrawer-paper": {
            borderRight: `1px solid ${border}`,
            color: "#f8fafc",
            background: "rgba(8, 16, 24, 0.96)",
            backdropFilter: "blur(18px)",
          },
        }}
      >
        <DrawerHeader sx={{ justifyContent: open ? "space-between" : "center", px: 2 }}>
          {open && (
            <Box>
              <Typography fontWeight={900} lineHeight={1}>
                LEX
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: "#b9d48a", letterSpacing: "0.18em" }}
              >
                SYSTEMS
              </Typography>
            </Box>
          )}
          <IconButton
            onClick={() => setOpen(false)}
            sx={{ color: "#dce7c4", border: `1px solid ${border}`, borderRadius: 2 }}
          >
            {theme.direction === "rtl" ? ">>" : "<<"}
          </IconButton>
        </DrawerHeader>

        <Divider sx={{ borderColor: border }} />

        <List sx={{ px: 1.2 }}>
          {allowedNavItems.map(({ label, to, icon }) => (
            <ListItem key={to} disablePadding sx={{ display: "block" }}>
              <ListItemButton
                component={Link}
                to={to}
                selected={location.pathname === to || (location.pathname === "/dashboard/article" && to === "/dashboard/articles")}
                sx={{
                  minHeight: 48,
                  my: 0.7,
                  px: 2.5,
                  borderRadius: 2,
                  color: "#cbd5e1",
                  justifyContent: open ? "initial" : "center",
                  "&.Mui-selected": {
                    color: "#eef7df",
                    border: "1px solid rgba(141,182,73,0.34)",
                    backgroundColor: "rgba(141,182,73,0.13)",
                  },
                  "&:hover": {
                    backgroundColor: "rgba(255,255,255,0.06)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 3 : "auto",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    sx={{
                      display: "grid",
                      placeItems: "center",
                      width: 30,
                      height: 30,
                      borderRadius: 2,
                      border: `1px solid ${border}`,
                      backgroundColor: surfaceSoft,
                      color: "#b9d48a",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                    }}
                  >
                    {icon}
                  </Box>
                </ListItemIcon>

                <ListItemText primary={label} sx={{ opacity: open ? 1 : 0 }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          p: { xs: 2, md: 3 },
          "& .MuiCard-root": {
            border: `1px solid ${border}`,
            borderRadius: 2,
            color: "#f8fafc",
            background: `linear-gradient(180deg, rgba(13,21,31,0.96), ${surface})`,
            boxShadow: "0 18px 50px rgba(0,0,0,0.28)",
          },
          "& .MuiTypography-colorTextSecondary": {
            color: "#94a3b8",
          },
          "& .MuiDataGrid-root": {
            borderColor: border,
            color: "#e5e7eb",
            backgroundColor: "rgba(4,7,12,0.72)",
          },
          "& .MuiDataGrid-main, & .MuiDataGrid-virtualScroller": {
            backgroundColor: "rgba(4,7,12,0.86)",
          },
          "& .MuiDataGrid-columnHeaders, & .MuiDataGrid-columnHeader": {
            color: "#dce7c4",
            backgroundColor: "#0d151f",
          },
          "& .MuiDataGrid-row": {
            color: "#f8fafc",
            backgroundColor: "rgba(4,7,12,0.94)",
          },
          "& .MuiDataGrid-row:nth-of-type(even)": {
            backgroundColor: "rgba(13,21,31,0.98)",
          },
          "& .MuiDataGrid-row:hover": {
            backgroundColor: "rgba(141,182,73,0.12)",
          },
          "& .MuiDataGrid-row.Mui-selected, & .MuiDataGrid-row.Mui-selected:hover": {
            backgroundColor: "rgba(141,182,73,0.18)",
          },
          "& .MuiDataGrid-cell, & .MuiDataGrid-columnHeader": {
            borderColor: "rgba(255,255,255,0.08)",
          },
          "& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus": {
            outline: "1px solid rgba(141,182,73,0.55)",
          },
          "& .MuiCheckbox-root, & .MuiSvgIcon-root": {
            color: "#94a3b8",
          },
          "& .MuiInputBase-root, & .MuiOutlinedInput-root": {
            color: "#f8fafc",
          },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(255,255,255,0.16)",
          },
          "& .MuiInputLabel-root": {
            color: "#94a3b8",
          },
        }}
      >
        <DrawerHeader />
        <Outlet />
      </Box>
    </Box>
  );
};

export default DashLayout;
