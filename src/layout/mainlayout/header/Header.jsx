// src/mainlayout/header/Header.jsx

import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";
import profileImage from "../../../assets/profileImage.png";

const Header = ({
  toggleSidebar,
  isCollapsed,
  isMobileOpen,
  clinicName,
  doctorName,
}) => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <AppBar 
      position="fixed" 
      elevation={1}
      sx={{
        width: isLargeScreen 
          ? `calc(100vw - ${isCollapsed ? 80 : 256}px)` 
          : '100vw',
        left: isLargeScreen 
          ? `${isCollapsed ? 80 : 256}px` 
          : 0,
        transition: 'width 0.3s ease, left 0.3s ease',
        zIndex: (theme) => theme.zIndex.drawer - 1
      }}
    >
      <Toolbar>
        {/* Menu Toggle Button - visible on all screen sizes */}
        <IconButton
          edge="start"
          color="inherit"
          onClick={toggleSidebar}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        {/* Clinic Name */}
        <Typography
          variant="h6"
          component="h1"
          sx={{
            flexGrow: 1,
            fontWeight: 600,
            fontSize: { xs: "1rem", sm: "1.125rem", md: "1.25rem" },
          }}
        >
          {clinicName}
        </Typography>

        {/* Doctor Profile */}
        {isMediumScreen && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar src={profileImage} alt={doctorName} />
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {doctorName}
            </Typography>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
