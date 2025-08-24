// src/mainlayout/drawer/SidebarMenu.jsx

//Libraries
import { useNavigate, useLocation } from "react-router-dom";
import { List, ListItem, ListItemButton, ListItemIcon, ListItemText, Box } from '@mui/material';
import {
  Dashboard,
  People,
  BarChart,
  PersonAdd,
  Settings,
} from '@mui/icons-material';

const menuItems = [
  { label: "Dashboard", path: "/dashboard", icon: Dashboard },
  { label: "Users", path: "/users", icon: People },
  { label: "Reports", path: "/reports", icon: BarChart },
  { label: "Patients", path: "/patients", icon: PersonAdd },
  { label: "Settings", path: "/settings", icon: Settings },
];

const SidebarMenu = ({ isCollapsed, onNavigate }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleNavigation = (path) => {
    navigate(path);
    if (onNavigate) onNavigate();
  };

  return (
    <Box sx={{ flexGrow: 1, px: 1 }}>
      <List disablePadding>
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          const IconComponent = item.icon;

          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => handleNavigation(item.path)}
                sx={{
                  borderRadius: 1,
                  minHeight: 44,
                  bgcolor: isActive ? "white" : "transparent",
                  color: isActive ? "primary.main" : "white",
                  "&:hover": {
                    bgcolor: isActive ? "white" : "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: "inherit",
                    minWidth: isCollapsed ? 0 : 40,
                    justifyContent: "center",
                  }}
                >
                  <IconComponent />
                </ListItemIcon>
                {!isCollapsed && (
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: "0.875rem",
                      fontWeight: 500,
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
};

export default SidebarMenu;
