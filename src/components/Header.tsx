import React, { useContext } from "react";
import { AppBar, Toolbar, Typography, IconButton, Box } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { ThemeContext } from "../context/ThemeContext";
import "../styles.css";

const Header: React.FC = () => {
  const { mode, toggleTheme } = useContext(ThemeContext);

  return (
    <AppBar
      position="sticky"
      className="app-header"
      elevation={0}
      sx={{
        backdropFilter: "blur(16px)",
        backgroundColor: "transparent",
      }}
    >
      <Toolbar>
        <Typography variant="h6" className="app-title" sx={{ flexGrow: 1 }}>
          🌍 Where in the world?
        </Typography>

        <Box>
          <IconButton
            onClick={toggleTheme}
            className="theme-toggle"
            color="inherit"
            sx={{
              transition: "0.3s",
            }}
          >
            {mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;