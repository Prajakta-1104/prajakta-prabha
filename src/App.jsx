import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';


import Home from './pages/Home';
import About from './pages/About';
import ContentList from './pages/ContentList';
import ContentDetail from './pages/ContentDetail';

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="poems" element={<ContentList category="poems" title="Poems (कविता)" />} />
          <Route path="poems/:slug" element={<ContentDetail category="poems" />} />

          <Route path="articles" element={<ContentList category="articles" title="Articles (लेख)" />} />
          <Route path="articles/:slug" element={<ContentDetail category="articles" />} />

          <Route path="reviews" element={<ContentList category="reviews" title="Reviews (परीक्षणे)" />} />
          <Route path="reviews/:slug" element={<ContentDetail category="reviews" />} />

          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
