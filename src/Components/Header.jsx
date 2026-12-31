import { useNavigate } from "react-router-dom";
import "./header.css";
import movie from "../assets/movie.svg";

function Header({ setSearch,setSearched }) {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearched(true);
    navigate("/home");
  };

  return (
    <>
      <div className="title">
        🎬 Movie Search
      </div>

      <div className="search-bar">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Movie Name"
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="submit" className="form-btn">
              Search
          </button>

        </form>
      </div>

      <div className="image">
        <img src={movie} alt="movie illustration" />
      </div>
    </>
  );
}

export default Header;
