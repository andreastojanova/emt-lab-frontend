import { Grid } from '@mui/material';
import type {Book} from '../../../models/LibraryModels.ts';
import BookCard from './BooksCard.tsx';

interface BookGridProps {
    books: Book[];
    onRefresh: () => void;
}

const BookGrid = ({ books, onRefresh }: BookGridProps) => {
    return (
        <Grid container spacing={3}>
            {books.map((book) => (
                <Grid key={book.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <BookCard book={book} onRefresh={onRefresh} />
                </Grid>
            ))}
        </Grid>
    );
};

export default BookGrid;