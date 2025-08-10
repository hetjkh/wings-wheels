import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Stack,
  Typography,
  Button,
  Fade,
  Slide,
  useMediaQuery,
  useTheme
} from '@mui/material';
import LogoWord from '../assets/Wings & Wheels logo word.png';

const navItems = [
  { name: 'HOME', path: '/' },
  { name: 'ABOUT', path: '/about' },
  { name: 'BLOG', path: '/blog' },
  { name: 'CONTACT US', path: '/contact' }
];

const Navbar = ({ showContactButton = true }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const navigate = useNavigate();

  return (
    <AppBar position="static" sx={{ bgcolor: 'transparent', boxShadow: 'none', py: 1 }}>
      <Container maxWidth="xl">
        <Toolbar sx={{ justifyContent: 'space-between', alignItems: 'center', px: 0 }}>
          <Fade in timeout={1000}>
            <Box
              component="img"
              onClick={() => navigate('/')}
              sx={{
                height: { xs: 48, sm: 64 },
                transition: 'all 0.3s ease',
                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'scale(1.05)',
                  filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.4))',
                },
              }}
              alt="Wings wheels logo"
              src={LogoWord}
            />
          </Fade>

          {!isMobile && (
            <Slide direction="down" in timeout={1200}>
              <Box sx={{ display: 'flex', justifyContent: 'center', flex: 1 }}>
                <Stack direction="row" spacing={4}>
                  {navItems.map((item, index) => (
                    <Typography
                      key={index}
                      onClick={() => navigate(item.path)}
                      sx={{
                        color: 'white',
                        fontSize: { lg: '1.125rem', xl: '1.25rem' },
                        fontWeight: '500',
                        cursor: 'pointer',
                        position: 'relative',
                        transition: 'all 0.3s ease',
                        textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                        '&:hover': {
                          color: '#64b5f6',
                          transform: 'translateY(-2px)',
                        },
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          bottom: -4,
                          left: 0,
                          width: 0,
                          height: 2,
                          bgcolor: '#64b5f6',
                          transition: 'width 0.3s ease',
                          borderRadius: '2px',
                        },
                        '&:hover::after': {
                          width: '100%',
                        },
                      }}
                    >
                      {item.name}
                    </Typography>
                  ))}
                </Stack>
              </Box>
            </Slide>
          )}

          {showContactButton && (
            <Fade in timeout={1400}>
              <Button
                onClick={() => navigate('/contact')}
                variant="outlined"
                sx={{
                  borderRadius: '50px',
                  border: '2px solid white',
                  height: { xs: 48, sm: 54 },
                  width: { xs: 128, sm: 160 },
                  color: 'white',
                  fontSize: { xs: '0.9rem', sm: '1.1rem' },
                  fontWeight: 'bold',
                  transition: 'all 0.3s ease',
                  textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                  '&:hover': {
                    bgcolor: 'white',
                    color: 'black',
                    transform: 'scale(1.05) translateY(-2px)',
                    boxShadow: '0 8px 25px rgba(255,255,255,0.3)',
                  },
                }}
              >
                CONTACT
              </Button>
            </Fade>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
