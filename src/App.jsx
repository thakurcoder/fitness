import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Box, createTheme, ThemeProvider } from '@mui/material';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ExerciseDetail from './pages/ExerciseDetail';
import './App.css';

const theme = createTheme({
  typography: {
    fontFamily: "'Josefin Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  palette: {
    primary: {
      main: '#FF2625',
    },
    background: {
      default: '#FFFAFB',
    },
  },
});

const App = () => (
  <ThemeProvider theme={theme}>
    <BrowserRouter>
      <Box sx={{ width: '100%', maxWidth: '1488px', marginInline: 'auto' }}>
        <Navbar />
        <Box component="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/exercise/:id" element={<ExerciseDetail />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
