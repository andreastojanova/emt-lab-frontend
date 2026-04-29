import { useState, useEffect } from 'react';
import type {Country} from '../models/LibraryModels';
import LibraryService from '../repository/LibraryService.ts';

const useCountries = () => {
    const [countries, setCountries] = useState<Country[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        LibraryService.findAllCountries()
            .then(res => setCountries(res.data))
            .finally(() => setLoading(false));
    }, []);

    return { countries, loading };
};

export default useCountries;