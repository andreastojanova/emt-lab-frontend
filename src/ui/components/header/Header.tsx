import './Header.css';
import {
    AppBar, Box, Button, Drawer, IconButton, List, ListItem, ListItemButton, ListItemText, Toolbar, Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const pages = [
    { path: '/', name: 'home' },
    { path: '/books', name: 'books' },
    { path: '/authors', name: 'authors' },
    { path: '/countries', name: 'countries' }
];

const Header = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);

    return (
        <Box>
            <AppBar position='static' sx={{ backgroundColor: '#1976d2' }}>
                <Toolbar>
                    <IconButton
                        size='large'
                        edge='start'
                        color='inherit'
                        aria-label='menu'
                        sx={{ mr: 2, display: { md: 'none' } }}
                        onClick={() => setDrawerOpen(true)}
                    >
                        <span>MENU</span>
                    </IconButton>

                    <Typography variant='h6' sx={{ mr: 3, fontWeight: 'bold' }}>
                        LIBRARY
                    </Typography>

                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        {pages.map((page) => (
                            <Button
                                key={page.name}
                                component={Link}
                                to={page.path}
                                sx={{ color: 'white', textTransform: 'capitalize' }}
                            >
                                {page.name}
                            </Button>
                        ))}
                    </Box>

                    <Button color='inherit'>Login</Button>
                </Toolbar>
            </AppBar>

            <Drawer anchor='left' open={drawerOpen} onClose={() => setDrawerOpen(false)}>
                <Box sx={{ width: 240 }} role='presentation' onClick={() => setDrawerOpen(false)}>
                    <Typography variant="h6" sx={{ p: 2, textAlign: 'center' }}>
                        Menu
                    </Typography>
                    <List>
                        {pages.map((page) => (
                            <ListItem key={page.name} disablePadding>
                                <ListItemButton component={Link} to={page.path}>
                                    <ListItemText primary={page.name} sx={{ textTransform: 'capitalize' }}/>
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>
        </Box>
    );
};

export default Header;