import { NavLink, useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const input = form.querySelector('input');
    const query = input.value.trim();

    if (query) {
      navigate('/search?q=' + encodeURIComponent(query));
      input.value = '';
    }
  }

  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="logo">
          <span className="logo-icon">▶</span>
          <span>MovieBox</span>
        </NavLink>

        <nav className="nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
          >
            Главная
          </NavLink>
          <NavLink
            to="/movies"
            className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
          >
            Фильмы
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
          >
            О проекте
          </NavLink>
        </nav>

        <form className="search" onSubmit={handleSubmit}>
          <span className="search-icon">⌕</span>
          <input
            name="q"
            placeholder="Поиск фильмов"
            type="search"
          />
        </form>
      </div>
    </header>
  );
}