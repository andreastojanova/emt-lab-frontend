export type Category = 'NOVEL' | 'THRILLER' | 'HISTORY' | 'FANTASY' | 'BIOGRAPHY' | 'CLASSICS' | 'DRAMA';
export type State='GOOD'|'BAD';

export interface Country {
    id: number;
    name: string;
    continent: string;
}

export interface Author{
    id:number;
    name:string;
    surname:string;
    country:string;
}

export interface BookCopy{
    id:number
}
export interface Book{
    id:number;
    name:string;
    category:Category;
    author:Author;
    state:State;
    datePublished:string;
    copies:BookCopy[]
}

export interface BookDto {
    name: string;
    category: Category;
    authorId: number;
    datePublished: string;
}