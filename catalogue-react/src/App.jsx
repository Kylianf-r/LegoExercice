import { useState } from 'react'
import HomePage from "./pages/HomePage.jsx";
import "./styles/style.css";

export default function App() {
  const [search, setSearch] = useState('');
  return <HomePage search={search} setSearch={setSearch} />;
}



