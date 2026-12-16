import { useEffect, useId, useState } from 'react';
import { CaretDown, Star } from '@phosphor-icons/react';
import { getLocale } from '../../i18n/runtime.js';
import { getCommunity, writeCommunity } from '../../lib/api-client.js';
import './archive-rating.css';

const copy = {
  zh: {
    label: '剧集评分', mine: '我的评分', none: '暂无评分', wait: '开播后可评分',
    votes: n => n + ' 人评分', stars: n => n + ' 星', toggle: '星级分布',
    levels: ['很差', '较差', '还行', '推荐', '力荐'], undo: '撤销', retry: '重试',
    loading: '读取评分中…', saving: '保存中…', error: '评分暂时不可用', failed: '评分未保存，请重试', limited: '操作频繁，请稍后再试',
  },
  en: {
    label: 'Series rating', mine: 'My rating', none: 'Not rated yet', wait: 'Rate after the premiere',
    votes: n => n + (n === 1 ? ' rating' : ' ratings'), stars: n => n + (n === 1 ? ' star' : ' stars'), toggle: 'Rating breakdown',
    levels: ['Poor', 'Fair', 'OK', 'Good', 'Excellent'], undo: 'Undo', retry: 'Retry',
    loading: 'Loading ratings…', saving: 'Saving…', error: 'Ratings unavailable', failed: 'Rating not saved. Try again.', limited: 'Please try again later.',
  },
  th: {
    label: 'คะแนนซีรีส์', mine: 'คะแนนของฉัน', none: 'ยังไม่มีคะแนน', wait: 'ให้คะแนนได้หลังออกอากาศ',
    votes: n => 'ให้คะแนนแล้ว ' + n + ' คน', stars: n => n + ' ดาว', toggle: 'สัดส่วนคะแนน',
    levels: ['แย่มาก', 'ไม่ค่อยดี', 'พอใช้', 'แนะนำ', 'แนะนำมาก'], undo: 'ยกเลิก', retry: 'ลองอีกครั้ง',
    loading: 'กำลังโหลดคะแนน…', saving: 'กำลังบันทึก…', error: 'โหลดคะแนนไม่ได้', failed: 'บันทึกไม่ได้ โปรดลองอีกครั้ง', limited: 'โปรดลองอีกครั้งภายหลัง',
  },
};
const levels = [1, 2, 3, 4, 5];
// Returning to a frame before its write finishes must not restore the old vote.
const pendingWrites = new Map();

function Stars({ average = 0 }) {
  return <span className="rating-stars" aria-hidden="true">
    {levels.map(n => <span key={n}>
      <Star weight="fill" />
      <span style={{ width: Math.min(100, Math.max(0, (average / 2 - n + 1) * 100)) + '%' }}><Star weight="fill" /></span>
    </span>)}
  </span>;
}

// The parent keys this component by series. Never display another film's vote
// while switching frames, even if the previous network request finishes late.
export function ArchiveRating({ seriesId }) {
  const c = copy[getLocale()];
  const path = '/archive/' + encodeURIComponent(seriesId) + '/rating';
  const detailsId = useId();
  const [rating, setRating] = useState(null);
  const [preview, setPreview] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let current = true;
    let timer;
    async function load() {
      const pending = pendingWrites.get(path);
      if (pending) {
        try { await pending; } catch { /* Reload the last saved value on failure. */ }
      }
      if (current) return getCommunity(path);
    }
    load().then(data => {
      if (!current) return;
      if (typeof data?.eligible !== 'boolean') throw Error();
      setRating(data);
      if (!data.eligible && data.opensAt) {
        const delay = Date.parse(data.opensAt) - Date.now();
        timer = setTimeout(() => setReload(n => n + 1), Math.min(2147483647, delay > 0 ? delay + 100 : 10000));
      }
    }).catch(() => { if (current) setError('error'); });
    return () => { current = false; clearTimeout(timer); };
  }, [path, reload]);

  async function submit(stars) {
    if (busy || stars === rating.mine) return;
    setBusy(true);
    setError(null);
    try {
      const pending = writeCommunity(path, stars === null ? { method: 'DELETE' } : { method: 'PUT', body: { stars } });
      pendingWrites.set(path, pending);
      const result = await pending;
      setRating(result);
      if (!result.distribution) setExpanded(false);
    } catch (e) {
      if (e.code === 'rating_closed') {
        setRating(null);
        setReload(n => n + 1);
      } else setError(e.status === 429 ? 'limited' : 'failed');
    } finally {
      pendingWrites.delete(path);
      setPreview(0);
      setBusy(false);
    }
  }

  const selected = preview || rating?.mine || 0;
  return <section className="archive-rating" aria-label={c.label} aria-busy={busy || (!rating && !error)}>
    {!rating ? <div className="rating-line" role="status">{error ? <>
      {c.error} <button type="button" className="rating-link" onClick={() => { setError(null); setReload(n => n + 1); }}>{c.retry}</button>
    </> : c.loading}</div> : !rating.eligible ? <div className="rating-line"><Stars />{c.wait}</div> : <>
      <div className="rating-line">
        {rating.average === null ? <><b>{c.none}</b><span>{c.votes(rating.count)}</span></> : <>
          <strong>{rating.average.toFixed(1)}</strong><Stars average={rating.average} />
          <button type="button" className="rating-breakdown" aria-expanded={expanded} aria-controls={detailsId}
            aria-label={c.votes(rating.count) + ' · ' + c.toggle} onClick={() => setExpanded(!expanded)}>
            {c.votes(rating.count)} <CaretDown aria-hidden="true" weight="bold" />
          </button>
        </>}
      </div>
      {rating.distribution && <div className="rating-bars" hidden={!expanded} id={detailsId}>
        {[5, 4, 3, 2, 1].map(n => {
          const percent = Math.round(100 * rating.distribution[n - 1] / rating.count);
          return <div key={n}><span>{c.stars(n)}</span><span aria-hidden="true"><i style={{ width: percent + '%' }} /></span><span>{percent}%</span></div>;
        })}
      </div>}
      <div className="rating-mine" role="group" aria-label={c.mine}>
        <span>{c.mine}</span>
        <div className="rating-options" onMouseLeave={() => setPreview(0)}>
          {levels.map(n => <button key={n} type="button" aria-label={c.stars(n) + ' · ' + c.levels[n - 1]}
            aria-pressed={rating.mine === n} aria-disabled={busy} className={selected >= n ? 'is-lit' : ''}
            onPointerEnter={e => { if (e.pointerType === 'mouse') setPreview(n); }}
            onClick={() => submit(n)}><Star weight="fill" aria-hidden="true" /></button>)}
        </div>
        <div className="rating-result">
          <span className="rating-feedback" role="status">{busy ? c.saving : c.levels[selected - 1]}</span>
          {rating.mine && <button className="rating-link" type="button" aria-disabled={busy} onClick={() => submit(null)}>{c.undo}</button>}
        </div>
      </div>
      {error && <div className="rating-error" role="alert">{c[error]}</div>}
    </>}
  </section>;
}
