
export default function BreadcrumbBanner({title}: {title: string}) {
  return (
    <section className=" relative mb-10 h-42.5 overflow-hidden bg-(--pink) sm:h-51.25 flex justify-center items-center text-white">
      <div className="hero">
        <em>
          <h1>{title}</h1>
        </em>
      </div>
    </section>
  );
}
