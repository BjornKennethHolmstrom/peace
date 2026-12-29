type Side = { label?: string; text: string; points?: string[] };

function SideText({ label, text, points }: Side) {
  return (
    <>
      {label && <p className="font-medium mb-1">{label}</p>}
      <p>{text}</p>
      {points && (
        <ul className="mt-3 list-disc ps-5 space-y-1">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
    </>
  );
}

// Structures and mindsets side by side, in the same two colors on every page
export default function OuterInner({ outer, inner }: { outer: Side; inner: Side }) {
  return (
    <div className="grid sm:grid-cols-2 gap-1">
      <div className="side bg-outer p-5">
        <SideText {...outer} />
      </div>
      <div className="side bg-inner p-5">
        <SideText {...inner} />
      </div>
    </div>
  );
}
