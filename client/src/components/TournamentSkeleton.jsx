const TournamentSkeleton = () => {
  return (
    <div className="flex flex-wrap gap-5 mt-7 animate-pulse">
      {[1, 2, 3].map((i) => (
          <div
          key={i}
          className="w-80 h-full bg-[#111] rounded-2xl p-3 flex flex-col gap-3"
          >
          <div className="w-full h-52 bg-gray-800 rounded-2xl"></div>

          <div className="flex items-center space-x-3 mt-2">
            <div className="w-12 h-12 bg-gray-800 rounded-full"></div>
            <div className="flex flex-col gap-2 w-full">
              <div className="h-3 bg-gray-800 rounded w-2/3"></div>
              <div className="h-3 bg-gray-800 rounded w-1/2"></div>
              <div className="h-3 bg-gray-800 rounded w-1/3"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TournamentSkeleton;
