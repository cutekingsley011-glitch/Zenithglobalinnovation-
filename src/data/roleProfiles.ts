import { ROLE_PROFILES_PART_1, type CustomRoleProfile } from './roleProfilesPart1';
import { ROLE_PROFILES_PART_2 } from './roleProfilesPart2';

export type { CustomRoleProfile };

export const ALL_ROLE_PROFILES: Record<string, CustomRoleProfile> = {
  ...ROLE_PROFILES_PART_1,
  ...ROLE_PROFILES_PART_2,
};

export const academicFor = (title: string, sector: string): string => {
  if (['Virtual Assistant', 'Customer Service Representative', 'Data Entry Specialist'].includes(title)) {
    return "A minimum of a secondary-school qualification or OND/Certificate is acceptable; an HND, diploma or bachelor's degree in Business Administration, Office Administration, Communications, Management or a related discipline is an advantage.";
  }
  if (['Junior Developer', 'Web Designer'].includes(title)) {
    return "A minimum of an OND/HND, diploma or bachelor's degree in Computer Science, Software Engineering, Information Technology, Web Development, Graphic Design, Interaction Design or a related technical/design discipline; equivalent professional training may also be considered.";
  }
  if (['Bookkeeper', 'Payroll Administrator', 'Accounts Receivable Specialist'].includes(title)) {
    return "A minimum of an OND/HND or bachelor's degree in Accounting, Finance, Economics, Business Administration or a related discipline; accounting certifications or professional training are strongly valued.";
  }
  if (sector === 'Financial Services' || sector === 'Finance & Business Intelligence') {
    return "A bachelor's degree in Accounting, Finance, Economics, Business, Mathematics, Statistics or a closely related discipline is normally required; HND/OND plus substantial relevant experience and recognized professional qualifications may be considered for appropriate positions.";
  }
  if (sector === 'Senior Technical Roles') {
    return "A bachelor's degree in Computer Science, Software Engineering, Information Technology, Cybersecurity, Data Science, Mathematics, Engineering or a related technical discipline is preferred; HND/OND, recognized technical diplomas and substantial demonstrable experience may be considered for suitable roles.";
  }
  if (sector === 'Marketing & Creative Leadership' || sector === 'Digital Marketing Services') {
    return "A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.";
  }
  if (sector === 'Operations & HR Leadership' || sector === 'Administrative Solutions') {
    return "A bachelor's degree in Business Administration, Human Resources, Management, Industrial Relations, Public Administration, Psychology or a related discipline is preferred; HND/OND or an equivalent diploma with relevant experience may be considered for appropriate positions.";
  }
  if (sector === 'Specialized Consulting Roles') {
    return "A bachelor's degree in Business Administration, Management, Economics, Engineering, Information Systems, Data/Analytics, Law or another discipline relevant to the consulting specialty is preferred; HND/OND or professional qualifications plus strong consulting experience may be considered.";
  }
  if (sector === 'Customer Success & Sales Leadership') {
    return "A bachelor's degree in Business Administration, Marketing, Communications, Sales, Economics, Management or a related discipline is preferred; HND/OND or equivalent professional qualifications may be considered with substantial client-facing or commercial experience.";
  }
  if (sector === 'Additional High-Value Roles') {
    return "A bachelor's degree, HND or equivalent professional qualification in the discipline most relevant to the position is preferred. For specialized roles, relevant postgraduate study, professional certification or a recognized industry qualification may strengthen an application.";
  }
  return "A bachelor's degree, HND, OND, diploma or recognized professional qualification in a field related to the position is preferred, with equivalent practical experience considered where appropriate.";
};

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export interface HydratedRoleDetail {
  focus: string;
  seoTitleSuffix: string;
  metaDescription: string;
  overview: string;
  responsibilities: string[];
  qualifications: string[];
  deliverables: string[];
  success: string;
}

export function buildHydratedRoleDetail(
  title: string,
  sector: string,
  fallbackFocus: string
): HydratedRoleDetail {
  const custom = ALL_ROLE_PROFILES[title];
  const academic = academicFor(title, sector);

  if (custom) {
    return {
      focus: custom.searchSubtitle,
      seoTitleSuffix: custom.seoTitleSuffix,
      metaDescription: custom.metaDescription,
      overview: custom.overview,
      responsibilities: [...custom.responsibilities],
      qualifications: [academic, ...custom.qualifications],
      deliverables: [...custom.deliverables],
      success: custom.success,
    };
  }

  return {
    focus: fallbackFocus,
    seoTitleSuffix: sector,
    metaDescription: `100% remote ${title} role focused on ${fallbackFocus}. Transparent compensation & direct application at Zenith Global Innovation.`,
    overview: `The ${title} is a 100% remote role at Zenith Global Innovation centered on ${fallbackFocus}.`,
    responsibilities: [
      `Deliver measurable outcomes across ${fallbackFocus} for global remote teams and enterprise clients.`,
    ],
    qualifications: [academic],
    deliverables: [sector],
    success: `Success means consistent remote execution and measurable impact across ${fallbackFocus}.`,
  };
}

export function buildJobDescriptionHtml(detail: HydratedRoleDetail): string {
  const paragraphs = detail.overview
    .split(/\n\s*\n/)
    .map(p => p.trim())
    .filter(Boolean)
    .map(p => `<p>${escapeHtml(p)}</p>`)
    .join('');

  const responsibilitiesList = detail.responsibilities
    .map(item => `<li>${escapeHtml(item)}</li>`)
    .join('');

  const qualificationsList = detail.qualifications
    .map(item => `<li>${escapeHtml(item)}</li>`)
    .join('');

  const deliverablesText = detail.deliverables.length
    ? `<p><strong>Core Focus Areas &amp; Deliverables:</strong> ${detail.deliverables.map(escapeHtml).join(' · ')}</p>`
    : '';

  return `${paragraphs}<h3>Key Responsibilities</h3><ul>${responsibilitiesList}</ul><h3>Qualifications</h3><ul>${qualificationsList}</ul>${deliverablesText}<h3>What Success Looks Like</h3><p>${escapeHtml(detail.success)}</p>`;
}
