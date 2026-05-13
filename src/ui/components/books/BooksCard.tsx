import { Card, CardContent, CardActions, Typography, Button, IconButton,Snackbar, Alert } from '@mui/material';
import type { Book } from '../../../models/LibraryModels.ts';
import { Link } from 'react-router-dom';
import {useState} from "react";

interface BookCardProps {
    book: Book,
    onDelete?: (id: number) => Promise<void>
    onEdit: () => void;
}

const BookCard = ({book, onDelete,onEdit}: BookCardProps) => {
    const [snackbar, setSnackbar] = useState<{ open: boolean; message: string }>({
        open: false,
        message: ''
    });


    const handleDelete = async () => {
        if (!onDelete) return;

        if (window.confirm(`Are you sure you want to delete "${book.name}"?`)) {
            try {
                await onDelete(book.id);
            } catch (err) {
                setSnackbar({
                    open: true,
                    message: err instanceof Error ? err.message : 'Failed to delete book.'
                });
            }
        }
    };


    return (
        <Card sx={{height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <CardContent>
                <Typography color="text.secondary" gutterBottom sx={{fontSize: 12, textTransform: 'uppercase'}}>
                    {book.category}
                </Typography>
                <Typography variant="h5" component="div">
                    {book.name}
                </Typography>
                <Typography sx={{mb: 1.5}} color="text.secondary">
                    {book.author.name} {book.author.surname}
                </Typography>
                <Typography variant="body2">
                    Status: <strong>{book.state}</strong>
                </Typography>
            </CardContent>
            <CardActions>
                <Button
                    size="small"
                    variant="contained"
                    component={Link}
                    to={`/books/${book.id}`}
                >
                    More Info
                </Button>
                {onDelete && (
                    <IconButton color="error" onClick={handleDelete}>
                        <strong style={{ fontSize: '14px' }}>Delete</strong>
                    </IconButton>
                )}
                <Button
                    size="small"
                    variant="outlined"
                    onClick={onEdit}
                >
                    Edit
                </Button>
            </CardActions>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
            >
                <Alert severity="error" variant="filled" onClose={() => setSnackbar({ ...snackbar, open: false })}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Card>
    );
};

export default BookCard;