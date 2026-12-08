import { useEffect } from 'react';
import type { Progress } from '../progress';
import { iconUrl } from '../icon';
import { formatRoute } from '../router';
import { stages as courseStages, type Stage } from '../stages';
import { slideNumber, t } from '../strings';
import { SketchLine, SketchRect } from './sketch';
import type { PartMeta } from './types';

type Props = { course: { slug: string; title: string }; parts: PartMeta[]; progress: Record<number, Progress>; stages?: Stage[] };

type Group = { title: string | null; parts: PartMeta[] };

/** The Parts under their stage titles, in order; Parts no stage names go last with no title. With no stages, one untitled group. */
function groupsOf(parts: PartMeta[], stages: Stage[]): Group[] {
  if (stages.length === 0) return [{ title: null, parts }];
  const named = new Set<number>();
  const groups = stages.map((stage) => {
    const inStage = parts.filter((part) => !named.has(part.part) && stage.from <= part.part && part.part <= stage.to);
    inStage.forEach((part) => named.add(part.part));
    return { title: stage.title, parts: inStage };
  }).filter((group) => group.parts.length > 0);
  const rest = parts.filter((part) => !named.has(part.part));
  return rest.length > 0 ? [...groups, { title: null, parts: rest }] : groups;
}

export function Home({ course, parts, progress, stages = courseStages }: Props) {
  const language = parts[0]?.language ?? 'en';
  const groups = groupsOf(parts, stages);
  const contents = language === 'th' ? 'สารบัญ' : 'Contents';
  // A link to one lesson (`#lesson-3`) opened directly: the section exists only after this render.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView?.();
  }, []);
  return (
    <main className="rs-home">
      <header>
        {iconUrl ? <img className="rs-home-icon" src={iconUrl} alt="" draggable={false} /> : null}
        <h1>{course.title}</h1>
        <p className="rs-muted">{t(language, 'homeSubtitle')}</p>
      </header>
      {groups.some((group) => group.title) ? (
        <nav id="contents" className="rs-toc" aria-label={contents}>
          {groups.map((group, index) => (group.title ? <a key={index} href={`#lesson-${index}`}>{group.title}</a> : null))}
        </nav>
      ) : null}
      {groups.map((group, index) => (
        <section key={index} id={`lesson-${index}`}>
          {group.title ? (
            <div className="rs-stage-head">
              <h2 className="rs-stage-title">{group.title}</h2>
              <a href="#contents">↑ {contents}</a>
            </div>
          ) : null}
        <ul className="rs-cards">
          {group.parts.map((part) => {
          const furthest = progress[part.part]?.furthest;
          const reached = furthest ? slideNumber(furthest) : null;
          const share = reached ? Math.min(1, reached / Math.max(1, part.slideCount)) : 0;
          return (
            <li key={part.part}>
              <a className="rs-card" href={formatRoute({ name: 'part', part: part.part })}>
                <svg className="rs-card-frame" viewBox="0 0 300 170" preserveAspectRatio="none" aria-hidden="true">
                  <SketchRect seedKey={`home/${part.slug}`} x={4} y={4} w={292} h={162} stroke="#2b2b2b" strokeWidth={1.4} />
                </svg>
                <span className="rs-card-kicker">Part {part.part}</span>
                <span className="rs-card-title">{part.title}</span>
                <span className="rs-muted">{t(part.language, 'slides', { n: part.slideCount })}</span>
                <span className="rs-muted">{reached ? t(part.language, 'readTo', { n: reached }) : t(part.language, 'notStarted')}</span>
                {reached ? (
                  <svg className="rs-card-progress" data-progress={share.toFixed(2)} viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">
                    <SketchLine seedKey={`progress/${part.slug}`} x1={1} y1={3} x2={1 + share * 98} y2={3} stroke="#4a86c5" strokeWidth={2.2} roughness={0.6} />
                  </svg>
                ) : null}
              </a>
            </li>
          );
        })}
        </ul>
        </section>
      ))}
    </main>
  );
}
