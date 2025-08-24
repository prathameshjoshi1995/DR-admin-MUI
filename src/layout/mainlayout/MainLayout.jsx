// src/mainlayout/MainLayout.jsx

//React
import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Box, Drawer } from "@mui/material";

//Scripts
import GlobalModal from "./modals/GlobalModal";
import Header from "./header/Header";
import SidebarDrawer from "./drawer/SidebarDrawer";
import { getUserDetails } from "../../services/Api";

const MainLayout = () => {
  const { pathname } = useLocation();

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [formData, setFormData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [clinicName, setClinicName] = useState("Doctor Hub");
  const [doctorName, setDoctorName] = useState("Dr. John Doe");

  const _getUserDetails = async () => {
    try {
      var response = await getUserDetails();

      if (response.data.status) {
        setClinicName(response.data.clinicName);
        setDoctorName(response.data.doctorName);
      } else {
        throw new Error(response.data.message);
      }
    } catch (err) {
      console.error(err);
      window.location.href = "/login";
    }
  };

  const toggleSidebar = () => {
    if (window.innerWidth < 768) {
      // Mobile: toggle overlay drawer
      setIsMobileOpen(!isMobileOpen);
    } else {
      // Tablet and Desktop: toggle collapsed state
      setIsCollapsed(!isCollapsed);
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const closeModal = () => {
    setFormData(null);
    setIsModalOpen(false);
  };

  const openModal = (form, props = {}) => {
    setFormData({ form, props });
    setIsModalOpen(true);
  };

  // Redirect `/` → `/dashboard`
  useEffect(() => {
    if (pathname === "/") {
      window.location.href = "/dashboard";
    }
  }, [pathname]);

  // Detect screen size and adjust sidebar default state
  useEffect(() => {
    _getUserDetails();

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        // Desktop: open by default
        setIsCollapsed(false);
        setIsMobileOpen(false);
      } else if (window.innerWidth >= 768) {
        // Tablet: collapsed by default (icons only)
        setIsCollapsed(true);
        setIsMobileOpen(false);
      } else {
        // Mobile: off-canvas overlay
        setIsCollapsed(false);
        setIsMobileOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isFullscreen) {
    return (
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "background.default",
          zIndex: 9999,
          overflow: "hidden",
        }}
      >
        <Outlet context={{ openModal, toggleFullscreen, isFullscreen }} />
        {isModalOpen && (
          <GlobalModal closeModal={closeModal}>
            {(() => {
              const FormComponent = formData.form;
              return (
                <FormComponent {...formData.props} closeModal={closeModal} />
              );
            })()}
          </GlobalModal>
        )}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "background.default",
      }}
    >
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: "block", md: "none" },
          zIndex: (theme) => theme.zIndex.drawer + 10,
          "& .MuiDrawer-paper": {
            width: 256,
            boxSizing: "border-box",
            zIndex: (theme) => theme.zIndex.drawer + 10,
          },
          "& .MuiBackdrop-root": {
            zIndex: (theme) => theme.zIndex.drawer + 9,
          },
        }}
      >
        <SidebarDrawer
          isCollapsed={false}
          onNavigate={() => setIsMobileOpen(false)}
        />
      </Drawer>

      {/* Tablet/Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: isCollapsed ? 80 : 256,
            boxSizing: "border-box",
            transition: "width 0.3s ease",
          },
        }}
      >
        <SidebarDrawer
          isCollapsed={isCollapsed}
          onNavigate={() => setIsMobileOpen(false)}
        />
      </Drawer>

      {/* Header - positioned fixed */}
      <Header
        toggleSidebar={toggleSidebar}
        isCollapsed={isCollapsed}
        isMobileOpen={isMobileOpen}
        clinicName={clinicName}
        doctorName={doctorName}
      />

      {/* Main Content */}
      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          width: {
            xs: '100%',
            md: `calc(100% - ${isCollapsed ? 80 : 256}px)`
          },
          ml: {
            xs: 0,
            md: `${isCollapsed ? 80 : 256}px`
          },
          pt: '64px', // Add padding top to account for fixed header
          transition: 'width 0.3s ease, margin-left 0.3s ease'
        }}
      >
        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            p: { xs: 2, sm: 3 },
          }}
        >
          <Outlet context={{ openModal, toggleFullscreen, isFullscreen }} />
          {isModalOpen && (
            <GlobalModal closeModal={closeModal}>
              {(() => {
                const FormComponent = formData.form;
                return (
                  <FormComponent {...formData.props} closeModal={closeModal} />
                );
              })()}
            </GlobalModal>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;
