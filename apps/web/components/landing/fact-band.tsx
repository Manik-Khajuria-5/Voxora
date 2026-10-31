import { Reveal } from "./reveal";

export function FactBand({ dailyMinutes }: { dailyMinutes: number }) {
  const facts = [
    { value: "2 ways", label: "To talk: your browser or any phone" },
    { value: `${dailyMinutes} min`, label: "Of talk time every day" },
    { value: "60 sec", label: "Before an unused browser ticket expires" },
    { value: "1 click", label: "To make it forget everything" },
  ];
  return (
    <section className="px-4 pb-20 sm:px-6">
      <dl className="mx-auto surface-glass grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 rounded-3xl border px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-4">
        {facts.map((fact, index) => (
          <Reveal
            key={fact.value}
            delay={index * 0.08}
            className="flex flex-col-reverse justify-end gap-2"
          >
            <dt className="text-sm text-muted-foreground">{fact.label}</dt>
            <dd className="text-3xl font-medium tracking-tight text-primary sm:text-[2.6rem]">
              {fact.value}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
