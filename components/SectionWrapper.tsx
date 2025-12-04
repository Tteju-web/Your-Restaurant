export default function SectionWrapper({ children }: { children: React.ReactNode }) {
  return (
    <section className="py-20 bg-[#0c0b09] text-white">
      <div className="max-w-6xl mx-auto px-4">
        {children}
      </div>
    </section>
  );
}
