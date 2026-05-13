import { useState, useEffect, useCallback } from 'react';
import type { Country, CountryFormData } from '../models/LibraryModels';
import LibraryService from '../repository/LibraryService.ts';

const useCountries = () => {
    const [countries, setCountries] = useState<Country[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const fetchCountries = useCallback(() => {
        setLoading(true);
        LibraryService.findAllCountries()
            .then(res => {
                setCountries(res.data);
            })
            .catch(err => console.error("Error fetching countries", err))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        fetchCountries();
    }, [fetchCountries]);

    const addCountry = async (countryData: CountryFormData) => {
        await LibraryService.addCountry(countryData);
        fetchCountries(); // Освежи листа
    };

    const editCountry = async (id: number, countryData: CountryFormData) => {
        await LibraryService.editCountry(id, countryData);
        fetchCountries(); // Освежи листа
    };

    const deleteCountry = async (id: number) => {
        await LibraryService.deleteCountry(id);
        fetchCountries();
    };

    return { countries, loading, addCountry, editCountry, deleteCountry };
};

export default useCountries;