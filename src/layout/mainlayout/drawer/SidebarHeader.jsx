//src/layout/mainlayout/drawer/SidebarHeader

//Libraries
import { Box, Typography, Avatar } from "@mui/material";
import { LocalHospital } from "@mui/icons-material";

const SidebarHeader = ({ isCollapsed }) => {
  return (
    <Box
      sx={{
        p: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "left",
        minHeight: 64,// Ensure consistent height
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Avatar sx={{ bgcolor: "white", color: "primary.main", ml: isCollapsed ? 0 : 1 }}>
          <LocalHospital />
        </Avatar>
        {!isCollapsed && (
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 300, lineHeight: 1, color: "white" }}>
              Doctor Hub
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.8, color: "white" }}>
              By Amunis
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default SidebarHeader;
