const MovieSearch = () => {
  return (
    <div className="w-[288px] h-[44px] bg-[#FFFFFF0B] border-[1px] border-[#525252] rounded-[22px] flex items-center gap-[10px] px-[16px]">
      <img src="/Images/search.png" alt="search" />
      <input
        type="search"
        placeholder="Find your next movie…"
        className="w-full bg-transparent outline-none font-[Geist] font-normal text-[14px] leading-[18.2px] tracking-normal text-[#FAFAFA] placeholder:text-[#A1A1AA]"
      />
    </div>
  );
};

export default MovieSearch;
