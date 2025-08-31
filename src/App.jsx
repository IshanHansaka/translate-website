import './App.css';
import { useTranslation } from 'react-i18next';

function App() {
  const { t, i18n } = useTranslation();

  const handleLanguageChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <>
      <div>
        <h1>{t('welcome')}</h1>
        <p>{t('description')}</p>

        {/* Language Selection Dropdown */}
        <select onChange={handleLanguageChange} defaultValue="en">
          <option value="en">English</option>
          <option value="de">Deutsch</option>
        </select>
      </div>
    </>
  );
}

export default App;
