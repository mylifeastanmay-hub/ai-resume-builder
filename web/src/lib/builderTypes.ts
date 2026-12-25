export interface ResumeExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface ResumeProjectItem {
  id: string;
  name: string;
  techStack: string;
  link: string;
  bullets: string[];
}

export interface ResumeEducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface ResumeSkillGroup {
  id: string;
  category: string;
  items: string;
}

export interface StructuredResume {
  contact: {
    fullName: string;
    headline: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    portfolio: string;
  };
  summary: string;
  experience: ResumeExperienceItem[];
  projects: ResumeProjectItem[];
  education: ResumeEducationItem[];
  skills: ResumeSkillGroup[];
}

export const RESUME_STORAGE_KEY = 'resumefit_ats_builder_v2';

export function serializeResumeToText(resume: StructuredResume): string {
  const lines: string[] = [];

  lines.push(resume.contact.fullName);
  if (resume.contact.headline) lines.push(resume.contact.headline);

  const contactParts = [
    resume.contact.email,
    resume.contact.phone,
    resume.contact.location,
    resume.contact.linkedin,
    resume.contact.github,
    resume.contact.portfolio,
  ].filter(Boolean);
  if (contactParts.length > 0) lines.push(contactParts.join(' | '));

  if (resume.summary.trim()) {
    lines.push('', 'SUMMARY', resume.summary.trim());
  }

  if (resume.skills.length > 0) {
    lines.push('', 'TECHNICAL SKILLS');
    resume.skills.forEach((g) => {
      if (g.category.trim() || g.items.trim()) {
        lines.push(`${g.category}: ${g.items}`);
      }
    });
  }

  if (resume.experience.length > 0) {
    lines.push('', 'EXPERIENCE');
    resume.experience.forEach((exp) => {
      lines.push(`${exp.role} — ${exp.company} (${exp.location}) | ${exp.period}`);
      exp.bullets.forEach((b) => {
        if (b.trim()) lines.push(`• ${b.trim()}`);
      });
    });
  }

  if (resume.projects.length > 0) {
    lines.push('', 'PROJECTS');
    resume.projects.forEach((proj) => {
      lines.push(`${proj.name} | ${proj.techStack}${proj.link ? ` | ${proj.link}` : ''}`);
      proj.bullets.forEach((b) => {
        if (b.trim()) lines.push(`• ${b.trim()}`);
      });
    });
  }

  if (resume.education.length > 0) {
    lines.push('', 'EDUCATION');
    resume.education.forEach((edu) => {
      lines.push(`${edu.degree} — ${edu.institution} | ${edu.period}`);
      if (edu.details.trim()) lines.push(edu.details.trim());
    });
  }

  return lines.join('\n').trim();
}

export function createEmptyResume(): StructuredResume {
  return {
    contact: {
      fullName: '',
      headline: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
      portfolio: '',
    },
    summary: '',
    experience: [
      {
        id: 'exp-1',
        role: '',
        company: '',
        location: '',
        period: '',
        bullets: [''],
      },
    ],
    projects: [
      {
        id: 'proj-1',
        name: '',
        techStack: '',
        link: '',
        bullets: [''],
      },
    ],
    education: [
      {
        id: 'edu-1',
        degree: '',
        institution: '',
        period: '',
        details: '',
      },
    ],
    skills: [
      { id: 'skill-1', category: 'Languages & Frameworks', items: '' },
      { id: 'skill-2', category: 'Cloud & Infrastructure', items: '' },
    ],
  };
}
