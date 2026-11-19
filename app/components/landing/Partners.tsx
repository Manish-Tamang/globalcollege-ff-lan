import Image from "next/image";
import { GridSection } from "../ui/grid-section";
import { SPONSORS } from "../../data/event";

const SUPPORTING = [SPONSORS.poweredBy, SPONSORS.gadget, SPONSORS.beverage];

/** Title sponsor on top, the other partners in a row under it. */
export function Partners() {
  const { title } = SPONSORS;

  return (
    <GridSection id="partners">
      <div className="flex flex-col items-center gap-6 px-6 py-14">
        <p className="text-sm font-medium text-neutral-500">{title.role}</p>
        <Image
          src={title.logo.src}
          alt={title.name}
          width={title.logo.width}
          height={title.logo.height}
          // The source file is only 369px wide; don't upscale past it.
          className="h-auto w-full max-w-[369px]"
        />
      </div>

      <div className="dots-x mx-2" aria-hidden="true" />

      <dl className="grid grid-cols-1 sm:grid-cols-3">
        {SUPPORTING.map((partner, index) => (
          <div key={partner.short} className="relative flex flex-col items-center gap-5 px-6 py-10">
            {index > 0 && (
              <>
                <span className="dots-x absolute inset-x-6 top-0 sm:hidden" aria-hidden="true" />
                <span className="dots-y absolute inset-y-6 left-0 hidden sm:block" aria-hidden="true" />
              </>
            )}
            <dt className="text-sm font-medium text-neutral-500">{partner.role}</dt>
            <dd className="flex h-24 items-center">
              <Image
                src={partner.logo.src}
                alt={partner.name}
                width={partner.logo.width}
                height={partner.logo.height}
                sizes="200px"
                className="max-h-24 w-auto max-w-[200px] object-contain"
              />
            </dd>
          </div>
        ))}
      </dl>
    </GridSection>
  );
}
