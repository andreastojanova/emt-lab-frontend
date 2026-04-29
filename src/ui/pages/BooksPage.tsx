import useBooks from "../../hooks/useBooks.ts";
import {Box, CircularProgress} from "@mui/material";
import BookGrid from "../components/books/BooksGrid.tsx";
import './booksPage.css';

const BooksPage = () => {
    const { books, loading ,refreshBooks} = useBooks();

    return (
        <Box className='products-box'
             sx={{
                 display: 'flex',
                 flexDirection: 'column',
                 alignItems: 'center',
                 p: 3,
                 width: '100%'
             }}
        >

            {loading && (
                <Box className='progress-box'>
                    <CircularProgress/>
                </Box>
            )}
            {!loading && <BookGrid books={books} onRefresh={refreshBooks}/>}
        </Box>

    );

};
export default BooksPage;