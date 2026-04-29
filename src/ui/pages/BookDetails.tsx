import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Paper, Typography, Button, Box, CircularProgress } from '@mui/material';
import LibraryService from '../../repository/LibraryService.ts';
import type {Book} from '../../models/LibraryModels.ts';

const BookDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [book, setBook] = useState<Book | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            LibraryService.findBookById(id)
                .then(res => {
                    setBook(res.data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Error fetching book details:", err);
                    setLoading(false);
                });
        }
    }, [id]);

    if (loading) return <Box display="flex" justifyContent="center" mt={5}><CircularProgress /></Box>;
    if (!book) return <Typography variant="h5" align="center" mt={5}>Book Not Found.</Typography>;

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h3" gutterBottom>{book.name}</Typography>
                <Typography variant="h5" color="text.secondary" gutterBottom>
                    Author: {book.author.name} {book.author.surname}
                </Typography>

                <Box sx={{ my: 3 }}>
                    <Typography variant="body1"><strong>Category:</strong> {book.category}</Typography>
                    <Typography variant="body1"><strong>Status:</strong> {book.state}</Typography>
                    <Typography variant="body1"><strong>Available Copies:</strong> {book.copies?.length || 0}</Typography>
                </Box>

                <Button variant="outlined" onClick={() => navigate(-1)}>
                    Back to List
                </Button>
            </Paper>
        </Container>
    );
};

export default BookDetails;