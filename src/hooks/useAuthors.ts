import {useState, useEffect, useCallback} from 'react';
import type {Author,AuthorFormData} from '../models/LibraryModels';
import LibraryService from '../repository/LibraryService';

const useAuthors = () => {
    const [authors, setAuthors] = useState<Author[]>([]);
    const [loading, setLoading] = useState<boolean>(true);


    const fetchAuthors = useCallback(() => {
        setLoading(true);
        LibraryService.findAllAuthors()
            .then(res => {
                setAuthors(res.data);
            })
            .catch(err => console.error("Error fetching authors", err))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        fetchAuthors();
    }, [fetchAuthors]);

    const addAuthor= async (authorData:AuthorFormData)=>{
        await LibraryService.addAuthor(authorData);
        fetchAuthors();
    }

    const editAuthor=async (id:number,authorData:AuthorFormData)=>{
        await LibraryService.editAuthor(id,authorData);
        fetchAuthors();
    }

    const deleteAuthor=async (id:number)=>{
        await LibraryService.deleteAuthor((id));
        fetchAuthors();
    }

    return {authors, loading,addAuthor,editAuthor,deleteAuthor};
};

export default useAuthors;