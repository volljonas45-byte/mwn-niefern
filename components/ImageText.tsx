import Image from "next/image";
import type { ReactNode } from "react";
import { Container, Eyebrow } from "./ui";

export default function ImageText({
  eyebrow,
  title,
  image,
  imageAlt,
  reverse = false,
  muted = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={muted ? "bg-mist py-16 sm:py-20" : "py-16 sm:py-20"}>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className={`relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card ${reverse ? "lg:order-2" : ""}`}>
            <Image src={image} alt={imageAlt} fill className="object-cover" />
          </div>
          <div className={reverse ? "lg:order-1" : ""}>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h2 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">{title}</h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted">{children}</div>
          </div>
        </div>
      </Container>
    </section>
  );
}
