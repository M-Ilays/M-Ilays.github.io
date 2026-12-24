import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Award, ExternalLink, X } from 'lucide-react'
import {
  certifications,
  linkedInCertificationsUrl,
  type Certification,
} from '../data/certifications'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

const previewableCertifications = certifications.filter(
  (certification) => certification.previewImage,
)

function movePreview(currentId: string, direction: -1 | 1) {
  const currentIndex = previewableCertifications.findIndex(
    (certification) => certification.id === currentId,
  )
  const nextIndex =
    (currentIndex + direction + previewableCertifications.length) %
    previewableCertifications.length

  return previewableCertifications[nextIndex]?.id ?? null
}

export default function Certifications() {
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const activePreview = previewableCertifications.find(
    (certification) => certification.id === activePreviewId,
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (activePreview && !dialog.open) {
      dialog.showModal()
      closeButtonRef.current?.focus()
    } else if (!activePreview && dialog.open) {
      dialog.close()
    }
  }, [activePreview])

  const closePreview = () => setActivePreviewId(null)

  const handlePreviewKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (!activePreviewId) return

    if (event.key === 'ArrowLeft' && previewableCertifications.length > 1) {
      event.preventDefault()
      setActivePreviewId(movePreview(activePreviewId, -1))
    } else if (event.key === 'ArrowRight' && previewableCertifications.length > 1) {
      event.preventDefault()
      setActivePreviewId(movePreview(activePreviewId, 1))
    }
  }

  return (
    <section
      id="certifications"
      className="section-pad pt-0"
      aria-labelledby="certifications-heading"
    >
      <div className="container-max">
        <SectionHeading
          title="Certifications"
          subtitle="Selected credentials in test automation, quality engineering, and AI"
          headingId="certifications-heading"
        />

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certification, index) => (
            <li key={certification.id}>
              <Reveal delay={index * 50}>
                <CertificationCard
                  certification={certification}
                  onPreview={() => setActivePreviewId(certification.id)}
                />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center">
          <a
            href={linkedInCertificationsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost justify-center"
            aria-label="View all certifications on LinkedIn"
          >
            View All Certifications
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="credential-dialog"
        aria-labelledby="credential-preview-title"
        onCancel={(event) => {
          event.preventDefault()
          closePreview()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePreview()
        }}
        onKeyDown={handlePreviewKeyDown}
        onClose={() => setActivePreviewId(null)}
      >
        {activePreview && (
          <div className="credential-dialog__content">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--sky)' }}>
                  Certificate preview
                </p>
                <h2
                  id="credential-preview-title"
                  className="mt-2 text-lg font-bold leading-snug"
                  style={{ color: 'var(--text)' }}
                >
                  {activePreview.title}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="credential-dialog__close"
                onClick={closePreview}
                aria-label="Close certificate preview"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <img
              src={activePreview.previewImage}
              alt={`Certificate image for ${activePreview.title}`}
              className="credential-dialog__image"
            />

            {previewableCertifications.length > 1 && (
              <div className="mt-4 flex justify-between gap-3">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setActivePreviewId(movePreview(activePreview.id, -1))}
                  aria-label="Show previous certificate"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  Previous
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setActivePreviewId(movePreview(activePreview.id, 1))}
                  aria-label="Show next certificate"
                >
                  Next
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  )
}

interface CertificationCardProps {
  certification: Certification
  onPreview: () => void
}

function CertificationCard({ certification, onPreview }: CertificationCardProps) {
  return (
    <article className="card card-lift certification-card flex h-full flex-col p-5 sm:p-6">
      <div className="mb-5 flex min-h-10 items-center justify-between gap-4">
        <div
          role="group"
          aria-label={`${certification.issuer} issuer logos`}
          className="flex items-center gap-3"
        >
          {certification.logos.map((logo) => (
            <img
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              loading="lazy"
              decoding="async"
              className="certification-logo"
            />
          ))}
        </div>
        <Award size={18} style={{ color: 'var(--sky)' }} aria-hidden="true" />
      </div>

      <h3 className="text-base font-bold leading-snug" style={{ color: 'var(--text)' }}>
        {certification.title}
      </h3>
      <p className="mt-2 text-sm font-medium" style={{ color: 'var(--text-2)' }}>
        {certification.issuer}
      </p>

      {certification.completedAt && (
        <p className="mt-4 text-xs" style={{ color: 'var(--text-3)' }}>
          <time dateTime={certification.completedAt}>
            Completed {new Date(`${certification.completedAt}T00:00:00`).toLocaleDateString(
              'en',
              { year: 'numeric', month: 'long' },
            )}
          </time>
        </p>
      )}

      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${certification.title} skills`}>
        {certification.skills.map((skill) => (
          <li key={skill} className="tag">
            {skill}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
        {certification.credentialUrl && (
          <a
            href={certification.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: 'var(--sky)' }}
            aria-label={`Verify ${certification.title}`}
          >
            Verify Credential
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        )}

        {certification.courseUrl && (
          <a
            href={certification.courseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: 'var(--sky)' }}
            aria-label={`${certification.courseAction ?? 'View Course'}: ${certification.title}`}
          >
            {certification.courseAction ?? 'View Course'}
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        )}

        {certification.previewImage && (
          <button
            type="button"
            onClick={onPreview}
            className="inline-flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: 'var(--text-2)' }}
            aria-label={`Preview ${certification.title}`}
          >
            Preview Certificate
          </button>
        )}
      </div>

      {!certification.previewImage && (
        <p className="mt-3 text-xs" style={{ color: 'var(--text-3)' }}>
          Certificate image not available
        </p>
      )}
    </article>
  )
}
