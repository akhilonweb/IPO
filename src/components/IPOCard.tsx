import { Link } from 'react-router-dom';
import type { IPO } from '../data/ipos';
import { dateLabel } from '../data/ipos';
import Cover from './Cover';

export default function IPOCard({ ipo }: { ipo: IPO }) {
  return (
    <Link to={`/ipo/${ipo.slug}`} className="ipo-card">
      <Cover from={ipo.coverFrom} to={ipo.coverTo} label={ipo.name} height={96} />
      <div className="ipo-card-body">
        <div className="ipo-card-name">{ipo.name}</div>
        <p className="ipo-card-hook">{ipo.hook}</p>
        <div className="ipo-card-meta">
          <span>{ipo.sector.toUpperCase()}</span>
          <span aria-hidden="true">·</span>
          <span>{ipo.readMinutes} MIN</span>
          <span aria-hidden="true">·</span>
          <span>{dateLabel(ipo.date)}</span>
        </div>
      </div>
    </Link>
  );
}
