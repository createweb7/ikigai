import { clients } from "@/content/home";

export function Clients() {
  return (
    <section aria-labelledby="clients-heading" className="py-section">
      <div className="wrap">
        <h2 id="clients-heading" className="font-display text-display-l text-ink">
          {clients.heading}
        </h2>
        <ul className="mt-12 flex flex-wrap gap-x-11 gap-y-3 font-sans text-[clamp(1.375rem,1.17rem+0.86vw,2rem)] font-semibold leading-[1.45] lg:max-w-[76rem]">
          {clients.names.map((name, i) => (
            // Every third name in moss, as in the design.
            <li key={name} className={i % 3 === 1 ? "text-moss" : "text-ink"}>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
