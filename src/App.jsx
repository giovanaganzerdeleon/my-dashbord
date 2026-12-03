import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Menu from './components/Menu.jsx';
import { Route, Routes } from 'react-router-dom';
import ListPage from './pages/ListPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import NewItemPage from './pages/NewItemPage.jsx';
import EditItemPage from './pages/EditItemPage.jsx';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-bold focus:text-background"
      >
        Pular para o conteúdo
      </a>
      <Header />

      <main
        className="grid flex-1 grid-cols-1 content-start gap-4 p-4
          md:grid-cols-2 md:gap-6 md:p-6
          xl:grid-cols-[15rem_1fr_1fr] xl:p-8"
      >
        <Menu />
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/List" element={<ListPage />} />
          <Route path="/novo" element={<NewItemPage />} />
          <Route path="/editar/:id" element={<EditItemPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
