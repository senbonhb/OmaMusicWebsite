/** The app window, framed. */
export default function Shot({ name, alt, eager }: { name: string; alt: string; eager?: boolean }) {
  return (
    <a className="shot" href={`/shots/${name}.webp`}>
      <img src={`/shots/${name}.webp`} alt={alt} width={2240} height={1400} loading={eager ? "eager" : "lazy"} />
    </a>
  );
}
