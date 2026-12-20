import { PROFILE } from "@/content";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-row">
        <p>{PROFILE.name}, AI and automation engineer</p>
        <p>
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </p>
      </div>
    </footer>
  );
}
