import Link from "next/link";
import { MapPin } from "lucide-react";
import Heading from "./Heading";
import { branchCities } from "../site";

export default function Network({ showMapLink = true }: { showMapLink?: boolean }) {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-[1100px] px-5 text-center lg:px-8">
        <Heading hindi="पूरे भारत में हमारा नेटवर्क" title="From Delhi to Kochi, Surat to Guwahati" text={`Corporate office in Noida, with branches in ${branchCities.length} cities across the country.`} />
        <ul className="flex flex-wrap justify-center gap-3">
          {branchCities.map((city) => (
            <li key={city} className="flex items-center gap-1.5 rounded-full border border-navy/15 bg-cream px-4 py-2 text-sm font-medium text-navy">
              <MapPin size={14} className="text-saffron" /> {city}
            </li>
          ))}
        </ul>
        {showMapLink && (
          <Link href="/branches" className="mt-10 inline-block rounded-full bg-navy px-8 py-4 font-semibold text-white hover:bg-navy-deep">View Branch Map</Link>
        )}
      </div>
    </section>
  );
}
