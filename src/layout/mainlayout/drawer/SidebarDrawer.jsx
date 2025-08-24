// src/mainlayout/drawer/SidebarDrawer.jsx

import { Box } from "@mui/material";

// project import
import SidebarHeader from './SidebarHeader';
import SidebarMenu from './SidebarMenu';

const SidebarDrawer = ({ isCollapsed, onNavigate }) => {
  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "primary.main",
        color: "white",
      }}
    >
      <SidebarHeader isCollapsed={isCollapsed} />
      <SidebarMenu isCollapsed={isCollapsed} onNavigate={onNavigate} />
    </Box>
  );
};

export default SidebarDrawer;
