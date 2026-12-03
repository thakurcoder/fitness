import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Stack } from '@mui/material';
import { LogoIcon } from './Icons';

const Navbar = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <header>
      <Stack
        direction="row"
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: { sm: '122px', xs: '32px' },
          mt: { sm: '32px', xs: '20px' },
          px: '24px',
          maxWidth: '520px',
        }}
      >
        <Link to="/" aria-label="Golds Gym Home" style={{ display: 'inline-flex', alignItems: 'center' }}>
          <LogoIcon size={48} />
        </Link>

        <nav aria-label="Primary">
          <Stack
            component="ul"
            direction="row"
            sx={{
              gap: { xs: '24px', sm: '40px' },
              fontSize: { xs: '20px', sm: '24px' },
              alignItems: 'center',
              listStyle: 'none',
            }}
          >
            <li>
              <Link
                to="/"
                className="nav-link"
                aria-current={isHome ? 'page' : undefined}
              >
                Home
              </Link>
            </li>
            <li>
              <a href="/#exercises" className="nav-link">
                Exercises
              </a>
            </li>
          </Stack>
        </nav>
      </Stack>
    </header>
  );
};

export default Navbar;
