import { marqueeText } from "../../data/HomeData";

export default function Marquee() {
  return (
    <div className="py-5 border-y border-[#c9a96e22] overflow-hidden">
      <div className="marquee-track">
        {[...Array(2)].map((_, i) =>
          marqueeText.map((t, j) => (
            <span
              key={`${i}-${j}`}
              className="text-[#c9a96e66] text-xs tracking-[0.3em] uppercase font-light"
            >
              {t}
            </span>
          )),
        )}
      </div>
    </div>
  );
}
