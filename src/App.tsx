import {Routes, Route} from 'react-router-dom';
import Layout from './ui/components/layout/Layout'; // Провери ја патеката
import HomePage from './ui/pages/HomePage';
import BooksPage from './ui/pages/BooksPage';
import AuthorsPage from './ui/pages/AuthorPage';
import CountriesPage from './ui/pages/CountriesPage';
import BookDetailsPage from './ui/pages/BookDetails.tsx';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout/>}>
                <Route index element={<HomePage/>}/>
                <Route path="books" element={<BooksPage/>}/>
                <Route path="authors" element={<AuthorsPage/>}/>
                <Route path="countries" element={<CountriesPage/>}/>
                <Route path="books/:id" element={<BookDetailsPage/>}/>

            </Route>
        </Routes>

    );
}

export default App;