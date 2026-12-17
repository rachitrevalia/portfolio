import React, { useState } from 'react';
import Icon from './icons';
import { CV_CONFIG } from '../data/cvConfig';

const OPTIONS = [CV_CONFIG.main, ...CV_CONFIG.tailored];

const toUrl = (file) => `${process.env.PUBLIC_URL}/${file}`;

async function fetchPdf(file) {
  try {
    const res = await fetch(toUrl(file));
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !type.includes('pdf')) return null;
    return await res.blob();
  } catch (e) {
    return null;
  }
}

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function CvSection() {
  const [roleId, setRoleId] = useState(CV_CONFIG.main.id);
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const selected = OPTIONS.find((o) => o.id === roleId) || CV_CONFIG.main;
  const isTailored = selected.id !== CV_CONFIG.main.id;

  const handleDownload = async () => {
    setStatus({ state: 'loading', message: '' });

    let blob = await fetchPdf(selected.file);
    let usedFile = selected.file;
    let fellBack = false;

    if (!blob && isTailored) {
      blob = await fetchPdf(CV_CONFIG.main.file);
      usedFile = CV_CONFIG.main.file;
      fellBack = true;
    }

    if (!blob) {
      setStatus({ state: 'error', message: 'Could not load the CV right now. Please try again or email me.' });
      return;
    }

    saveBlob(blob, usedFile.split('/').pop());
    setStatus({
      state: 'done',
      message: fellBack
        ? `A tailored CV for ${selected.label} is not available yet, so the main CV was downloaded.`
        : 'Download started.',
    });
  };

  return (
    <section id="cv" className="fade-in">
      <h2>Download my CV</h2>
      <div className="cv-card">
        <div className="cv-copy">
          <p>
            Pick the role you are hiring for and I will give you the version of my CV tailored to it.
            If you just want the full picture, choose the main CV.
          </p>
        </div>

        <div className="cv-controls">
          <label htmlFor="cv-role">Role</label>
          <select
            id="cv-role"
            value={roleId}
            onChange={(e) => {
              setRoleId(e.target.value);
              setStatus({ state: 'idle', message: '' });
            }}
          >
            <option value={CV_CONFIG.main.id}>{CV_CONFIG.main.label}</option>
            <optgroup label="Tailored CVs">
              {CV_CONFIG.tailored.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </optgroup>
          </select>

          <p className="cv-desc">{selected.description}</p>

          <button
            className="pd-btn pd-btn-primary cv-btn"
            onClick={handleDownload}
            disabled={status.state === 'loading'}
          >
            <Icon name={status.state === 'done' ? 'check' : 'download'} size={16} />
            {status.state === 'loading'
              ? 'Preparing...'
              : isTailored
              ? `Download ${selected.label} CV`
              : 'Download main CV'}
          </button>

          <p className={`cv-status cv-status-${status.state}`} role="status" aria-live="polite">
            {status.message}
          </p>
        </div>
      </div>
    </section>
  );
}

export default CvSection;