export default function SectionHeading({ tag, title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <span className="inline-block px-4 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-sm font-medium mb-4">
        {tag}
      </span>

      <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
        {title}
      </h2>

      <p className="text-gray-400 max-w-2xl mx-auto">{subtitle}</p>
    </div>
  );
}
