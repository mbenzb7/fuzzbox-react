type SearchBarProps = {
  searchText: string;
  onSearchChange: (text: string) => void;
};

export default function SearchBar({ searchText, onSearchChange }: SearchBarProps) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="ค้นหาสินค้า..."
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}