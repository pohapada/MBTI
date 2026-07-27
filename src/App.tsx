import { HashRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import TestPage from './pages/TestPage';
import ResultPage from './pages/ResultPage';
import ComparePage from './pages/ComparePage';
import HistoryPage from './pages/HistoryPage';
import AboutPage from './pages/AboutPage';
import TypePage from './pages/TypePage';
export default function App(){return <HashRouter><Routes><Route element={<Layout/>}><Route path="/" element={<HomePage/>}/><Route path="/test" element={<TestPage/>}/><Route path="/type/:code" element={<TypePage/>}/><Route path="/result/:id" element={<ResultPage/>}/><Route path="/compare" element={<ComparePage/>}/><Route path="/history" element={<HistoryPage/>}/><Route path="/about" element={<AboutPage/>}/><Route path="*" element={<HomePage/>}/></Route></Routes></HashRouter>}
