import type {Author, Book, BookDto, Country} from '../models/LibraryModels';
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


    deleteBook: async (id: number) => {
        return await axiosInstance.delete(`/books/delete/${id}`);
    },
    addBook: async (book: BookDto) => {
        return await axiosInstance.post('/books/add', book);
    },
    editBook: async (id: number, book: BookDto) => {
        return await axiosInstance.put(`/books/edit/${id}`, book);
    },
    markAsTaken: async (id: number) => {
        return await axiosInstance.post(`/books/mark-as-taken/${id}`);
    }

};

export default LibraryService;