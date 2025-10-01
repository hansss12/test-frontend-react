import Button from "./Button";
import ReactSelect from "react-select";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  limit: number
  onLimitChange: (limit: number) => void
}

interface PaginationSelect {
  value: string;
  label: string;
}
const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  limit,
  onLimitChange
}) => {
  const dataSelect: PaginationSelect[] = [
    { label: "Show 10 Rows", value: "10" },
    { label: "Show 20 Rows", value: "20" },
    { label: "Show 25 Rows", value: "25" },
    { label: "Show 50 Rows", value: "50" },
  ];

  const handlePreviousPage = (): void => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextPage = (): void => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePageButtonClick = (page: number): void => {
    onPageChange(page);
  };

  const generatePageButtons = (): React.ReactNode => {
    const buttons = [];
    const maxButtons = 5;
    const halfMaxButtons = Math.floor(maxButtons / 2);
    let start: number = Math.max(1, currentPage - halfMaxButtons);
    const end: number = Math.min(start + maxButtons - 1, totalPages);

    if (end - start < maxButtons - 1) {
      start = Math.max(1, end - maxButtons + 1);
    }

    for (let i = start; i < end; i++) {
      buttons.push(
        <a
          key={i}
          href="#"
          className={`${i === currentPage ? "text-white bg-[#5E9CD6]" : "text-[#262626]"
            } rounded-xl p-5 w-6 h-6 inline-flex justify-center items-center text-xs`}
          onClick={() => {
            handlePageButtonClick(i);
          }}
        >
          {i}
        </a>
      );
    }
    if (totalPages !== end) {
      buttons.push(
        <a
          href="#"
          className={`${"text-[#262626]"} w-6 h-6 inline-flex justify-center items-center text-xs`}
        >
          ...
        </a>
      );
    }
    buttons.push(
      <a
        key={"lastPage"}
        href="#"
        className={`${totalPages === currentPage
          ? "text-white bg-[#5E9CD6]"
          : "text-[#262626]"
          } rounded-xl p-5 w-6 h-6 inline-flex justify-center items-center text-xs`}
        onClick={() => {
          handlePageButtonClick(totalPages);
        }}
      >
        {totalPages}
      </a>
    );
    return buttons;
  };

  return (
    <div className="flex justify-between mt-10 w-full p-4 pb-10">
      <div className="flex justify-center items-center gap-4">
        <div className="flex-none">
          <div className="block">
            <ReactSelect
              styles={{
                control: (baseStyle) => ({
                  ...baseStyle,
                  padding: 5,
                  borderColor: "#BDBDBD",
                  borderRadius: "0.5rem",
                }),
              }}
              menuPortalTarget={document.body}
              options={dataSelect}
              value={dataSelect.find((item) => Number(item.value) === limit)}
              onChange={(e) => onLimitChange(Number(e?.value))}
            />
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center gap-4">
        <Button
          type="button"
          title="Previous"
          className="bg-white border border-[#5E9CD6] font-semibold !text-[#5E9CD6] rounded-md"
          onClick={handlePreviousPage}
        ></Button>
        <div className="flex rounded-xl px-2 py-1 bg-[#F4F4F4]">
          {generatePageButtons()}
        </div>
        <Button
          title="Next"
          type="button"
          className="bg-white border border-[#5E9CD6] font-semibold !text-[#5E9CD6] rounded-md"
          onClick={handleNextPage}
        ></Button>
      </div>
    </div>
  );
};

export default Pagination;
