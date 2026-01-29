import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import TopBar from './components/TopBar';
import CuratedInsight from './components/CuratedInsight';
import SearchBar from './components/SearchBar';
import ImageGrid from './components/Imagegrid';
import CuratedCollections from './components/CuratedCollections';
import Pagination from './components/Pagination';

const API_URL = 'https://api.unsplash.com/search/photos';
const PER_PAGE = 24;

const SUGGESTED = ['Anime', 'Movies', 'Manga', 'Ghibli Studio', 'Nature'];

const CURATED_COLLECTIONS = [
  { title: 'Calm Study', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba' },
  { title: 'Creative Desk', image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2' },
  { title: 'Minimal Space', image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511' },
  { title: 'Nature Break', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470' },
];

export default function App() {
  const [query, setQuery] = useState('workspace');
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const inputRef = useRef(null);
  const totalPages = Math.ceil(total / PER_PAGE);

  useEffect(() => { inputRef.current?.focus(); }, []);
  useEffect(() => { fetchImages(); }, [page]);

  const fetchImages = async () => {
    if (!query) return;
    setLoading(true);
    setError('');
    try {
      const { data } = await axios.get(API_URL, {
        params: { query, page, per_page: PER_PAGE },
        headers: { Authorization: `Client-ID ${import.meta.env.VITE_REYES_KEY}` },
      });
      setImages(data.results);
      setTotal(data.total);
    } catch { setError('Failed to load images.'); } 
    finally { setLoading(false); }
  };

  const handleSearch = () => { setPage(1); fetchImages(); inputRef.current?.focus(); };

  return (
    <div className="min-h-screen bg-[#0f111a] text-white px-6 py-10 font-sans">
      <TopBar />
      <CuratedInsight
        curatedTitle="Curated search"
        curatedDesc="Discover high-quality images from Unsplash."
        insightText="24 curated collections"
      />
      <SearchBar query={query} setQuery={setQuery} handleSearch={handleSearch} suggested={SUGGESTED} />

      {loading && <p className="text-center opacity-60 mt-10">Loading images...</p>}
      {error && <p className="text-center text-red-400 mt-10">{error}</p>}
      {!loading && !error && images.length === 0 && <p className="text-center opacity-60 mt-10">No results found</p>}

      {!loading && !error && images.length > 0 && (
        <>
          <ImageGrid images={images} />
          <CuratedCollections collections={CURATED_COLLECTIONS} />
          <Pagination page={page} totalPages={totalPages} setPage={setPage} />
        </>
      )}
    </div>
  );
}
