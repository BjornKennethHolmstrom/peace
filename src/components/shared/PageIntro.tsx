type Props = { title: string; text: string };

export default function PageIntro({ title, text }: Props) {
  return (
    <div className="space-y-5">
      <h1>{title}</h1>
      <p className="text-xl text-muted">{text}</p>
    </div>
  );
}
