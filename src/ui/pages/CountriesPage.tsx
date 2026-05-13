import { useState } from "react";
import useCountries from "../../hooks/useCountries";
import {
    Box, Container, Typography, Button, CircularProgress,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper
} from "@mui/material";
import CountryDialog from "../components/countries/CountriesDialog.tsx";
import type {Country, CountryFormData} from "../../models/LibraryModels";

const CountryPage = () => {
    const { countries, loading, addCountry, editCountry, deleteCountry } = useCountries();
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

    const handleOpenAdd = () => {
        setSelectedCountry(null);
        setIsDialogOpen(true);
    };

    const handleOpenEdit = (country: Country) => {
        setSelectedCountry(country);
        setIsDialogOpen(true);
    };

    const handleSave = async (data: CountryFormData) => {
        if (selectedCountry) {
            await editCountry(selectedCountry.id, data);
        } else {
            await addCountry(data);
        }
        setIsDialogOpen(false);
    };

    return (
        <Container maxWidth="md" sx={{ py: 5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
                <Typography variant="h4" fontWeight="bold">Countries</Typography>
                <Button variant="contained" onClick={handleOpenAdd}>Add Country</Button>
            </Box>

            {loading ? (
                <Box display="flex" justifyContent="center"><CircularProgress /></Box>
            ) : (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Country Name</TableCell>
                                <TableCell>Continent</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {countries.map((country) => (
                                <TableRow key={country.id}>
                                    <TableCell>{country.id}</TableCell>
                                    <TableCell>{country.name}</TableCell>
                                    <TableCell>{country.continent}</TableCell>
                                    <TableCell align="right">
                                        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                                            <Button variant="outlined" size="small" onClick={() => handleOpenEdit(country)}>
                                                Edit
                                            </Button>
                                            <Button variant="outlined" color="error" size="small" onClick={() => deleteCountry(country.id)}>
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

            <CountryDialog
                open={isDialogOpen}
                onClose={() => setIsDialogOpen(false)}
                onSave={handleSave}
                country={selectedCountry}
            />
        </Container>
    );
};

export default CountryPage;