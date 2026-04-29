import { useState, useEffect } from 'react';
import type {Author} from '../models/LibraryModels';
import LibraryService from '../repository/LibraryService';

const useAuthors = () => {
    const [authors, setAuthors] = useState<Author[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        LibraryService.findAllAuthors()

            .then(res => {
            console.log("Authors Response:", res.data); // ОВАА ЛИНИЈА
            setAuthors(res.data);
        })
            .finally(() => setLoading(false));
    }, []);

    return { authors, loading };
};

export default useAuthors;