import { Board } from './pages/Board';
import { Kiosk } from './pages/Kiosk';

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/board' ? <Board /> : <Kiosk />;
}
