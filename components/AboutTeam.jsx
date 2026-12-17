'use client';
// "Meet the brilliant minds": cards with a drop-shaped + button. Clicking opens a dialog with the
// full bio. NAMES, TITLES AND BIOS ARE DUMMY TEXT until the real team details are supplied.
import { useEffect, useRef, useState } from 'react';
import LLink from './LLink';
import { useLang } from './LangProvider';

const UI = {
  en: { more: 'Read more about', close: 'Close', learn: 'Learn more' },
  da: { more: 'Læs mere om', close: 'Luk', learn: 'Læs mere' },
};

export const TEAM = [
  { id: 'founder', da: { role: "Grundlægger og softwareingeniør", bio: ["Waqar er grundlæggeren af Himalayan Drop og softwareingeniør fra VIA University College i Danmark.", "Han startede brandet, fordi han ville have shilajit, han kunne tjekke: hvor det kommer fra, hvordan det håndteres, og hvad et uafhængigt laboratorium fandt i det.", "Han leder brandet, hjemmesiden og samarbejdet med hver eneste partner, fra bjerget til glasset.", "Hans fokus på åbenhed er det, der lader hver kunde se, hvor deres shilajit kommer fra, og stole på, hvad der er i glasset."] }, name: 'Waqar Ahmed', role: 'Founder and software engineer', photo: '/images/about/waqar.webp', photo2: '/images/about/waqar-mountain.webp',
    short: 'Founder of Himalayan Drop and software engineer from VIA University College, Denmark.',
    bio: ['Waqar is the founder of Himalayan Drop and a software engineer from VIA University College in Denmark.', 'He started the brand because he wanted shilajit he could check: where it comes from, how it is handled and what an independent lab found in it.', 'He leads the brand, the website and the relationship with every partner, from the mountain to the jar.', 'His focus on openness is what lets every customer see where their shilajit comes from and trust what is in the jar.'] },
  { id: 'greek1', da: { role: "Traditionel Unani-behandler", bio: ["Haroon Ur Rashid er Unani-behandler og registreret hos Pakistans National Council for Tibb. Hans arbejde har rod i Unani, den græsk-arabiske lægetradition.", "Han har mere end 30 års erfaring med at hjælpe mænd og kvinder med fertilitetsudfordringer. Hans fagområder omfatter også seksuel sundhed, mænds hormonelle sundhed og fordøjelsen.", "Som en central del af Himalayan Drops forsknings- og formuleringsteam bruger Haroon denne erfaring, når han undersøger traditionelle ingredienser og udvikler produktformler. Hans bidrag handler om, hvordan ingredienserne er blevet brugt i Unani-praksis, hvorfor behandlere vælger dem, og hvad der styrer, hvordan de bruges sammen.", "Hans dybe traditionelle viden holder det, vi laver, forankret i, hvordan ingredienserne længe er blevet forstået, og lader os beskrive dem ærligt for vores kunder."] }, name: 'Haroon Ur Rashid', role: 'Traditional Unani Medicine Practitioner', photo: '/images/about/haroon-desk.webp', photo2: '/images/about/haroon-studio.webp', tall: true, page: '/about/haroon-ur-rashid/',
    short: 'Unani medicine practitioner in our research and formulation team.',
    bio: ['Haroon Ur Rashid is a Unani medicine practitioner registered with Pakistan\u2019s National Council for Tibb. His work is rooted in Unani, the Greco-Arabic tradition of medicine.',
      'He brings more than 30 years of experience supporting men and women with fertility concerns. His areas of focus also include sexual health, men\u2019s hormonal health and digestive health.',
      'As a core member of Himalayan Drop\u2019s research and formulation team, Haroon draws on this experience when researching traditional ingredients and developing product formulations. His contribution centres on how ingredients have been used in Unani practice, the reasons practitioners select them and the considerations that guide their use together.',
      'His depth of traditional knowledge helps keep what we make grounded in how these ingredients have long been understood, and lets us describe them to customers honestly.'] },
  { id: 'greek2', da: { role: "Specialist i græsk medicin og urtekyndig", bio: ["Nikos er urtekyndig og arbejder med traditionelle tilberedningsmetoder, og hvad de betyder for et moderne, kontrolleret produkt.", "Han gennemgår vores procesnoter, fra rå resin til det færdige glas.", "Hans blik for processen betyder, at kunderne får et produkt, der er tilberedt med omhu og tjekket i hvert trin."] }, name: 'Dr. Nikos Stavrou', role: 'Greek medicine specialist and herbalist',
    short: 'Herbalist who bridges traditional preparation and modern quality control.',
    bio: ['Nikos is a herbalist who works with traditional preparation methods and what they mean for a modern, controlled product.', 'He reviews our process notes, from raw resin to the finished jar.', 'His eye for process means customers receive a product that is prepared with care and checked at every step.'] },
  { id: 'nutri', da: { role: "Fitness- og trivselscoach, UK", bio: ["Nasir er fitness- og trivselscoach med base i Storbritannien. Han har et Level 4 Certificate in Nutrition for Weight Management and Athletic Performance.", "Han ser på Himalayan Drop ud fra træning og hverdagens rutiner: hvordan et dagligt kosttilskud passer ind, og hvordan vi beskriver det klart og ærligt.", "Han hjælper teamet med at holde vores råd praktiske og inden for reglerne.", "Hans praktiske blik hjælper kunderne med at få et dagligt ritual til at passe ind i det virkelige liv, med råd der er klare, realistiske og ansvarlige."] }, name: 'Nasir Usman', role: 'Fitness and wellbeing coach, UK', photo: '/images/about/nasir.webp', photo2: '/images/about/nasir-gym.webp',
    short: 'Fitness and wellbeing coach with a Level 4 Certificate in Nutrition.',
    bio: ['Nasir is a fitness and wellbeing coach based in the UK. He holds a Level 4 Certificate in Nutrition for Weight Management and Athletic Performance.', 'He looks at Himalayan Drop from the point of view of training and everyday routines: how a daily supplement fits in, and how we describe it clearly and honestly.', 'He helps the team keep our guidance practical and within the rules.', 'His practical view helps customers fit a daily ritual into real life, with advice that stays clear, realistic and responsible.'] },
  { id: 'mine', da: { role: "Mineingeniør og iværksætter", bio: ["Anwar Ul Haq er pakistansk mineingeniør og international iværksætter med 3 til 5 års faglig og forretningsmæssig erfaring inden for mineralforarbejdning, udvikling af naturressourcer, rensning af shilajit, produktion og international handel.", "Han har en bachelorgrad i mineingeniørvidenskab fra University of Engineering and Technology (UET) i Lahore og kombinerer sin ingeniørbaggrund med praktisk erfaring i mineralforarbejdning og udvikling af naturlige sundhedsprodukter.", "Som vores mineingeniør leder han arbejdet i hele værdikæden: indsamling af shilajit i Himalayas høje bjerge i Skardu og Gilgit-Baltistan, og derefter rensning, forarbejdning, produktion, kvalitetsstyring, produktudvikling og international distribution.", "Hans ingeniørfaglighed og praktiske kendskab til hele kæden er uvurderlig for at holde vores shilajit ren, sporbar og ensartet, så hver kunde får et produkt, de kan stole på."] }, name: 'Anwar Ul Haq', role: 'Mining Engineer, Entrepreneur', photo: '/images/about/anwar.webp', tall: true,
    short: 'Pakistani mining engineer who leads our work from the mountain to the jar.',
    bio: ['Anwar Ul Haq is a Pakistani mining engineer and international entrepreneur with 3 to 5 years of professional and business experience, specialising in mineral processing, natural resource development, shilajit purification, manufacturing and international trade.',
      'He holds a Bachelor\u2019s degree in Mining Engineering from the University of Engineering and Technology (UET), Lahore, and combines that engineering background with hands-on experience in mineral processing and the development of natural health products.',
      'As our mining engineer, he leads operations across the whole value chain: sourcing Himalayan shilajit in the high-altitude mountains of Skardu and Gilgit-Baltistan, then purification, processing, manufacturing, quality management, product development and international distribution.', 'His engineering expertise and hands-on knowledge of the whole chain will be invaluable in keeping our shilajit pure, traceable and consistent, so every customer receives a product they can trust.'] },
];

const Drop = () => (
  <svg viewBox="0 0 48 56" width="34" height="40" aria-hidden="true">
    <path className="ab-dp" d="M24 3C24 3 7 22 7 34a17 17 0 0 0 34 0C41 22 24 3 24 3Z" />
    <path className="ab-pl" d="M24 27v14M17 34h14" />
  </svg>
);

function Portrait({ p }) {
  return p.photo
    ? <img src={p.photo} alt={p.name} loading="lazy" />
    : <span className="ab-sil" role="img" aria-label={p.name}><svg viewBox="0 0 100 100"><circle cx="50" cy="36" r="17" /><path d="M14 96c2-24 17-37 36-37s34 13 36 37Z" /></svg></span>;
}

export default function AboutTeam() {
  const [open, setOpen] = useState(null);
  const back = useRef(null);
  const lang = useLang();
  const ui = UI[lang] || UI.en;
  const loc = (x) => (lang === 'da' && x.da ? { ...x, ...x.da } : x);
  const team = TEAM.map(loc);
  const p = team.find((x) => x.id === open);

  useEffect(() => {
    if (!open) return;
    const k = (e) => { if (e.key === 'Escape') setOpen(null); };
    document.addEventListener('keydown', k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Smooth scrolling would otherwise take the mouse wheel and the bio could not be scrolled.
    window.__lenis?.stop();
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = prev; window.__lenis?.start(); back.current?.focus(); };
  }, [open]);

  return (
    <>
      <ul className="ab-team">
        {team.map((x) => (
          <li key={x.id} className="ab-card">
            <div className="ab-ph">
              <Portrait p={x} />
              <button type="button" className="ab-plus" aria-label={`${ui.more} ${x.name}`} onClick={(e) => { back.current = e.currentTarget; setOpen(x.id); }}><Drop /></button>
            </div>
            <div className="ab-ct">
              <h3>{x.name}</h3>
              <p>{x.role}</p>
            </div>
          </li>
        ))}
      </ul>

      {p && (
        <div className="ab-modal" onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}>
          <div className="ab-dlg" role="dialog" aria-modal="true" aria-label={p.name} data-lenis-prevent="">
            <button type="button" className="ab-x" aria-label={ui.close} onClick={() => setOpen(null)} autoFocus>
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M5 5l14 14M19 5 5 19" /></svg>
            </button>
            <div className={`ab-dph${p.tall ? ' tall' : ''}`}><Portrait p={{ ...p, photo: p.photo2 || p.photo }} /></div>
            <div className="ab-dbody">
              <h3>{p.name}</h3>
              <strong>{p.role}</strong>
              <div className="ab-dscroll">{p.bio.map((t, i) => <p key={i}>{t}</p>)}</div>
              {p.page && <LLink href={p.page} className="ab-learn" onClick={() => setOpen(null)}>{ui.learn}</LLink>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
