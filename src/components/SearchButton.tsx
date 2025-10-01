import { SearchIcon } from "lucide-react";

interface SearchButtonaProps {
  value: string;
  onChange: (value: string) => void
  placeholder?: string
}
const SearchButton: React.FC<SearchButtonaProps> = ({ value, onChange, placeholder }) => {
  return (
    <div className="flex flex-start mt-5 w-full">
      <div className="p-4 bg-[#D9D9D9] rounded-l-md">
        <SearchIcon size={20} />
      </div>
      <input
        value={value}
        onChange={(e) => {
          onChange(e.target.value)
        }}
        type="text"
        placeholder={placeholder ? placeholder : "Cari nama proyek (contoh: Renovasi UPT SOT Bandung)"}
        className="focus:outline-none border w-[50%] scale-y-95 rounded-r-md border-[#D9D9D9] p-3"
      />
    </div>
  );
};

export default SearchButton;
