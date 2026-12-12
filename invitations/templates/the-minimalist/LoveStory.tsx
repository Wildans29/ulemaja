import Image from "next/image";
import type { InvitationData } from "../../types";
import s from "./signature.module.css";
export function LoveStory({ data }: { data: InvitationData }) {
  const story = data.loveStory;
  if (!story?.enabled || !story.milestones.length) return null;
  return (
    <section id="kisah" className={s.story}>
      <header>
        <small>THE LOVE CHRONICLE</small>
        <h2>{story.title}</h2>
      </header>
      <ol>
        {[...story.milestones]
          .sort((a, b) => a.date.localeCompare(b.date))
          .map((item, i) => (
            <li className="reveal-on-scroll" key={`${item.date}-${i}`}>
              <div>
                <small>CHAPTER {String(i + 1).padStart(2, "0")}</small>
                <h3>{item.title}</h3>
                <time dateTime={item.date}>
                  {Number.isFinite(Date.parse(item.date))
                    ? new Date(item.date).toLocaleDateString("id-ID", { dateStyle: "long", timeZone: "UTC" })
                    : item.date}
                </time>
                <p>{item.description}</p>
              </div>
              {item.image && (
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  style={{ objectPosition: item.image.objectPosition }}
                  width={600}
                  height={450}
                  sizes="(max-width:760px) 82vw, (min-width:1240px) 496px, 40vw"
                />
              )}
            </li>
          ))}
      </ol>
    </section>
  );
}
