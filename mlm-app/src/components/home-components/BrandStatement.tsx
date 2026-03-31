export default function BrandStatement() {
  return (
    <section
      className="py-28 px-12 border-y border-[#c9a96e11]"
      style={{
        background:
          "linear-gradient(135deg, #0d0905 0%, #140e08 50%, #0d0905 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="mx-auto mb-10 gold-line" style={{ width: "60px" }} />
        <h2 className="font-display text-4xl md:text-6xl font-light italic text-[#e8dcc8] leading-tight mb-8">
          Every bottle holds
          <br />a world unto itself
        </h2>
        <p className="text-[#c9b99a77] font-light text-sm tracking-wide leading-loose max-w-lg mx-auto mb-10">
          We source the rarest raw ingredients from across the globe — Cambodian
          oud, Bulgarian rose, Madagascan vanilla — blended by master perfumers
          with decades of craft.
        </p>
        <button className="btn-primary">
          <span>Our Story</span>
        </button>
      </div>
    </section>
  );
}
