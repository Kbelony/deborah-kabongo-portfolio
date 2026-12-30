import { useNavigate } from "react-router-dom";
import { SkeletonImage } from "@/components/ui/skeleton-image";
import { goToSection } from "@/lib/smoothScroll";
import { contact, hasContact } from "@/data/contact";
import { newsPublished } from "@/data/news";

const links = [
  { label: "Collection", id: "bakes" },
  { label: "About", id: "about" },
  { label: "News", id: "news" },
  { label: "Contact", id: "contact" },
].filter(
  (l) =>
    (l.id !== "contact" || hasContact) && (l.id !== "news" || newsPublished),
);

export function Footer() {
  const navigate = useNavigate();
  return (
    <footer id="contact" className="pb-6 pt-[120px] lg:pt-[222px]">
      <div className="grid gap-10 lg:grid-cols-[284px_1fr_500px] lg:gap-0">
        <nav className="font-dm space-y-[14px] text-2xl font-bold leading-[31px]">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => goToSection(l.id, navigate)}
              className="block"
              data-cursor="focus"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="font-dm space-y-4 text-base leading-[1.2] text-greyText">
          {hasContact && (
            <div>
              <p className="text-2xl font-bold leading-[1.2] text-deep">/Contact Info</p>
              {contact.email && <p className="mt-2">{contact.email}</p>}
              {contact.phone && <p>{contact.phone}</p>}
            </div>
          )}
        </div>

        <SkeletonImage
          src="https://github.com/Kbelony/DK-Shop/blob/main/src/assets/scss/_DSC1423.jpg?raw=true"
          alt=""
          wrapperClassName="h-[300px] w-full"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="font-dm mt-6 grid grid-cols-2 gap-y-4 text-xs uppercase text-greyText lg:grid-cols-[284px_1fr_500px_auto]">
        <div className="col-span-2 flex gap-6 lg:col-span-1">
          {contact.instagram && (
            <a href={contact.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          )}
        </div>
        <span className="hidden lg:block" />
        <span>© {new Date().getFullYear()} Deborah Kabongo</span>
        <button
          onClick={() => goToSection("top", navigate)}
          className="justify-self-end uppercase"
          data-cursor="focus"
        >
          Back to top
        </button>
      </div>
    </footer>
  );
}
