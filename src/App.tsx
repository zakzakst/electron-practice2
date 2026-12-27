import { Routes, Route } from 'react-router';
import { DefaultLayout } from './layouts/DefaultLayout';
import { HomePage } from './pages/HomePage';
import { OtherPage } from './pages/OtherPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DefaultLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<OtherPage title="About" />} />
        <Route path="users" element={<OtherPage title="Users" />} />
        <Route path="*" element={<OtherPage title="Other" />} />
      </Route>
    </Routes>
  );
}
