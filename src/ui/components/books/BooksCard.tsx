import { Card, CardContent, CardActions, Typography, Button } from '@mui/material';
import type {Book} from '../../../models/LibraryModels.ts';
import { Link } from 'react-router-dom';

interface BookCardProps {
    book: Book;

}

const BookCard = ({ book }: BookCardProps) => {

    return (
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <CardContent>
                <Typography color="text.secondary" gutterBottom sx={{ fontSize: 12, textTransform: 'uppercase' }}>
                    {book.category}
                </Typography>
                <Typography variant="h5" component="div">
                    {book.name}
                </Typography>
                <Typography sx={{ mb: 1.5 }} color="text.secondary">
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
            </CardActions>
        </Card>
    );
};

export default BookCard;