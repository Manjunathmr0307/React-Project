import SearchBar from '../search/SearchBar';
import './Navbar.css';

const Navbar = ({ cartCount, searchTerm, setSearchTerm, onLogout }) => {
  return (
    <nav className="navbar">
      <h3 className="navbar-title"> E Mart</h3>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="navbar-cart">
        <span>Cart: {cartCount}</span>
        <button onClick={onLogout} className="logout-button">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;