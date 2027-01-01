import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, GitMerge, Plus } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import mergeArtwork from "@/mockups/merge.svg";
import styles from "./page.module.css";
import { github, linkedin, pageMetadata } from "./site";

export const metadata = pageMetadata(
  "",
  "Sriram Nambiar (Sriram S Nambiar) — Open Source Contributor & Developer",
  "Sriram S Nambiar is a software developer in Bengaluru. Explore his open-source contributions to Kiwix, openZIM and Backstage and his projects ArchFlow and DevBench.",
);

const contributions = [
  {
    project: "openZIM",
    title: "Search across offline archives",
    description:
      "I added multi-archive search to python-libzim. Results now include the archive, title, and a text snippet so readers can tell which result to open. Existing code that compares results with paths still works.",
    repo: "openzim/python-libzim",
    pr: 276,
  },
  {
    project: "Kiwix",
    title: "Keep link previews from overlapping",
    description:
      "Moving quickly between links could leave several previews open. I changed how Kiwix tracks the active link and clears old previews, keeping the touch delay the same on mobile.",
    repo: "kiwix/kiwix-js-pwa",
    pr: 1048,
  },
  {
    project: "Backstage",
    title: "Skip unchanged documents during indexing",
    description:
      "Repeated indexing runs were making PostgreSQL process documents it had already seen. I moved the check for matching hashes earlier so the database can skip that work.",
    repo: "backstage/backstage",
    pr: 36473,
  },
];

const email = "contact@sriramnambiar.dev";

export default function Home() {
  return (
    <div className={styles.page} id="top">
      <div className={styles.frame}>
        <header>
          <a href="#top" className={styles.brand} aria-label="Sriram Nambiar home">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" stroke="none" d="M1 8 7 2h16l-5 5H9l12 9-6 6H0l5-5h8Z" />
            </svg>
            <div>Sriram <span>Nambiar</span></div>
          </a>
          <nav>
            <a href="#work">Open source</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
          </nav>
          <a className={styles.contact} href={`mailto:${email}`}>
            Get in touch <ArrowUpRight />
          </a>
        </header>
        <main>
          <div className={styles.hero}>
            <div>
              <div className={styles.role}><GitMerge /> Open source contributor</div>
              <h1>Sriram Nambiar</h1>
              <p className={styles.intro}>
                I work on offline reading and search with <strong>Kiwix</strong> and{" "}
                <strong>openZIM</strong>, and developer tools with <strong>Backstage</strong>.
              </p>
              <div className={styles.actions}>
                <a className={`${styles.btn} ${styles.primary}`} href="#work">
                  View work <ArrowDown />
                </a>
                <a className={styles.btn} href={github}>
                  <GithubIcon /> GitHub
                </a>
              </div>
            </div>
            <Image
              src={mergeArtwork}
              width={760}
              height={536}
              unoptimized
              loading="eager"
              alt="An animated Git branch connects a code tile to a spinning fan."
            />
          </div>
          <section id="work">
            <div className={styles.sectionHead}>
              <h2>Open source</h2>
              <a href="https://github.com/search?q=is%3Apr+is%3Amerged+author%3ASriram-Nambiar&type=pullrequests">
                All merges <ArrowUpRight />
              </a>
            </div>
            {contributions.map(({ project, title, description, repo, pr }) => (
              <details key={project}>
                <summary>
                  <GitMerge />
                  <strong>{project}</strong>
                  <span>{title}</span>
                  <Plus />
                </summary>
                <p>
                  {description}{" "}
                  <a href={`https://github.com/${repo}/pull/${pr}`}>PR #{pr} ↗</a>
                </p>
              </details>
            ))}
          </section>
          <section id="projects">
            <div className={styles.sectionHead}><h2>Projects</h2></div>
            <div className={styles.projects}>
              <a href={`${github}/Perspective`}>
                <h3>ArchFlow <ArrowUpRight /></h3>
                <p>A canvas for mapping how services, data, and schemas fit together.</p>
              </a>
              <a href={`${github}/DevBench`}>
                <h3>DevBench <ArrowUpRight /></h3>
                <p>A command-line tool for measuring how long builds and commands take.</p>
              </a>
            </div>
          </section>
          <section id="about" className={styles.about}>
            <div className={styles.sectionHead}><h2>About me</h2></div>
            <p>
              I’m Sriram S Nambiar, a software developer based in Bengaluru, Karnataka, India.
              Outside of code, I follow Indian aviation. I’m especially interested in
              the Kaveri engine. That’s where the little fan at the top of this page came from.
            </p>
          </section>
        </main>
        <footer>
          <a href={`mailto:${email}`}>{email}</a>
          <a href={github} rel="me">GitHub</a>
          <a href={linkedin} rel="me">LinkedIn</a>
          <Link href="/classic">Classic portfolio</Link>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </div>
  );
}
