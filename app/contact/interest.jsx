'use client';
import { useEffect, useRef } from 'react';

const OPTIONS = { wellness: 'Wellness session', coaching: 'Coaching', unsure: 'Not sure yet' };

// The services page links here with ?interest=wellness|coaching; preselect that option.
export default function Interest() {
  const ref = useRef(null);
  useEffect(() => {
    const pick = new URLSearchParams(location.search).get('interest');
    if (pick in OPTIONS) ref.current.value = OPTIONS[pick];
  }, []);
  return (
    <div className="field field--full"><label htmlFor="f-service">Service</label>
      <select id="f-service" name="service" ref={ref} defaultValue={OPTIONS.unsure}>
        {Object.values(OPTIONS).map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}
