import useBooks from "../../hooks/useBooks.ts";
import {
    Box,
    CircularProgress,
    Typography,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Snackbar,
    Alert,
    type SelectChangeEvent,
    Button
} from "@mui/material";
import BookGrid from "../components/books/BooksGrid.tsx";
import './booksPage.css';
import {useState} from "react";
import type {BookFormData, Book} from "../../models/LibraryModels.ts";
import AddBookDialog from "../components/books/AddBookDialog.tsx";
import EditBookDialog from "../components/books/EditBookDialog.tsx";

const BooksPage = () => {
    const [selectedState, setSelectedState] = useState<string>('');
    const {books, loading, addBooks, onDelete, onEdit} = useBooks(selectedState);
    const [addBookDialogOpen, setAddBookDialogOpen] = useState<boolean>(false);
    const [bookToEdit, setBookToEdit] = useState<Book | null>(null);

    const [snackbar, setSnackbar] = useState<{ open: boolean; message: string }>({
        open: false,
        message: ''
    });

    const handleChange = (event: SelectChangeEvent) => {
        setSelectedState(event.target.value);
    };

    const handleAdd = async (data: BookFormData) => {
        try {
            await addBooks(data);
            setAddBookDialogOpen(false);
        } catch (err) {
            setSnackbar({
                open: true,
                message: err instanceof Error ? err.message : 'Failed to add book.'
            });
        }
    };
    const handleEdit = async (id: number, data: BookFormData) => {
        try {
            await onEdit(id, data);
            setBookToEdit(null);
            setSnackbar({open: true, message: 'Book updated successfully!'});
        } catch (err) {
            setSnackbar({open: true, message: 'Failed to update book.'});
        }
    };

    return (
        <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', p: 3, width: '100%', gap: 3}}>

            <Typography variant="h4" sx={{mb: 1, fontWeight: 'bold'}}>
                Library
            </Typography>


            <Box sx={{
                display: 'flex',
                flexDirection: 'row',
                gap: 2,
                width: '100%',
                maxWidth: '600px',
                mb: 4
            }}>
                <FormControl fullWidth>
                    <InputLabel id="state-select-label">Filter by State</InputLabel>
                    <Select
                        labelId="state-select-label"
                        id="state-select"
                        value={selectedState}
                        label="Filter by Condition"
                        onChange={handleChange}
                    >
                        <MenuItem value=""><em>All Books</em></MenuItem>
                        <MenuItem value="GOOD">Good Condition</MenuItem>
                        <MenuItem value="BAD">Bad Condition</MenuItem>
                    </Select>
                </FormControl>

                <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    onClick={() => setAddBookDialogOpen(true)}
                    sx={{height: '56px', minWidth: '180px'}}
                >
                    Add New Book
                </Button>
            </Box>

            {loading ? (
                <Box sx={{mt: 5, display: 'flex', justifyContent: 'center'}}>
                    <CircularProgress/>
                </Box>
            ) : (
                <>
                    {books.length > 0 ? (
                        <BookGrid books={books} onDelete={onDelete}
                                  onEdit={(book) => setBookToEdit(book)}/>

                    ) : (
                        <Typography variant="body1" sx={{mt: 4, color: 'text.secondary'}}>
                            No books found in this category.
                        </Typography>
                    )}
                </>
            )}

            <AddBookDialog
                open={addBookDialogOpen}
                onClose={() => setAddBookDialogOpen(false)}
                onAdd={handleAdd}
            />


            {bookToEdit && (
                <EditBookDialog
                    open={!!bookToEdit}
                    book={bookToEdit}
                    onClose={() => setBookToEdit(null)}
                    onEdit={handleEdit}
                />
            )}


            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar({...snackbar, open: false})}
                anchorOrigin={{vertical: 'bottom', horizontal: 'right'}}
            >
                <Alert severity="error" variant="filled" onClose={() => setSnackbar({...snackbar, open: false})}>
                    {snackbar.message}
                </Alert>
            </Snackbar>

        </Box>
    );
};

export default BooksPage;