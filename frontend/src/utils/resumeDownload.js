import { PROFILE } from '../data/profileData';

const RESUME_FILENAME = 'Ivine_Shaji_Kakkanat_InfoSec_Resume.pdf';

export async function fetchResumeBytes() {
  const response = await fetch(PROFILE.resumePdfUrl, {
    method: 'GET',
    credentials: 'same-origin',
    cache: 'no-cache',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch resume PDF (HTTP ${response.status})`);
  }

  return response.arrayBuffer();
}

export async function downloadResumePdf() {
  const buffer = await fetchResumeBytes();
  // Use application/octet-stream so Chrome downloads the file directly
  // instead of attempting to open its built-in PDF plugin inside an iframe.
  const blob = new Blob([buffer], { type: 'application/octet-stream' });
  const blobUrl = URL.createObjectURL(blob);

  try {
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = RESUME_FILENAME;
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } finally {
    window.setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 4000);
  }
}
