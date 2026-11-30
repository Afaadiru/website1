const subjects = [
  "Matematika",
  "Bahasa Indonesia",
  "Bahasa Inggris",
  "Penalaran Umum",
  "Literasi",
  "UTBK–SNBT",
]

/**
 * One-line ticker. The list is rendered three times and the track moves by exactly
 * one group width (-33.3333%), so the loop never jumps. Copies after the first are
 * hidden from assistive tech.
 */
export default function SubjectMarquee() {
  return (
    <div
      className="subject-marquee"
      role="region"
      aria-label="Mata pelajaran yang tersedia"
    >
      <div className="subject-marquee__viewport overflow-hidden whitespace-nowrap">
        <div className="subject-marquee__track flex flex-row items-center">
          {[0, 1, 2].map((copy) => (
            <ul
              className="subject-marquee__group"
              key={copy}
              aria-hidden={copy > 0 ? true : undefined}
            >
              {subjects.map((subject) => (
                <li className="subject-marquee__item" key={subject}>
                  <span className="subject-marquee__name">{subject}</span>
                  <span className="subject-marquee__sep" aria-hidden="true" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
