import type {Author, Book, BookFormData, Country,AuthorFormData,CountryFormData} from '../models/LibraryModels';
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

    addAuthor: async (author: AuthorFormData)=>{
        return await axiosInstance.post('/authors/add',author);
    },
    editAuthor: async (id:number, author: AuthorFormData)=>{
        return await axiosInstance.put(`/authors/edit/${id}`, author);

    },
    deleteAuthor: async (id:number,)=>{
        return await axiosInstance.delete(`/authors/delete/${id}`);

    },


    addCountry: async (country: CountryFormData)=>{
        return axiosInstance.post(`/countries/add?name=${country.name}&continent=${country.continent}`);
    },
    editCountry: async (id:number, country: CountryFormData)=>{
        return axiosInstance.put(`/countries/edit/${id}?name=${country.name}&continent=${country.continent}`);
    },
    deleteCountry: async (id:number,)=>{
        return await axiosInstance.delete(`/countries/delete/${id}`);

    }








};

export default LibraryService;