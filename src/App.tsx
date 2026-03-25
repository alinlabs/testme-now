/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import WifiPrank from './pages/WifiPrank';
import MemoryGame from './pages/MemoryGame';
import OpticalIllusion from './pages/OpticalIllusion';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/traps" element={<Layout><Home /></Layout>} />
        <Route path="/wifi" element={<Layout><WifiPrank /></Layout>} />
        <Route path="/wifi/:name" element={<Layout><WifiPrank /></Layout>} />
        <Route path="/memories" element={<Layout><MemoryGame /></Layout>} />
        <Route path="/ilussiontest" element={<OpticalIllusion />} />
      </Routes>
    </BrowserRouter>
  );
}
