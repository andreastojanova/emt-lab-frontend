import useAuthors from "../../hooks/useAuthors.ts";
import {
    Box,
    CircularProgress,
    Container,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper
} from "@mui/material";

const AuthorPage = () => {
    const { authors, loading } = useAuthors();

    return (
        <Container maxWidth="md" sx={{ py: 5 }}>
            <Typography
                variant="h4"
                sx={{
                    mb: 4,
                    textAlign: 'center',
                    fontWeight: 'bold',
                    color: 'primary.main'
                }}
            >
                Authors List
            </Typography>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
                    <CircularProgress />
                </Box>
            ) : (
                <TableContainer component={Paper} sx={{ boxShadow: 3, borderRadius: 2 }}>
                    <Table aria-label="authors table">
                        <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 'bold' }}>ID</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }}>Surname</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }}>Country</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {authors.map((author) => (
                                <TableRow
                                    key={author.id}
                                    sx={{ '&:last-child td, &:last-child th': { border: 0 }, '&:hover': { backgroundColor: '#fafafa' } }}
                                >
                                    <TableCell>{author.id}</TableCell>
                                    <TableCell>{author.name}</TableCell>
                                    <TableCell>{author.surname}</TableCell>
                                    <TableCell>
                                        {author.country ? `${author.country.name} (${author.country.continent})` : 'N/A'}                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Container>
    );
};

export default AuthorPage;