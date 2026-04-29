import {useState, useEffect, useCallback} from 'react';
import LibraryService from '../repository/LibraryService.ts';
import type {Book} from '../models/LibraryModels';

const useBooks = () => {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const fetchBooks = useCallback(async () => {
        setLoading(true);
        try {
            const response = await LibraryService.findAllBooks();
            setBooks(response.data);
        } catch (error) {
            console.error("Error loading books:", error);
        } finally {
            setLoading(false);
        }
    }, []);


    useEffect(() => {
         fetchBooks();
    },[fetchBooks])

    return { books, loading, refreshBooks: fetchBooks };
};

export default useBooks;