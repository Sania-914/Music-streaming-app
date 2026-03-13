const SearchBar = ({ searchTerm, setSearchTerm }) => (
  <input
    type="text"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    placeholder="Search tracks or artists..."
    className="w-full p-2 mb-4 border rounded"
  />
);

export default SearchBar;