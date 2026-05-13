import { useState } from "react";
import useAuthors from "../../hooks/useAuthors";
import useCountries from "../../hooks/useCountries";
import {
    Box, Container, Typography, Button, CircularProgress,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper
} from "@mui/material";

import AddAuthorDialog from "./../components/authors/AddAuthorDialog.tsx";
import type {Author, AuthorFormData} from "../../models/LibraryModels.ts";

const AuthorPage = () => {
    const { authors, loading, addAuthor, editAuthor, deleteAuthor } = useAuthors();
    const { countries } = useCountries(); // Ова ни треба за дијалогот

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedAuthor, setSelectedAuthor] = useState<Author | null>(null);

    const handleOpenAdd = () => {
        setSelectedAuthor(null);
        setIsDialogOpen(true);
    };

    const handleOpenEdit = (author: Author) => {
        setSelectedAuthor(author);
        setIsDialogOpen(true);
    };

    const handleSave = async (data: AuthorFormData) => {
        if (selectedAuthor) {
            await editAuthor(selectedAuthor.id, data);
        } else {
            await addAuthor(data);
        }
        setIsDialogOpen(false);
    };

    return (
        <Container maxWidth="md" sx={{ py: 5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                <Typography variant="h4" fontWeight="bold">Authors</Typography>
                <Button variant="contained" onClick={handleOpenAdd}>Add Author</Button>
            </Box>

            {loading ? (
                <Box display="flex" justifyContent="center"><CircularProgress /></Box>
            ) : (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                            <TableRow>
                                <TableCell>Name</TableCell>
                                <TableCell>Surname</TableCell>
                                <TableCell>Country</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {authors.map((author) => (
                                <TableRow key={author.id}>
                                    <TableCell>{author.name}</TableCell>
                                    <TableCell>{author.surname}</TableCell>
                                    <TableCell>{author.country?.name}</TableCell>
                                    <TableCell align="right">
                                        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                onClick={() => handleOpenEdit(author)}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                color="error"
                                                size="small"
                                                onClick={() => deleteAuthor(author.id)}
                                            >
                                                Delete
                                            </Button>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            <AddAuthorDialog
                open={isDialogOpen}
                onClose={() => setIsDialogOpen(false)}
                onSave={handleSave}
                countries={countries}
                author={selectedAuthor}
            />
        </Container>
    );
};

export default AuthorPage;