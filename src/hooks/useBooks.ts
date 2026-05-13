import {useState, useEffect, useCallback} from 'react';
import LibraryService from '../repository/LibraryService.ts';
import type {Book, BookFormData} from '../models/LibraryModels';
import libraryService from "../repository/LibraryService.ts";

const useBooks = (state?:string) => {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const fetchBooks = useCallback(async () => {
        setLoading(true);
        try {
            const response = await LibraryService.fetchBooks(state);
            setBooks(response.data);
        } catch (error) {
            console.error("Error loading books:", error);
        } finally {
            setLoading(false);
        }
    }, [state]);

    const addBooks = useCallback(async (data: BookFormData) => {
        try{
            await libraryService.addBook(data)
            await fetchBooks();
        }catch (error){
            console.log("Error adding book:",error)
            throw error
        }

    }, [fetchBooks]);

    const onDelete = async (id: number) => {
        try {
            await LibraryService.deleteBook(id);
            await fetchBooks();
        } catch (error) {
            console.error("Error deleting book:", error);
            throw error;
        }
    };

    const onEdit = async (id: number, data: BookFormData) => {
        try {
            await LibraryService.editBook(id, data);
            await fetchBooks();
        } catch (error) {
            console.error("Error editing book:", error);
            throw error;
        }
    };





    useEffect(() => {
         fetchBooks();
    },[fetchBooks])

    return { books, loading ,addBooks,onDelete,onEdit};
};

export default useBooks;