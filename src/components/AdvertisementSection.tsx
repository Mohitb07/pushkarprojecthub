import Image from "next/image";
import { Reveal } from "@/components/Reveal";

export function AdvertisementSection() {
  return (
    <section
      id="advertisement"
      aria-labelledby="advertisement-heading"
      className="scroll-mt-20 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <h2
            id="advertisement-heading"
            className="mb-10 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Advertisement
          </h2>
        </Reveal>
        <Reveal delayMs={100}>
          <Image
            src="/images/pushkar-integrated-banking-poster.jpeg"
            alt="Pushkar Integrated Banking Management System Project. The poster showcases account opening, cash deposits and withdrawals, digital cheque deposits and clearance, balance and transaction history, and MIS reports. This educational demo simulates banking for learning and portfolio purposes."
            width={900}
            height={1600}
            sizes="(min-width: 520px) 480px, calc(100vw - 2.5rem)"
            className="mx-auto h-auto w-full max-w-[480px] rounded-2xl"
          />
        </Reveal>
      </div>
    </section>
  );
}
