import resumePdfUrl from '../Resume/Resume_Balakrishnan.pdf';

export const RESUME_FILENAME = 'Balakrishnan_Resume.pdf';

export { resumePdfUrl };

/**
 * Triggers a client-side download of the bundled resume PDF.
 * Falls back to opening in a new tab if programmatic download is blocked.
 */
export const downloadResume = () => {
    const link = document.createElement('a');
    link.href = resumePdfUrl;
    link.setAttribute('download', RESUME_FILENAME);
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
