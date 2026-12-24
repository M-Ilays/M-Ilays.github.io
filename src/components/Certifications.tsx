import { Award } from 'lucide-react'
import { certifications } from '../data/content'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section-pad pt-0"
      aria-labelledby="certifications-heading"
    >
      <div className="container-max">
        <SectionHeading
          title="Certifications"
          subtitle="Selected credentials in test automation and AI"
          headingId="certifications-heading"
        />

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((certification, index) => (
            <li key={certification.name}>
              <Reveal delay={index * 60}>
                <article className="card card-lift flex items-start gap-4 p-5 h-full">
                  <span
                    className="flex items-center justify-center w-10 h-10 rounded-lg shrink-0"
                    style={{
                      color: 'var(--sky)',
                      background: 'rgba(56,189,248,0.1)',
                      border: '1px solid rgba(56,189,248,0.25)',
                    }}
                    aria-hidden="true"
                  >
                    <Award size={19} />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold leading-relaxed" style={{ color: 'var(--text)' }}>
                      {certification.name}
                    </h3>
                    <p className="text-xs mt-1.5" style={{ color: 'var(--text-2)' }}>
                      {certification.issuer}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
