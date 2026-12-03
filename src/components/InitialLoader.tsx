export function InitialLoader() {
  return (
    <div id="loader">
      <div className="loader-w">
        <div className="loader-img w-auto min-w-[230px] md:min-w-[280px] text-center text-white select-none pb-2">
          <div
            className="font-light tracking-wide"
            style={{
              fontFamily: "Canela Text, serif",
              fontSize: "clamp(28px, 4vw, 38px)",
              lineHeight: 1.05,
            }}
          >
            Rayan
          </div>
          <div
            className="mt-2 tracking-[0.18em] uppercase opacity-75"
            style={{
              fontFamily: "Roobert, sans-serif",
              fontSize: "10px",
              lineHeight: 1.4,
            }}
          >
            Four Days Beneath the Earth
          </div>
        </div>
        <div className="loader-bar" />
        <div className="loader-bar loader-bar-animated" />
      </div>
    </div>
  );
}
