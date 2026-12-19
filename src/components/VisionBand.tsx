import { vision } from "@/data/site";

export default function VisionBand() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {vision.map((v) => (
        <div key={v.title} className="rounded-2xl bg-white p-8 shadow-md">
          <span className="block h-1 w-10 rounded-full bg-brand" />
          <h3 className="mt-5 text-xl font-bold text-brand">{v.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
        </div>
      ))}
    </div>
  );
}
