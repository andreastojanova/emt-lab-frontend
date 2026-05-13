import {Grid} from '@mui/material';
import type {Book} from '../../../models/LibraryModels.ts';
import BookCard from './BooksCard.tsx';

interface BookGridProps {
    books: Book[];
    onDelete: (id: number) => Promise<void>;
    onEdit: (book: Book) => void;


}

const BookGrid = ({books,onDelete,onEdit}: BookGridProps) => {
    return (
        <Grid container spacing={3}>
            {books.map((book) => (
                <Grid item key={book.id} xs={12} sm={6} md={4} lg={3}>
                    <BookCard book={book} onDelete={onDelete} onEdit={() => onEdit(book)} />
                </Grid>
            ))}
        </Grid>
    );
};

export default BookGrid;