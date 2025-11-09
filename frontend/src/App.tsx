// App.tsx
import ButtonDropdownForSign from './components/ButtonDropdownForSign';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';

const App = () => {
  return (
    <div className='bg-white dark:bg-gray-900 min-h-screen'>
      <ButtonDropdownForSign />
      <Routes>
        <Route path ="/" element={<Login />} />
        <Route path="/Register" element={<Register />} />
      </Routes>
    </div>
  );
};

export default App;
