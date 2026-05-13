import type {Author, Book, BookFormData, Country} from '../models/LibraryModels';
import axiosInstance from "../axios/axios.ts";

const LibraryService = {
    findAllBooks: async () => {
        return await axiosInstance.get<Book[]>('/books');
    },
    findAllAuthors: async () => {
        return await axiosInstance.get<Author[]>('/authors')
    },
    findAllCountries: async () => {
        return await axiosInstance.get<Country[]>('/countries');
    },
    findBookById: (id: number | string) => {
        return axiosInstance.get<Book>(`/books/${id}`);
    },

    fetchBooks: (state?: string) => {
        const url = (state && state !== '')
            ? `/books?state=${state}`
            : '/books';

        return axiosInstance.get<Book[]>(url);
    },


    deleteBook: async (id: number) => {
        return await axiosInstance.delete(`/books/delete/${id}`);
    },
    addBook: async (book: BookFormData) => {
        return await axiosInstance.post('/books/add', book);
    },
    editBook: async (id: number, book: BookFormData) => {
        return await axiosInstance.put(`/books/edit/${id}`, book);
    },
    markAsTaken: async (id: number) => {
        return await axiosInstance.post(`/books/mark-as-taken/${id}`);
    }

};

export default LibraryService;