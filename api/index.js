var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});

// backend/serverless.ts
import express from "express";

// backend/index.ts
import { Router } from "express";
import path4 from "path";
import dns from "dns";
import crypto2 from "crypto";

// backend/db.ts
import fs from "fs";
import path from "path";

// data/db.json
var db_default = {
  applications: [
    {
      name: "Jordan Bell",
      email: "zenithglobalinnovationhq@protonmail.com",
      phone: "+1 (555) 321-9876",
      jobId: "eng-director",
      jobTitle: "Director of Global Engineering",
      country: "United States",
      nationality: "American",
      gender: "Non-binary",
      availability: "Within 2 weeks",
      education: "Bachelor of Science",
      field: "Software Engineering",
      experience: "6 years",
      address: "123 Market St, San Francisco, CA",
      resumePath: "applications/resumes/demo-resume.pdf",
      signature: "Jordan Bell",
      preferredChannel: "Telegram",
      contactHandle: "@JordanBellDev",
      dob: "1994-08-12",
      expectedSalary: "Open / Negotiable",
      employer: "Not specified",
      currentTitle: "Not specified",
      source: "Direct",
      additionalRoles: [],
      reference: "ZGI-2026-Y80VS6",
      status: "Application Received",
      submittedAt: "2026-10-25T20:47:01.745Z",
      estimatedResponseDate: "2026-10-30",
      companyEmail: "zenithglobalinnovationhq@protonmail.com",
      emailSent: false,
      emailError: "Email confirmation pending: configure an active email provider (Resend or Brevo) in Admin Portal",
      id: "app_mvoatgtu_79vnllw"
    },
    {
      name: "Sarah Connor",
      email: "zenithglobalinnovationhq@protonmail.com",
      phone: "+1 (555) 777-8888",
      jobId: "eng-director",
      jobTitle: "Director of Global Engineering",
      country: "United Kingdom",
      nationality: "British",
      gender: "Female",
      source: "remoteok",
      additionalRoles: [
        "Lead Software Architect",
        "Chief Technology Officer (CTO)"
      ],
      expectedSalary: "$190,000 / year",
      availability: "Immediate",
      signature: "Sarah Connor",
      preferredChannel: "Telegram",
      contactHandle: "@SarahConnorTech",
      dob: "1991-03-22",
      education: "Master of Engineering",
      field: "Computing",
      experience: "10 years",
      address: "10 Downing Street, London",
      employer: "Cyberdyne Systems",
      currentTitle: "Principal Staff Engineer",
      resumePath: "applications/resumes/demo-resume.pdf",
      reference: "ZGI-2026-HZMJTU",
      status: "Application Received",
      submittedAt: "2026-10-25T19:09:24.702Z",
      estimatedResponseDate: "2026-10-30",
      companyEmail: "zenithglobalinnovationhq@protonmail.com",
      emailSent: true,
      emailError: "",
      id: "app_mvo7bxi6_51ugp40"
    },
    {
      jobId: "eng-director",
      jobTitle: "Director of Global Engineering",
      name: "Marcus Vance",
      email: "zenithglobalinnovationhq@protonmail.com",
      phone: "+1 (555) 392-8172",
      country: "United States",
      nationality: "American",
      dob: "1988-06-15",
      gender: "Male",
      address: "742 Evergreen Terrace, Springfield, OR",
      expectedSalary: "$185,000 / year",
      availability: "2026-11-15",
      education: "Master of Science in Computer Science",
      field: "Software Engineering & Distributed Systems",
      experience: "12+ years",
      employer: "Vance Technologies Global",
      currentTitle: "Principal Infrastructure Architect",
      resumePath: "applications/resumes/demo-resume.pdf",
      signature: "Marcus Vance",
      preferredChannel: "Telegram",
      contactHandle: "@MarcusVanceEng",
      reference: "ZGI-2026-7WE198",
      status: "Shortlisted",
      submittedAt: "2026-10-23T19:21:17.150Z",
      estimatedResponseDate: "2026-10-28",
      companyEmail: "zenithglobalinnovationhq@protonmail.com",
      emailSent: true,
      emailError: "",
      id: "app_mvlcvhwe_phn8q3e",
      interviewChannel: "Telegram",
      interviewContact: "@ZenithTalentLead",
      interviewDeadline: "Within 48 hours of receipt"
    },
    {
      jobId: "eng-director",
      jobTitle: "Director of Global Engineering",
      name: "Marcus Vance",
      email: "zenithglobalinnovationhq@protonmail.com",
      phone: "+1 (555) 392-8172",
      country: "United States",
      nationality: "American",
      dob: "1988-06-15",
      gender: "Male",
      address: "742 Evergreen Terrace, Springfield, OR",
      expectedSalary: "$185,000 / year",
      availability: "2026-11-15",
      education: "Master of Science in Computer Science",
      field: "Software Engineering & Distributed Systems",
      experience: "12+ years",
      employer: "Vance Technologies Global",
      currentTitle: "Principal Infrastructure Architect",
      resumePath: "applications/resumes/demo-resume.pdf",
      signature: "Marcus Vance",
      preferredChannel: "Telegram",
      contactHandle: "@MarcusVanceEng",
      reference: "ZGI-2026-27RAIK",
      status: "Application Received",
      submittedAt: "2026-10-23T19:20:42.163Z",
      estimatedResponseDate: "2026-10-28",
      companyEmail: "zenithglobalinnovationhq@protonmail.com",
      emailSent: false,
      emailError: "Email confirmation pending: configure an active email provider (Resend or Brevo) in Admin Portal",
      id: "app_mvlcuqwk_9pcino4"
    },
    {
      name: "Evelyn Reed",
      email: "zenithglobalinnovationhq@protonmail.com",
      phone: "+1 (312) 555-0144",
      country: "United States",
      nationality: "American",
      dob: "1992-06-15",
      gender: "Female",
      address: "400 N Michigan Ave, Chicago, IL 60611",
      jobId: "executive-leadership-positions-senior-project-manager",
      jobTitle: "Senior Project Manager",
      desiredRole: "Senior Project Manager",
      expectedSalary: "$135,000",
      availability: "2026-11-01",
      education: "Master of Science",
      field: "Project Management & Systems Engineering",
      experience: "7",
      employer: "Summit Global Consulting",
      currentTitle: "Senior Project Manager",
      resumePath: "applications/resumes/sample.pdf",
      resumeName: "Evelyn_Reed_Resume.pdf",
      signature: "Evelyn Reed",
      applicationDate: "2026-10-22",
      reference: "ZGI-2026-DG2OYQ",
      status: "Application Received",
      submittedAt: "2026-10-22T22:53:32.957Z",
      estimatedResponseDate: "2026-10-27",
      companyEmail: "zenithglobalinnovationhq@protonmail.com",
      emailSent: true,
      emailError: "",
      id: "app_mvk50m8u_9dfkxqg"
    },
    {
      name: "Jonathan Vance",
      email: "zenithglobalinnovationhq@protonmail.com",
      phone: "+1 (212) 555-0199",
      country: "United States",
      nationality: "American",
      jobId: "senior-technical-roles-lead-software-architect",
      jobTitle: "Lead Software Architect",
      desiredRole: "Lead Software Architect",
      signature: "Jonathan Vance",
      resumePath: "applications/resumes/sample.pdf",
      reference: "ZGI-2026-MK3GHQ",
      status: "Under Review",
      submittedAt: "2026-10-22T22:35:51.403Z",
      estimatedResponseDate: "2026-10-27",
      companyEmail: "zenithglobalinnovationhq@protonmail.com",
      emailSent: true,
      emailError: "",
      id: "app_mvk4dv58_f9g8mxn"
    },
    {
      name: "David Sterling",
      email: "zenithglobalinnovationhq@protonmail.com",
      phone: "+1 415-555-0199",
      country: "United States",
      nationality: "American",
      jobId: "senior-technical-roles-senior-full-stack-developer",
      jobTitle: "Senior Full Stack Developer",
      desiredRole: "Senior Full Stack Developer",
      signature: "David Sterling",
      resumePath: "applications/resumes/sample.pdf",
      reference: "ZGI-2026-UX96K9",
      status: "Under Review",
      submittedAt: "2026-10-22T22:28:16.641Z",
      estimatedResponseDate: "2026-10-27",
      companyEmail: "zenithglobalinnovationhq@protonmail.com",
      emailSent: false,
      emailError: "Email confirmation pending: configure an active email provider (Resend or Brevo) in Admin Portal",
      id: "app_mvk4448x_92nz1aw"
    },
    {
      name: "Marcus Vance",
      email: "zenithglobalinnovationhq@protonmail.com",
      phone: "+1 (555) 234-5678",
      country: "United States",
      nationality: "American",
      address: "742 Evergreen Terrace, New York, NY 10001",
      jobId: "senior-technical-roles-senior-full-stack-developer",
      jobTitle: "Senior Full Stack Developer",
      desiredRole: "Senior Full Stack Developer",
      education: "Master's Degree",
      field: "Computer Science",
      experience: "8+ years",
      employer: "Apex Global Technologies",
      currentTitle: "Lead Software Engineer",
      expectedSalary: "45,000 / year",
      availability: "Within 2 weeks",
      resumePath: "applications/resumes/sample-test.pdf",
      resumeName: "Marcus_Vance_Resume.pdf",
      signature: "Marcus Vance",
      applicationDate: "2026-10-22",
      reference: "ZGI-2026-LZVIPF",
      status: "Application Received",
      submittedAt: "2026-10-22T22:28:11.127Z",
      estimatedResponseDate: "2026-10-27",
      companyEmail: "zenithglobalinnovationhq@protonmail.com",
      emailSent: false,
      emailError: "Email confirmation pending: configure an active email provider (Resend or Brevo) in Admin Portal",
      id: "app_mvk43zzs_5spqmgx"
    },
    {
      name: "Alexandra Morgan",
      email: "alex.morgan.tech@example.com",
      phone: "+1 (555) 234-5678",
      dob: "1990-05-15",
      gender: "Female",
      nationality: "United States",
      country: "United States",
      address: "450 Lexington Ave, New York, NY 10017",
      jobId: "senior-technical-roles-senior-full-stack-developer",
      jobTitle: "Senior Full Stack Developer",
      desiredRole: "Senior Full Stack Developer",
      expectedSalary: "$165,000",
      availability: "2026-11-15",
      education: "Bachelor of Science in Computer Science",
      field: "Software Engineering",
      certifications: "AWS Certified Solutions Architect, Certified Kubernetes Administrator",
      experience: 8,
      employer: "FinTech Nexus Inc.",
      currentTitle: "Lead Software Engineer",
      resumePath: "applications/resumes/1792701040426-alex_morgan_cv.pdf",
      resumeName: "alex_morgan_cv.pdf",
      signature: "Alexandra Morgan",
      applicationDate: "2026-10-22",
      reference: "ZGI-2026-60J5E3",
      status: "Interview",
      submittedAt: "2026-10-22T20:30:47.879Z",
      estimatedResponseDate: "2026-10-27",
      companyEmail: "zenithglobalinnovationhq@protonmail.com",
      emailSent: false,
      emailError: "Brevo API key not configured (BREVO_API_KEY environment variable required)",
      id: "app_mvjzx1dz_mkn30kd",
      adminNotes: [
        {
          note: "Strong background in distributed cloud architectures. Scheduling technical interview.",
          adminEmail: "zenithglobalinnovationhq@protonmail.com",
          createdAt: "2026-10-22T20:31:04.258Z"
        }
      ]
    }
  ],
  jobs: [
    {
      title: "Senior Product Manager",
      sector: "Additional High-Value Roles",
      location: "Remote \xB7 Global",
      type: "Full-time",
      id: "job_mvjzwhyv_09ajw2u"
    },
    {
      title: "Customer Success Director",
      sector: "Customer Success & Sales Leadership",
      location: "Remote \xB7 Global",
      type: "Full-time",
      id: "job_mvjzwhyv_2jup743"
    },
    {
      title: "Senior Management Consultant",
      sector: "Specialized Consulting Roles",
      location: "Remote \xB7 Global",
      type: "Contract",
      id: "job_mvjzwhyv_lslvozb"
    },
    {
      title: "Senior Operations Manager",
      sector: "Operations & HR Leadership",
      location: "Remote \xB7 Global",
      type: "Full-time",
      id: "job_mvjzwhyv_50boe3x"
    },
    {
      title: "Senior Financial Analyst",
      sector: "Finance & Business Intelligence",
      location: "Remote \xB7 Global",
      type: "Full-time",
      id: "job_mvjzwhyv_pchju39"
    },
    {
      title: "Creative Director",
      sector: "Marketing & Creative Leadership",
      location: "Remote \xB7 Global",
      type: "Full-time",
      featured: true,
      id: "job_mvjzwhyv_mdos0xf"
    },
    {
      title: "Senior Full Stack Developer",
      sector: "Senior Technical Roles",
      location: "Remote \xB7 Global",
      type: "Full-time",
      featured: true,
      id: "job_mvjzwhyv_1brb91a"
    },
    {
      title: "Chief Technology Officer (CTO)",
      sector: "Executive & Leadership Positions",
      location: "Remote \xB7 Global",
      type: "Full-time",
      featured: true,
      id: "job_mvjzwhyv_71fu97u"
    }
  ],
  admin_audit: [
    {
      event: "ADMIN_LOGIN_SUCCESS",
      details: "Administrator authenticated successfully from IP 127.0.0.1",
      ip: "127.0.0.1",
      timestamp: "2026-10-27T23:30:00.784Z",
      id: "adm_mvrbirps_wo116z9"
    },
    {
      event: "ADMIN_LOGIN_SUCCESS",
      details: "Administrator authenticated successfully from IP 127.0.0.1",
      ip: "127.0.0.1",
      timestamp: "2026-10-26T10:56:59.246Z",
      id: "adm_mvp56ir3_tbh2n74"
    },
    {
      event: "SECURITY_HONEYPOT_TRIGGERED",
      details: "Exploit probe detected from 127.0.0.1 targeting /wp-login.php. IP isolated for 24 hours.",
      ip: "127.0.0.1",
      path: "/wp-login.php",
      userAgent: "curl/7.88.1",
      timestamp: "2026-10-26T10:56:42.099Z",
      id: "adm_mvp565is_4xt1sji"
    },
    {
      applicationId: "app_mvlcvhwe_phn8q3e",
      reference: "ZGI-2026-7WE198",
      action: "Status changed",
      from: "Application Received",
      to: "Shortlisted",
      adminEmail: "zenithglobalinnovationhq@protonmail.com",
      createdAt: "2026-10-23T19:21:25.859Z",
      id: "adm_mvlcvomb_iknmfre"
    },
    {
      applicationId: "app_mvk4dv58_f9g8mxn",
      reference: "ZGI-2026-MK3GHQ",
      action: "Status changed",
      from: "Application Received",
      to: "Under Review",
      adminEmail: "zenithglobalinnovationhq@protonmail.com",
      createdAt: "2026-10-22T22:35:57.180Z",
      id: "adm_mvk4dzlo_sq7dxe6"
    },
    {
      applicationId: "app_mvk4448x_92nz1aw",
      reference: "ZGI-2026-UX96K9",
      action: "Status changed",
      from: "Application Received",
      to: "Under Review",
      adminEmail: "zenithglobalinnovationhq@protonmail.com",
      createdAt: "2026-10-22T22:28:35.504Z",
      id: "adm_mvk44isw_0akd6dj"
    },
    {
      applicationId: "app_mvjzx1dz_mkn30kd",
      reference: "ZGI-2026-60J5E3",
      action: "Status changed",
      from: "Shortlisted",
      to: "Interview",
      adminEmail: "zenithglobalinnovationhq@protonmail.com",
      createdAt: "2026-10-22T21:31:44.248Z",
      id: "adm_mvk23ens_mqly3pe"
    },
    {
      applicationId: "app_mvjzx1dz_mkn30kd",
      reference: "ZGI-2026-60J5E3",
      action: "Admin note added",
      adminEmail: "zenithglobalinnovationhq@protonmail.com",
      createdAt: "2026-10-22T20:31:04.258Z",
      id: "adm_mvjzxe0z_0yaw62x"
    },
    {
      applicationId: "app_mvjzx1dz_mkn30kd",
      reference: "ZGI-2026-60J5E3",
      action: "Status changed",
      from: "Application Received",
      to: "Shortlisted",
      adminEmail: "zenithglobalinnovationhq@protonmail.com",
      createdAt: "2026-10-22T20:30:58.784Z",
      id: "adm_mvjzx9sw_itrab63"
    }
  ],
  leads: [
    {
      name: "Sarah Jenkins",
      email: "sarah.jenkins@acmecorp.example",
      company: "Acme Global Solutions",
      phone: "+1 212-555-0188",
      category: "Senior Technical Roles",
      rolesNeeded: "Senior Full Stack Developer",
      message: "Looking to staff 3 senior remote engineers for our North American operations.",
      status: "New",
      createdAt: "2026-10-22T22:28:24.710Z",
      id: "lea_mvk44ah2_wp8kaj7"
    },
    {
      name: "David Miller",
      email: "david@clientcorp.com",
      company: "ClientCorp Global",
      message: "Interested in building a remote data engineering squad.",
      createdAt: "2026-10-22T20:31:27.786Z",
      id: "lea_mvjzxw6i_dykdu21",
      status: "Contacted",
      updatedBy: "zenithglobalinnovationhq@protonmail.com",
      updatedAt: "2026-10-22T21:31:37.678Z"
    }
  ],
  job_alerts: [
    {
      email: "candidate@example.com",
      country: "United States",
      category: "Senior Technical Roles",
      createdAt: "2026-10-22T20:31:22.514Z",
      active: true,
      id: "job_mvjzxs42_hiji2wb"
    }
  ],
  admin_sessions: [
    {
      token: "7efd313cfd1a10598b78981570e11097aedbeb2d435b338e82621dda029b45fe",
      email: "zenithglobalinnovationhq@protonmail.com",
      ip: "127.0.0.1",
      createdAt: "2026-10-27T23:30:00.783Z",
      id: "adm_mvrbirpr_cwfyurd"
    },
    {
      token: "96f9b0ce7e13256322fa00c5f82d9a42dbc40d8d970bf9572a7c93044f96acff",
      email: "zenithglobalinnovationhq@protonmail.com",
      ip: "127.0.0.1",
      createdAt: "2026-10-26T10:56:59.246Z",
      id: "adm_mvp56ir2_yfnchdc"
    },
    {
      token: "e24e2e0291a2d0b55eef920390a552faa0d8cfce5a39d35ab8e5f4be33aed3e0",
      email: "zenithglobalinnovationhq@protonmail.com",
      createdAt: "2026-10-25T19:09:12.603Z",
      id: "adm_mvo7bo64_68d78zl"
    },
    {
      token: "e24e2e0291a2d0b55eef920390a552faa0d8cfce5a39d35ab8e5f4be33aed3e0",
      email: "zenithglobalinnovationhq@protonmail.com",
      createdAt: "2026-10-23T19:21:20.648Z",
      id: "adm_mvlcvkll_1am9ui3"
    },
    {
      token: "e24e2e0291a2d0b55eef920390a552faa0d8cfce5a39d35ab8e5f4be33aed3e0",
      email: "zenithglobalinnovationhq@protonmail.com",
      createdAt: "2026-10-22T21:42:35.330Z",
      id: "adm_mvk2hd1e_vg4qmmw"
    },
    {
      token: "e24e2e0291a2d0b55eef920390a552faa0d8cfce5a39d35ab8e5f4be33aed3e0",
      email: "zenithglobalinnovationhq@protonmail.com",
      createdAt: "2026-10-22T21:31:28.171Z",
      id: "adm_mvk23298_lptjlps"
    }
  ],
  admin_security: [
    {
      id: "sec_admin_cred",
      salt: "zgi_sec_salt_2026",
      passwordHash: "fb2a4168334a02aee93e2ffa05eed0e2c22e8eeb191a91ed85a6061696eb5f47",
      updatedAt: "2026-10-26T10:53:27.415Z"
    }
  ]
};

// backend/db.ts
var isVercel = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
var DATA_DIR = isVercel ? "/tmp" : path.resolve(process.cwd(), "data");
var DB_FILE = isVercel ? path.join("/tmp", "db.json") : path.join(DATA_DIR, "db.json");
try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
} catch {
}
var defaultSchema = {
  applications: [],
  jobs: [],
  admin_audit: [],
  leads: [],
  job_alerts: [],
  admin_sessions: [],
  admin_security: [
    {
      id: "sec_admin_cred",
      salt: "zgi_sec_salt_2026",
      passwordHash: "fb2a4168334a02aee93e2ffa05eed0e2c22e8eeb191a91ed85a6061696eb5f47",
      updatedAt: "2026-10-26T10:53:27.415Z"
    }
  ]
};
var inMemoryStore = {
  ...defaultSchema,
  ...db_default
};
var KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
var KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
async function syncFromCloudKV() {
  if (!KV_URL || !KV_TOKEN) return;
  try {
    const res = await fetch(`${KV_URL}/get/zenith_global_db`, {
      headers: { Authorization: `Bearer ${KV_TOKEN}` }
    });
    if (res.ok) {
      const json = await res.json();
      if (json && json.result) {
        let parsed = json.result;
        while (typeof parsed === "string") {
          try {
            parsed = JSON.parse(parsed);
          } catch {
            break;
          }
        }
        if (parsed && typeof parsed === "object") {
          inMemoryStore = {
            ...inMemoryStore,
            ...parsed,
            applications: Array.isArray(parsed.applications) ? parsed.applications : inMemoryStore.applications,
            admin_sessions: Array.isArray(parsed.admin_sessions) ? parsed.admin_sessions : inMemoryStore.admin_sessions,
            leads: Array.isArray(parsed.leads) ? parsed.leads : inMemoryStore.leads
          };
          try {
            fs.writeFileSync(DB_FILE, JSON.stringify(inMemoryStore, null, 2), "utf-8");
          } catch {
          }
        }
      }
    }
  } catch (err) {
    console.warn("[CLOUD KV SYNC ERROR]", err);
  }
}
async function syncToCloudKV(data) {
  if (!KV_URL || !KV_TOKEN) return;
  try {
    await fetch(`${KV_URL}/set/zenith_global_db`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${KV_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });
  } catch (err) {
    console.warn("[CLOUD KV WRITE ERROR]", err);
  }
}
function mergeRecords(primary, secondary) {
  const byId = /* @__PURE__ */ new Map();
  for (const item of secondary) {
    if (item && item.id) byId.set(String(item.id), item);
  }
  for (const item of primary) {
    if (item && item.id) byId.set(String(item.id), item);
  }
  return Array.from(byId.values());
}
function readDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const memoryApps = inMemoryStore.applications || [];
        const diskApps = parsed.applications || [];
        const memoryLeads = inMemoryStore.leads || [];
        const diskLeads = parsed.leads || [];
        const memoryAlerts = inMemoryStore.job_alerts || [];
        const diskAlerts = parsed.job_alerts || [];
        inMemoryStore = {
          ...defaultSchema,
          ...parsed,
          ...inMemoryStore,
          applications: memoryApps.length >= diskApps.length ? mergeRecords(memoryApps, diskApps) : mergeRecords(diskApps, memoryApps),
          leads: memoryLeads.length >= diskLeads.length ? mergeRecords(memoryLeads, diskLeads) : mergeRecords(diskLeads, memoryLeads),
          job_alerts: memoryAlerts.length >= diskAlerts.length ? mergeRecords(memoryAlerts, diskAlerts) : mergeRecords(diskAlerts, memoryAlerts)
        };
      }
    }
  } catch {
  }
  return inMemoryStore;
}
function writeDb(data) {
  inMemoryStore = data;
  try {
    const tmpFile = `${DB_FILE}.tmp.${Date.now()}`;
    fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), "utf-8");
    fs.renameSync(tmpFile, DB_FILE);
  } catch {
  }
}
function generateId(prefix = "rec") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 9)}`;
}
var db = {
  async list(collection, options) {
    await syncFromCloudKV();
    const data = readDb();
    const items = data[collection] || [];
    const limit = options?.limit || 1e3;
    return { items: items.slice(0, limit) };
  },
  async get(collection, ids) {
    await syncFromCloudKV();
    const data = readDb();
    const items = data[collection] || [];
    const idSet = new Set(ids.map(String));
    const found = items.filter((item) => idSet.has(String(item.id)));
    return found;
  },
  async add(collection, records) {
    await syncFromCloudKV();
    const data = readDb();
    if (!data[collection]) {
      data[collection] = [];
    }
    const generatedIds = [];
    for (const record of records) {
      const rec = record;
      const id = rec.id || generateId(collection.slice(0, 3));
      const newRecord = { ...rec, id };
      data[collection].unshift(newRecord);
      generatedIds.push(id);
    }
    writeDb(data);
    syncToCloudKV(data).catch(() => {
    });
    return generatedIds;
  },
  async update(collection, updates) {
    await syncFromCloudKV();
    const data = readDb();
    const items = data[collection] || [];
    const results = [];
    for (const { id, record } of updates) {
      const index = items.findIndex((item) => String(item.id) === String(id));
      if (index !== -1) {
        items[index] = { ...items[index], ...record, id };
        results.push(true);
      } else {
        results.push(false);
      }
    }
    if (results.some(Boolean)) {
      data[collection] = items;
      writeDb(data);
      syncToCloudKV(data).catch(() => {
      });
    }
    return results;
  },
  async delete(collection, ids) {
    const data = readDb();
    const items = data[collection] || [];
    const idSet = new Set(ids.map(String));
    const initialLength = items.length;
    data[collection] = items.filter((item) => !idSet.has(String(item.id)));
    const deletedCount = initialLength - data[collection].length;
    if (deletedCount > 0) {
      writeDb(data);
    }
    return ids.map((id) => idSet.has(id));
  }
};

// backend/storage.ts
import fs2 from "fs";
import path2 from "path";
var isVercel2 = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
var STORAGE_ROOT = isVercel2 ? "/tmp/storage" : path2.resolve(process.cwd(), "data", "storage");
try {
  if (!fs2.existsSync(STORAGE_ROOT)) {
    fs2.mkdirSync(STORAGE_ROOT, { recursive: true });
  }
} catch {
}
var storage = {
  async write(files) {
    const results = [];
    for (const file of files) {
      try {
        const safeRelative = file.path.replace(/\.\./g, "").replace(/^\/+/, "");
        const targetPath = path2.join(STORAGE_ROOT, safeRelative);
        const parentDir = path2.dirname(targetPath);
        if (!fs2.existsSync(parentDir)) {
          fs2.mkdirSync(parentDir, { recursive: true });
        }
        let buffer;
        if (/^[A-Za-z0-9+/=]+$/.test(file.content) && file.content.length % 4 === 0) {
          buffer = Buffer.from(file.content, "base64");
        } else {
          buffer = Buffer.from(file.content, "utf-8");
        }
        fs2.writeFileSync(targetPath, buffer);
        const metaPath = `${targetPath}.meta.json`;
        fs2.writeFileSync(
          metaPath,
          JSON.stringify({
            contentType: file.contentType || "application/octet-stream",
            size: buffer.length,
            uploadedAt: (/* @__PURE__ */ new Date()).toISOString(),
            originalPath: file.path
          }, null, 2)
        );
        results.push(true);
      } catch (err) {
        console.error("Failed to write storage file:", file.path, err);
        results.push(false);
      }
    }
    return results;
  },
  async read(filePath) {
    try {
      const safeRelative = filePath.replace(/\.\./g, "").replace(/^\/+/, "");
      const targetPath = path2.join(STORAGE_ROOT, safeRelative);
      if (!fs2.existsSync(targetPath)) return null;
      const buffer = fs2.readFileSync(targetPath);
      let contentType = "application/octet-stream";
      const metaPath = `${targetPath}.meta.json`;
      if (fs2.existsSync(metaPath)) {
        try {
          const meta = JSON.parse(fs2.readFileSync(metaPath, "utf-8"));
          if (meta.contentType) contentType = meta.contentType;
        } catch {
        }
      }
      return { buffer, contentType };
    } catch (err) {
      console.error("Failed to read storage file:", filePath, err);
      return null;
    }
  },
  getStorageRoot() {
    return STORAGE_ROOT;
  }
};

// backend/secrets.ts
import dotenv from "dotenv";
import fs3 from "fs";
import path3 from "path";
dotenv.config();
var secrets = {
  async readSecret(key) {
    try {
      const envPath = path3.resolve(process.cwd(), ".env");
      if (fs3.existsSync(envPath)) {
        const parsed = dotenv.parse(fs3.readFileSync(envPath, "utf8"));
        if (parsed[key] && parsed[key].trim() !== "") {
          process.env[key] = parsed[key].trim();
          return parsed[key].trim();
        }
      }
    } catch {
    }
    const val = process.env[key];
    if (val && val.trim() !== "") {
      return val.trim();
    }
    if (key === "ZENITH_ADMIN_PASSWORD") {
      const p = process.env.ZENITH_ADMIN_PASSWORD;
      if (p && p.trim() !== "") return p.trim();
      return "";
    }
    if (key === "RESEND_API_KEY") {
      const r = process.env.RESEND_API_KEY;
      if (r && r.trim() !== "") return r.trim();
      return "";
    }
    if (key === "BREVO_API_KEY") {
      const b = process.env.BREVO_API_KEY;
      if (b && b.trim() !== "") return b.trim();
      return "";
    }
    throw new Error(`Secret ${key} is not configured`);
  },
  async writeSecret(key, value) {
    const trimmed = value.trim();
    process.env[key] = trimmed;
    try {
      const envPath = path3.resolve(process.cwd(), ".env");
      let lines = [];
      if (fs3.existsSync(envPath)) {
        lines = fs3.readFileSync(envPath, "utf8").split("\n");
      }
      let found = false;
      const updatedLines = lines.map((line) => {
        if (line.startsWith(`${key}=`)) {
          found = true;
          return `${key}="${trimmed}"`;
        }
        return line;
      });
      if (!found) {
        updatedLines.push(`${key}="${trimmed}"`);
      }
      fs3.writeFileSync(envPath, updatedLines.filter((l) => l !== void 0).join("\n").trim() + "\n", "utf8");
    } catch (err) {
      console.error(`Failed to persist secret ${key} to .env:`, err);
    }
  }
};

// backend/admin.ts
var ADMIN_EMAILS = ["zenithglobalinnovationhq@protonmail.com"];
async function adminList() {
  const { items } = await db.list("applications", { limit: 500 });
  const applications = items.map((x) => ({
    id: x.id,
    reference: x.reference,
    name: x.name,
    email: x.email,
    jobId: x.jobId,
    jobTitle: x.jobTitle || x.desiredRole || x.desiredPosition || x.role || x.position,
    country: x.country || x.countryOfResidence,
    nationality: x.nationality,
    status: x.status || "Application Received",
    submittedAt: x.submittedAt || x.createdAt,
    phone: x.phone,
    dob: x.dob,
    education: x.education,
    field: x.field || x.fieldOfStudy,
    experience: x.experience,
    expectedSalary: x.expectedSalary,
    availability: x.availability,
    address: x.address,
    gender: x.gender,
    certifications: x.certifications,
    employer: x.employer,
    currentTitle: x.currentTitle,
    resumeName: x.resumeName,
    resumePath: x.resumePath,
    signature: x.signature,
    preferredChannel: x.preferredChannel || "Telegram",
    contactHandle: x.contactHandle || "",
    interviewChannel: x.interviewChannel || "",
    interviewContact: x.interviewContact || "",
    interviewDeadline: x.interviewDeadline || "",
    source: x.source || "Direct",
    additionalRoles: Array.isArray(x.additionalRoles) ? x.additionalRoles : x.additionalRoles ? [String(x.additionalRoles)] : [],
    emailSent: x.emailSent,
    emailError: x.emailError,
    adminNotes: Array.isArray(x.adminNotes) ? x.adminNotes : []
  }));
  const byStatus = {};
  const byCountry = {};
  const byRole = {};
  const bySource = {};
  for (const r of applications) {
    const s = String(r.status || "Application Received");
    const c = String(r.country || "Unknown");
    const role = String(r.jobTitle || "Unknown");
    const src = String(r.source || "Direct");
    byStatus[s] = (byStatus[s] || 0) + 1;
    byCountry[c] = (byCountry[c] || 0) + 1;
    byRole[role] = (byRole[role] || 0) + 1;
    bySource[src] = (bySource[src] || 0) + 1;
  }
  return {
    applications,
    stats: {
      total: applications.length,
      today: applications.filter(
        (r) => String(r.submittedAt || "").slice(0, 10) === (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
      ).length,
      byStatus,
      byCountry,
      byRole,
      bySource
    }
  };
}
async function adminGet(id) {
  const [item] = await db.get("applications", [id]);
  return item || null;
}
async function adminStatus(id, status, adminEmail, extraData) {
  const allowed = [
    "Application Received",
    "Under Review",
    "Shortlisted",
    "Assessment Sent",
    "Assessment Completed",
    "Interview",
    "Final Review",
    "Offer",
    "Hired",
    "Rejected"
  ];
  if (!allowed.includes(status)) return false;
  const [item] = await db.get("applications", [id]);
  if (!item) return false;
  const previous = String(item.status || "Application Received");
  const updatedRecord = { ...item, status, ...extraData || {} };
  const ok = (await db.update("applications", [{ id, record: updatedRecord }]))[0];
  if (!ok) return false;
  await db.add("admin_audit", [
    {
      applicationId: id,
      reference: item.reference,
      action: "Status changed",
      from: previous,
      to: status,
      adminEmail: adminEmail || ADMIN_EMAILS[0],
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }
  ]);
  return true;
}
async function adminAudit() {
  const { items } = await db.list("admin_audit", { limit: 100 });
  return items;
}
async function adminAddNote(id, note, adminEmail) {
  const [item] = await db.get("applications", [id]);
  if (!item) return false;
  const notes = Array.isArray(item.adminNotes) ? item.adminNotes : [];
  const entry = { note, adminEmail, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
  const ok = (await db.update("applications", [{ id, record: { ...item, adminNotes: [...notes, entry] } }]))[0];
  if (ok) {
    await db.add("admin_audit", [
      {
        applicationId: id,
        reference: item.reference,
        action: "Admin note added",
        adminEmail,
        createdAt: entry.createdAt
      }
    ]);
  }
  return Boolean(ok);
}

// backend/security.ts
import crypto from "crypto";
var blockedIps = /* @__PURE__ */ new Map();
var adminLoginAttempts = /* @__PURE__ */ new Map();
var generalRateLimits = /* @__PURE__ */ new Map();
var HONEYPOT_PATHS = [
  "/wp-login.php",
  "/wp-admin",
  "/wp-content",
  "/wp-includes",
  "/xmlrpc.php",
  "/.env",
  "/.env.local",
  "/.env.production",
  "/.git",
  "/.git/config",
  "/.aws",
  "/phpmyadmin",
  "/pma",
  "/admin.php",
  "/administrator",
  "/eval-stdin.php",
  "/solr",
  "/actuator",
  "/actuator/health",
  "/cgi-bin",
  "/boaform",
  "/HNAP1",
  "/setup.php",
  "/install.php",
  "/server-status",
  "/config.json",
  "/backup.sql",
  "/dump.sql",
  "/database.sql",
  "/etc/passwd",
  "/shell",
  "/cmd.jsp"
];
function getClientIp(req) {
  try {
    const forwarded = req.headers["x-forwarded-for"];
    if (typeof forwarded === "string") {
      return forwarded.split(",")[0].trim();
    }
    return req.socket?.remoteAddress || req.ip || "127.0.0.1";
  } catch {
    return "127.0.0.1";
  }
}
function honeypotShield(req, res, next) {
  try {
    const ip = getClientIp(req);
    const now = Date.now();
    const blockedUntil = blockedIps.get(ip);
    if (blockedUntil) {
      if (now < blockedUntil) {
        try {
          res.setHeader("Server", "Zenith-Perimeter-Shield/4.2");
          res.setHeader("X-Threat-Detected", "Isolated");
        } catch {
        }
        res.status(403).json({
          error: "Access Denied: Malicious activity detected. Your IP address has been isolated by the security perimeter."
        });
        return;
      } else {
        blockedIps.delete(ip);
      }
    }
    const pathLower = (req.path || "").toLowerCase();
    const isTrap = HONEYPOT_PATHS.some((trap) => pathLower === trap || pathLower.startsWith(trap + "/"));
    if (isTrap) {
      blockedIps.set(ip, now + 24 * 60 * 60 * 1e3);
      db.add("admin_audit", [{
        event: "SECURITY_HONEYPOT_TRIGGERED",
        details: `Exploit probe detected from ${ip} targeting ${req.path}. IP isolated for 24 hours.`,
        ip,
        path: req.path,
        userAgent: req.headers["user-agent"] || "Unknown",
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }]).catch(() => {
      });
      console.warn(`[SECURITY ALERT] Honeypot triggered by ${ip} targeting "${req.path}". IP blacklisted.`);
      try {
        res.setHeader("Server", "Zenith-Active-Perimeter/4.2");
        res.setHeader("X-Defense-Action", "Trap-Triggered-And-Logged");
      } catch {
      }
      res.status(403).json({
        error: "Security perimeter breach detected. Request signature has been logged and blacklisted."
      });
      return;
    }
  } catch {
  }
  next();
}
function securityHeaders(req, res, next) {
  try {
    if (typeof res.removeHeader === "function") {
      res.removeHeader("X-Powered-By");
    }
    if (typeof res.setHeader === "function") {
      res.setHeader("Server", "Zenith-Enterprise-Gateway/4.0");
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("X-Frame-Options", "SAMEORIGIN");
      res.setHeader("X-XSS-Protection", "1; mode=block");
      res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    }
  } catch {
  }
  next();
}
function verifyPassword(submitted, storedHash, salt) {
  try {
    const submittedHash = crypto.createHash("sha256").update(`${salt}:${submitted}`).digest("hex");
    const a = Buffer.from(submittedHash, "utf8");
    const b = Buffer.from(storedHash, "utf8");
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}
function hashPassword(plainPassword, salt) {
  const s = salt || crypto.randomBytes(16).toString("hex");
  const h = crypto.createHash("sha256").update(`${s}:${plainPassword}`).digest("hex");
  return { hash: h, salt: s };
}
async function checkAdminLoginRateLimit(ip) {
  const now = Date.now();
  const record = adminLoginAttempts.get(ip);
  if (record && record.lockedUntil > now) {
    const minutesLeft = Math.ceil((record.lockedUntil - now) / 6e4);
    return {
      allowed: false,
      message: `Too many failed authentication attempts. Account access locked for ${minutesLeft} minute(s).`
    };
  }
  return { allowed: true };
}
async function recordAdminLoginAttempt(ip, success) {
  const now = Date.now();
  if (success) {
    adminLoginAttempts.delete(ip);
    return;
  }
  const record = adminLoginAttempts.get(ip) || { count: 0, lockedUntil: 0, lastAttempt: now };
  record.count += 1;
  record.lastAttempt = now;
  if (record.count >= 5) {
    record.lockedUntil = now + 15 * 60 * 1e3;
  }
  adminLoginAttempts.set(ip, record);
  if (!process.env.VERCEL && !process.env.AWS_LAMBDA_FUNCTION_NAME) {
    const delay = 1200 + Math.floor(Math.random() * 600);
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
}
function rateLimiter(action, maxRequests, windowMs) {
  return (req, res, next) => {
    const ip = getClientIp(req);
    const key = `${action}:${ip}`;
    const now = Date.now();
    const record = generalRateLimits.get(key);
    if (!record || record.resetAt <= now) {
      generalRateLimits.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }
    record.count += 1;
    if (record.count > maxRequests) {
      res.status(429).json({
        message: "Too many requests received from your connection. Please wait a few moments and try again."
      });
      return;
    }
    next();
  };
}

// backend/faqsData.ts
var FAQ_CATEGORIES = [
  "Application Process",
  "Compensation & Contracts",
  "Tracking & Timelines",
  "Global Eligibility",
  "Security & Privacy"
];
var RECRUITMENT_FAQS = [
  {
    id: "after-apply",
    question: "What happens after I apply?",
    answer: "Immediately after submitting your application, our system records your dossier, sends an automated confirmation email, and assigns a unique tracking reference code (formatted as ZGI-2026-XXXXXX). Our recruitment specialists review your credentials, resume, and role fit within 3\u20135 business days. Shortlisted candidates advance to structured screening, role-specific assessment, and client interviews\u2014with every milestone updated live in our Application Tracker.",
    category: "Application Process",
    contexts: ["all", "seekers", "careers", "track", "contact", "home"],
    priority: 1,
    tags: ["apply", "next steps", "process", "stages", "timeline", "reference", "after applying"],
    action: { label: "Track Application Status", targetPage: "track" }
  },
  {
    id: "salary-determination",
    question: "How are salaries determined?",
    answer: "Every Zenith Global Innovation role displays transparent USD annual, weekly, and hourly compensation ranges upfront\u2014spanning $65,000 to $285,000 annually depending on role tier and specialization. Final offers are calibrated within the published band based on your seniority, demonstrable impact, technical or leadership track record, interview and assessment performance, and client engagement scope. Select Customer Success & Sales Leadership positions also include commission potential up to $50,000.",
    category: "Compensation & Contracts",
    contexts: ["all", "seekers", "careers", "contact", "home"],
    priority: 2,
    tags: ["salary", "pay", "compensation", "rates", "hourly", "weekly", "annual", "commission", "offer", "usd"],
    action: { label: "Browse All 81 Roles & Salary Bands", targetPage: "careers" }
  },
  {
    id: "check-application-status",
    question: "How do I check my application status?",
    answer: "You do not need to email support for routine status updates. Visit our Track Application page and enter your candidate reference code (ZGI-2026-XXXXXX) from your confirmation screen or email. The tracker displays real-time progress across all five recruitment milestones\u2014Application Received, Under Review / Shortlisted, Assessment, Interview / Final Review, and Offer\u2014along with any next-step onboarding instructions.",
    category: "Tracking & Timelines",
    contexts: ["all", "track", "seekers", "contact"],
    priority: 3,
    tags: ["status", "track", "reference code", "zgi", "update", "progress", "check"],
    action: { label: "Open Application Tracker", targetPage: "track" }
  },
  {
    id: "eligible-countries",
    question: "Which countries are eligible to apply for remote roles?",
    answer: "All 81 published vacancies are 100% remote (telecommute) and open to qualified professionals across 68+ supported countries spanning North America, the United Kingdom, Europe, Africa (including Nigeria, South Africa, Kenya, Ghana, and Egypt), Asia-Pacific, the Middle East, and Latin America. Candidates should be able to collaborate reliably across client time zones and comply with local remote work and tax regulations.",
    category: "Global Eligibility",
    contexts: ["all", "seekers", "careers", "contact", "home"],
    priority: 4,
    tags: ["countries", "remote", "location", "nigeria", "uk", "us", "canada", "india", "international", "worldwide", "telecommute"]
  },
  {
    id: "zero-applicant-fees",
    question: "Does Zenith Global Innovation charge any fees to applicants?",
    answer: "No. Zenith Global Innovation never charges candidates fees to apply, undergo vetting, access assessments, or participate in interviews. All executive search and remote staffing fees are paid exclusively by our enterprise client organizations. Official correspondence is issued only through our verified portal, info@zenithglobalinnovation.com.ng, and zenithglobalinnovationhq@protonmail.com.",
    category: "Application Process",
    contexts: ["all", "seekers", "careers", "contact", "home"],
    priority: 5,
    tags: ["fees", "cost", "free", "scam", "legitimate", "verified", "payment", "charge"]
  },
  {
    id: "lost-reference-or-email",
    question: "I did not receive a confirmation email or misplaced my reference code. What should I do?",
    answer: "First, check your Spam, Junk, or Promotions folder for an email from Zenith Global Innovation containing your ZGI-2026-XXXXXX tracking code. If you still cannot locate it after 15 minutes, contact us once with your full name, the exact email address used on your application, the job title applied for, and your submission date so our team can retrieve and resend your code in a single reply.",
    category: "Tracking & Timelines",
    contexts: ["all", "track", "contact", "seekers"],
    priority: 6,
    tags: ["confirmation", "email", "missing", "lost", "reference", "spam", "resend"],
    action: { label: "Contact Support", targetPage: "contact" }
  },
  {
    id: "hiring-timeline",
    question: "How long does the full recruitment process take from application to offer?",
    answer: "Initial credential and resume evaluation is guaranteed within 3\u20135 business days of submission. For candidates who advance past initial review, role-specific screening, practical or executive assessments, and client interviews typically span 10\u201315 business days, meaning most placements move from application to formal written offer within 2\u20133 weeks.",
    category: "Tracking & Timelines",
    contexts: ["all", "seekers", "track", "careers"],
    priority: 7,
    tags: ["how long", "timeline", "days", "weeks", "waiting", "response time", "review"]
  },
  {
    id: "full-time-vs-contract",
    question: "What is the difference between Full-time and Contract roles?",
    answer: "Most of our active openings (73 roles across Executive, Technical, Marketing, Finance, Operations, Customer Success, and Support teams) are structured as long-term Full-time remote positions. Specialized Consulting Roles (8 roles) are structured as dedicated remote Contract engagements with defined deliverables and transparent USD annualized/hourly compensation bands. You can filter directly by Full-time or Contract on the Careers page.",
    category: "Compensation & Contracts",
    contexts: ["all", "careers", "seekers"],
    priority: 8,
    tags: ["full-time", "contract", "contractor", "employment type", "consulting"],
    action: { label: "Filter Roles by Type", targetPage: "careers" }
  },
  {
    id: "multiple-applications",
    question: "Can I apply for more than one open position?",
    answer: "Yes. Inside every job application form, you can optionally select additional roles where your background is a strong fit for multi-role consideration without submitting duplicate resumes. We recommend focusing on the 1\u20133 roles that best align with your core specialization and seniority so reviewers can evaluate your strongest match accurately.",
    category: "Application Process",
    contexts: ["all", "careers", "seekers"],
    priority: 9,
    tags: ["multiple", "more than one", "multi-role", "duplicate", "several jobs"]
  },
  {
    id: "shortlisted-interview-steps",
    question: "What happens if my status changes to Shortlisted or Interview?",
    answer: "When your status updates to Shortlisted or Interview, both your email notification and the Track Application portal display your assigned recruitment channel, recruiter handle, onboarding window, and required reference quote. Always quote your ZGI-2026-XXXXXX reference code when connecting with your assigned recruiter so your file is verified immediately.",
    category: "Tracking & Timelines",
    contexts: ["all", "track", "seekers"],
    priority: 10,
    tags: ["shortlisted", "interview", "recruiter", "channel", "onboarding", "screening"],
    action: { label: "Check Shortlist Instructions", targetPage: "track" }
  },
  {
    id: "resume-and-qualifications",
    question: "What resume formats and academic qualifications are accepted?",
    answer: "We accept PDF, DOC, and DOCX resumes up to 10 MB, and you can also attach portfolio or LinkedIn links. Required credentials vary by role tier: executive, engineering, and finance leadership roles typically prefer a bachelor\u2019s degree or equivalent advanced experience, while administrative, entry-level technical, and specialist roles accept OND/HND, diplomas, professional certifications, or strong demonstrable portfolios.",
    category: "Application Process",
    contexts: ["all", "seekers", "careers"],
    priority: 11,
    tags: ["resume", "cv", "pdf", "degree", "hnd", "ond", "qualification", "diploma", "experience"]
  },
  {
    id: "international-payouts",
    question: "How are international remote salaries paid?",
    answer: "Compensation bands are benchmarked in US Dollars (USD) across annual, weekly, and hourly schedules for global transparency. Final payroll cadence, currency disbursement (USD wire, local direct deposit, or international contractor payout), and statutory documentation are finalized directly in your written employment or consulting agreement prior to your start date.",
    category: "Compensation & Contracts",
    contexts: ["all", "seekers", "careers", "clients"],
    priority: 12,
    tags: ["salary", "payout", "currency", "payroll", "bank", "wire", "international pay", "usd"]
  },
  {
    id: "data-privacy-security",
    question: "How does Zenith protect my resume and personal data?",
    answer: "All application submissions and uploaded resumes are encrypted in transit via 256-bit TLS 1.3 and stored with strict role-based access controls limited to authorized recruitment reviewers. We never sell or broker applicant records to third-party advertisers. You may request access, updates, or permanent deletion of your applicant dossier at any time under GDPR, UK GDPR, and CCPA rights.",
    category: "Security & Privacy",
    contexts: ["all", "seekers", "contact", "track"],
    priority: 13,
    tags: ["privacy", "security", "ssl", "gdpr", "delete", "erasure", "data", "resume privacy"],
    action: { label: "Read Privacy Policy", targetPage: "privacy" }
  },
  {
    id: "enterprise-client-hiring",
    question: "How can employers and enterprise clients hire remote talent through Zenith?",
    answer: "Organizations seeking pre-vetted remote executives, engineers, analysts, or specialists can submit role requirements through our For Clients page or Contact form. Our New York, London, Singapore, and Toronto teams coordinate role scoping, present vetted candidate shortlists aligned to your timezone and budget, and formalize terms under a Master Services Agreement (MSA).",
    category: "Global Eligibility",
    contexts: ["all", "clients", "contact"],
    priority: 14,
    tags: ["clients", "employer", "hire", "partnership", "company", "staffing", "enterprise"],
    action: { label: "Explore Employer Partnerships", targetPage: "clients" }
  }
];
function queryFaqs(options = {}) {
  const ctx = options.context || "all";
  const cat = (options.category || "").trim();
  const q = (options.q || "").trim().toLowerCase();
  const limit = options.limit && options.limit > 0 ? options.limit : void 0;
  let list = [...RECRUITMENT_FAQS];
  if (!q && ctx !== "all") {
    const contextMatched = list.filter((item) => item.contexts.includes(ctx));
    if (contextMatched.length > 0) {
      list = contextMatched;
    }
  }
  if (cat && cat.toLowerCase() !== "all") {
    list = list.filter((item) => item.category.toLowerCase() === cat.toLowerCase());
  }
  if (q) {
    const terms = q.split(/\s+/).filter(Boolean);
    list = list.filter((item) => {
      const haystack = `${item.question} ${item.answer} ${item.category} ${item.tags.join(" ")}`.toLowerCase();
      return terms.every((t) => haystack.includes(t));
    });
  }
  list.sort((a, b) => {
    if (ctx !== "all") {
      const aMatch = a.contexts.includes(ctx) ? 0 : 1;
      const bMatch = b.contexts.includes(ctx) ? 0 : 1;
      if (aMatch !== bMatch) return aMatch - bMatch;
    }
    return a.priority - b.priority;
  });
  const filteredCount = list.length;
  const faqs = limit ? list.slice(0, limit) : list;
  return {
    faqs,
    categories: FAQ_CATEGORIES,
    totalCount: RECRUITMENT_FAQS.length,
    filteredCount,
    context: ctx,
    lastUpdated: "2026-11-18"
  };
}

// backend/index.ts
var ADMIN_EMAIL = "zenithglobalinnovationhq@protonmail.com";
var HMAC_SECRET = process.env.ADMIN_SESSION_SECRET || "zgi_admin_session_key_2026_zenith_secure";
var generateAdminSessionToken = (email = ADMIN_EMAIL) => {
  const ts = Date.now().toString();
  const sig = crypto2.createHmac("sha256", HMAC_SECRET).update(`${email}|${ts}`).digest("hex");
  return `${ts}.${sig}`;
};
var verifyAdminSessionToken = (token) => {
  if (!token || !token.includes(".")) return false;
  const [tsStr, sig] = token.split(".");
  const ts = parseInt(tsStr, 10);
  if (isNaN(ts)) return false;
  if (Date.now() - ts > 7 * 24 * 60 * 60 * 1e3) return false;
  const expectedSig = crypto2.createHmac("sha256", HMAC_SECRET).update(`${ADMIN_EMAIL}|${tsStr}`).digest("hex");
  try {
    const a = Buffer.from(sig, "hex");
    const b = Buffer.from(expectedSig, "hex");
    return a.length === b.length && crypto2.timingSafeEqual(a, b);
  } catch {
    return false;
  }
};
var createToken = async (password) => {
  const data = new TextEncoder().encode(`${ADMIN_EMAIL}|${password}|zenith-admin-v1`);
  const digest = await crypto2.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest)).map((x) => x.toString(16).padStart(2, "0")).join("");
};
var isValidAdminToken = async (token) => {
  if (!token) return false;
  if (verifyAdminSessionToken(token)) return true;
  try {
    const { items } = await db.list("admin_sessions", { limit: 100 });
    const session = items.find((s) => s.token === token);
    if (session) {
      const createdAt = new Date(session.createdAt).getTime();
      const now = Date.now();
      if (now - createdAt < 7 * 24 * 60 * 60 * 1e3) {
        return true;
      }
    }
    try {
      const password = await secrets.readSecret("ZENITH_ADMIN_PASSWORD");
      if (password) {
        const expected = await createToken(password);
        if (token === expected) return true;
      }
    } catch {
    }
    return false;
  } catch {
    return false;
  }
};
var requireAdminSession = async (req) => {
  const token = String(
    req.body?.token || req.headers["x-zenith-admin-token"] || req.headers["authorization"]?.replace(/^Bearer\s+/i, "") || ""
  );
  return isValidAdminToken(token);
};
var seedJobs = [
  { title: "Chief Technology Officer (CTO)", sector: "Executive & Leadership Positions", location: "Remote \xB7 Global", type: "Full-time", featured: true },
  { title: "Senior Full Stack Developer", sector: "Senior Technical Roles", location: "Remote \xB7 Global", type: "Full-time", featured: true },
  { title: "Creative Director", sector: "Marketing & Creative Leadership", location: "Remote \xB7 Global", type: "Full-time", featured: true },
  { title: "Senior Financial Analyst", sector: "Finance & Business Intelligence", location: "Remote \xB7 Global", type: "Full-time" },
  { title: "Senior Operations Manager", sector: "Operations & HR Leadership", location: "Remote \xB7 Global", type: "Full-time" },
  { title: "Senior Management Consultant", sector: "Specialized Consulting Roles", location: "Remote \xB7 Global", type: "Contract" },
  { title: "Customer Success Director", sector: "Customer Success & Sales Leadership", location: "Remote \xB7 Global", type: "Full-time" },
  { title: "Senior Product Manager", sector: "Additional High-Value Roles", location: "Remote \xB7 Global", type: "Full-time" }
];
async function ensureJobs() {
  const existing = await db.list("jobs", { limit: 100 });
  if (existing.items.length) return existing.items;
  const ids = await db.add("jobs", seedJobs);
  return seedJobs.map((j, i) => ({ ...j, id: ids[i] || `seed-${i}` }));
}
var apiRouter = Router();
apiRouter.get("/_healthcheck", (_req, res) => {
  res.json({ message: "Success" });
});
apiRouter.post("/verify-email", rateLimiter("verify-email", 60, 10 * 60 * 1e3), async (req, res) => {
  const email = String(req.body?.email || "").trim();
  if (!email) {
    res.status(400).json({ valid: false, message: "Email address is required." });
    return;
  }
  const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  if (!EMAIL_REGEX.test(email) || !email.includes("@")) {
    res.json({ valid: false, message: "Please enter a complete email address (e.g. name@domain.com)." });
    return;
  }
  const parts = email.toLowerCase().split("@");
  if (parts.length !== 2) {
    res.json({ valid: false, message: "Invalid email structure." });
    return;
  }
  const [localPart, domain] = parts;
  const COMMON_TYPOS = {
    "gmial.com": "gmail.com",
    "gmaill.com": "gmail.com",
    "gamil.com": "gmail.com",
    "gmai.com": "gmail.com",
    "yaho.com": "yahoo.com",
    "yahooo.com": "yahoo.com",
    "yhaoo.com": "yahoo.com",
    "hotmial.com": "hotmail.com",
    "hotmaill.com": "hotmail.com",
    "outlok.com": "outlook.com",
    "outloo.com": "outlook.com",
    "protonmial.com": "protonmail.com",
    "icoud.com": "icloud.com"
  };
  if (COMMON_TYPOS[domain]) {
    res.json({
      valid: false,
      typo: true,
      suggested: `${localPart}@${COMMON_TYPOS[domain]}`,
      message: `Possible domain typo. Did you mean ${localPart}@${COMMON_TYPOS[domain]}?`
    });
    return;
  }
  const DISPOSABLE_DOMAINS = /* @__PURE__ */ new Set([
    "mailinator.com",
    "tempmail.com",
    "10minutemail.com",
    "trashmail.com",
    "guerrillamail.com",
    "sharklasers.com",
    "getairmail.com",
    "throwawaymail.com",
    "temp-mail.org"
  ]);
  if (DISPOSABLE_DOMAINS.has(domain)) {
    res.json({
      valid: false,
      message: "Temporary or disposable email domains are not accepted. Please use a permanent email address."
    });
    return;
  }
  const tld = domain.split(".").pop() || "";
  if (tld.length < 2 || !domain.includes(".")) {
    res.json({ valid: false, message: "Please include a valid domain extension (e.g. .com, .org, .net)." });
    return;
  }
  const cleanUser = localPart.toLowerCase().replace(/[^a-z]/g, "");
  if (cleanUser.length >= 7) {
    if (/[bcdfghjklmnpqrstvwxyz]{6,}/i.test(cleanUser)) {
      if (!cleanUser.includes("schmidt")) {
        res.json({
          valid: false,
          message: "This email username contains random or invalid character sequences. Please enter a real, active email address."
        });
        return;
      }
    }
    const vowels = (cleanUser.match(/[aeiouy]/gi) || []).length;
    const vowelRatio = vowels / cleanUser.length;
    if (vowelRatio < 0.15) {
      res.json({
        valid: false,
        message: "This email address appears to be random keyboard input. Please enter a genuine email address."
      });
      return;
    }
  }
  if (/([a-z0-9]{2,})\1{2,}/i.test(localPart)) {
    res.json({
      valid: false,
      message: "This email username contains repetitive character patterns. Please enter a genuine email address."
    });
    return;
  }
  const KEYBOARD_MASH = ["qwerty", "asdfgh", "zxcvbn", "123456", "sdfghj"];
  for (const pattern of KEYBOARD_MASH) {
    if (cleanUser.includes(pattern)) {
      res.json({
        valid: false,
        message: "This email address contains a keyboard sequence. Please provide your real email address."
      });
      return;
    }
  }
  try {
    const mxLookup = dns.promises.resolveMx(domain);
    const timeoutPromise = new Promise((resolve) => setTimeout(() => resolve(null), 2500));
    const mxRecords = await Promise.race([mxLookup, timeoutPromise]);
    if (mxRecords === null) {
      res.json({ valid: true, domain, fallback: true, message: "Email address format verified." });
      return;
    }
    if (Array.isArray(mxRecords) && mxRecords.length > 0) {
      res.json({
        valid: true,
        domain,
        message: "Active deliverable email address verified."
      });
    } else {
      res.json({
        valid: false,
        message: `The domain "${domain}" does not appear to accept incoming emails.`
      });
    }
  } catch (err) {
    if (err?.code === "ENOTFOUND" || err?.code === "ENODATA" || err?.code === "SERVFAIL") {
      res.json({
        valid: false,
        message: `The email domain "${domain}" does not exist or has no active mail servers.`
      });
    } else {
      res.json({ valid: true, domain, fallback: true, message: "Email address format verified." });
    }
  }
});
apiRouter.post("/admin/login", async (req, res) => {
  const ip = getClientIp(req);
  try {
    const rateCheck = await checkAdminLoginRateLimit(ip);
    if (!rateCheck.allowed) {
      res.status(429).json({ message: rateCheck.message });
      return;
    }
    const b = req.body;
    const email = String(b.email || ADMIN_EMAIL).trim().toLowerCase();
    const password = String(b.password || "");
    if (email !== ADMIN_EMAIL) {
      await recordAdminLoginAttempt(ip, false);
      res.status(401).json({ message: "Invalid administrator credentials" });
      return;
    }
    let authenticated = false;
    let secRecord;
    try {
      const { items: secItems } = await db.list("admin_security", { limit: 10 });
      secRecord = secItems[0];
    } catch {
    }
    const DEFAULT_SALT = "zgi_sec_salt_2026";
    const DEFAULT_HASH = "fb2a4168334a02aee93e2ffa05eed0e2c22e8eeb191a91ed85a6061696eb5f47";
    const salt = secRecord?.salt || DEFAULT_SALT;
    const hash = secRecord?.passwordHash || DEFAULT_HASH;
    authenticated = verifyPassword(password, String(hash), String(salt));
    if (!authenticated) {
      const envPass = process.env.ZENITH_ADMIN_PASSWORD;
      if (envPass && envPass.trim() !== "") {
        authenticated = password === envPass.trim();
      }
    }
    if (!authenticated) {
      await recordAdminLoginAttempt(ip, false);
      res.status(401).json({ message: "Invalid administrator credentials" });
      return;
    }
    await recordAdminLoginAttempt(ip, true);
    const token = generateAdminSessionToken(ADMIN_EMAIL);
    await db.add("admin_sessions", [{
      token,
      email: ADMIN_EMAIL,
      ip,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }]).catch(() => {
    });
    await db.add("admin_audit", [{
      event: "ADMIN_LOGIN_SUCCESS",
      details: `Administrator authenticated successfully from IP ${ip}`,
      ip,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }]).catch(() => {
    });
    res.json({ authenticated: true, token, email: ADMIN_EMAIL });
  } catch (err) {
    res.status(500).json({ message: err?.message || "Internal login error" });
  }
});
apiRouter.post("/admin/change-password", async (req, res) => {
  const ip = getClientIp(req);
  if (!await requireAdminSession(req)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const b = req.body;
  const currentPassword = String(b.currentPassword || "");
  const newPassword = String(b.newPassword || "");
  if (!newPassword || newPassword.length < 8) {
    res.status(400).json({ message: "New password must be at least 8 characters in length." });
    return;
  }
  try {
    const { items: secItems } = await db.list("admin_security", { limit: 10 });
    const secRecord = secItems[0];
    let currentValid = false;
    if (secRecord && secRecord.passwordHash && secRecord.salt) {
      currentValid = verifyPassword(currentPassword, String(secRecord.passwordHash), String(secRecord.salt));
    } else {
      const envPass = process.env.ZENITH_ADMIN_PASSWORD;
      if (envPass && envPass.trim() !== "") {
        currentValid = currentPassword === envPass.trim();
      }
    }
    if (!currentValid) {
      res.status(401).json({ message: "Current password verification failed." });
      return;
    }
    const { hash, salt } = hashPassword(newPassword);
    if (secRecord && secRecord.id) {
      await db.delete("admin_security", [secRecord.id]);
    }
    await db.add("admin_security", [{
      id: "sec_admin_cred",
      salt,
      passwordHash: hash,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    }]);
    await db.add("admin_audit", [{
      event: "ADMIN_PASSWORD_UPDATED",
      details: `Administrator password changed from IP ${ip}`,
      ip,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    }]).catch(() => {
    });
    res.json({ success: true, message: "Administrator password updated successfully." });
  } catch (err) {
    res.status(500).json({ message: err?.message || "Failed to update password" });
  }
});
apiRouter.post("/admin/verify", async (req, res) => {
  const token = String(req.body?.token || "");
  const valid = await isValidAdminToken(token);
  if (valid) {
    res.json({ authenticated: true, email: ADMIN_EMAIL });
  } else {
    res.status(401).json({ authenticated: false, message: "Invalid or expired session" });
  }
});
apiRouter.post("/admin/logout", async (req, res) => {
  try {
    const token = String(req.body?.token || req.headers["x-zenith-admin-token"] || "");
    if (token) {
      const { items } = await db.list("admin_sessions", { limit: 100 });
      const matched = items.filter((s) => s.token === token).map((s) => String(s.id));
      if (matched.length) {
        await db.delete("admin_sessions", matched);
      }
    }
  } catch {
  }
  res.json({ signedOut: true });
});
apiRouter.get("/admin/applications", async (req, res) => {
  if (!await requireAdminSession(req)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const result = await adminList();
  res.json(result);
});
apiRouter.post("/admin/applications", async (req, res) => {
  const b = req.body;
  const t = String(b.token || "");
  if (!await isValidAdminToken(t)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const result = await adminList();
  res.json(result);
});
apiRouter.get("/admin/applications/:id", async (req, res) => {
  if (!await requireAdminSession(req)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const application = await adminGet(req.params.id);
  if (!application) {
    res.status(404).json({ message: "Application not found" });
    return;
  }
  res.json({ application });
});
apiRouter.post("/admin/applications/:id", async (req, res) => {
  const b = req.body;
  const t = String(b.token || "");
  if (!await isValidAdminToken(t)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const application = await adminGet(req.params.id);
  if (!application) {
    res.status(404).json({ message: "Application not found" });
    return;
  }
  res.json({ application });
});
async function sendSystemEmail(options) {
  let resendKey = "";
  let brevoKey = "";
  try {
    resendKey = await secrets.readSecret("RESEND_API_KEY");
  } catch {
  }
  if (!resendKey && process.env.RESEND_API_KEY) {
    resendKey = process.env.RESEND_API_KEY;
  }
  try {
    brevoKey = await secrets.readSecret("BREVO_API_KEY");
  } catch {
  }
  if (!brevoKey && process.env.BREVO_API_KEY) {
    brevoKey = process.env.BREVO_API_KEY;
  }
  if (resendKey) {
    try {
      const fromEmail = process.env.RESEND_FROM_EMAIL || "Zenith Global Innovation <info@zenithglobalinnovation.com.ng>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${resendKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: fromEmail,
          reply_to: "info@zenithglobalinnovation.com.ng",
          to: [options.to],
          subject: options.subject,
          html: options.htmlContent
        })
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        console.log(`[RESEND SUCCESS] Email dispatched to ${options.to} (ID: ${data?.id})`);
        return { success: true, provider: "Resend", messageId: data?.id };
      } else {
        const errDetail = await res.text().catch(() => "");
        console.warn(`[RESEND REJECTED] HTTP ${res.status}: ${errDetail.slice(0, 250)}`);
      }
    } catch (e) {
      console.warn("[RESEND EXCEPTION]", e?.message);
    }
  }
  if (brevoKey) {
    try {
      const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "api-key": brevoKey,
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          sender: {
            name: "Zenith Global Innovation",
            email: "info@zenithglobalinnovation.com.ng"
          },
          to: [{ email: options.to, name: options.name || options.to }],
          subject: options.subject,
          htmlContent: options.htmlContent
        })
      });
      if (response.ok) {
        const data = await response.json().catch(() => ({}));
        console.log(`[BREVO SUCCESS] Email dispatched to ${options.to}`);
        return { success: true, provider: "Brevo", messageId: data?.messageId };
      } else {
        const detail = await response.text().catch(() => "");
        if (response.status === 401) {
          console.log("[EMAIL NOTICE] Stored Brevo key is unauthorized or expired (HTTP 401). Deactivating invalid key.");
          try {
            await secrets.writeSecret("BREVO_API_KEY", "");
            process.env.BREVO_API_KEY = "";
          } catch {
          }
          return {
            success: false,
            provider: "Brevo",
            error: "Brevo API key is unauthorized or inactive. Please configure an active Resend or Brevo API key in the Admin Portal."
          };
        }
        console.warn(`[BREVO NOTICE] HTTP ${response.status}: ${detail.slice(0, 250)}`);
        return { success: false, provider: "Brevo", error: `Brevo response (HTTP ${response.status}): ${detail.slice(0, 200)}` };
      }
    } catch (err) {
      return { success: false, provider: "Brevo", error: err?.message || "Brevo network error" };
    }
  }
  return {
    success: false,
    provider: "None",
    error: "No active email provider configured (configure RESEND_API_KEY or BREVO_API_KEY in Admin Portal)"
  };
}
async function sendStatusUpdateEmail(applicantEmail, applicantName, role, reference, newStatus, customNote, interviewChannel, interviewContact, interviewDeadline) {
  try {
    const isInterview = newStatus === "Shortlisted" || newStatus === "Interview";
    const channel = interviewChannel || "Telegram";
    const defaultContact = channel === "Zangi" ? "5135448181" : channel === "WhatsApp" ? "+1 (800) 492-3684" : "@Alexander_caldwell1";
    const contact = interviewContact && interviewContact !== "@ZenithTalentLead" ? interviewContact : defaultContact;
    const deadline = interviewDeadline || "48 hours";
    let directLink = "mailto:info@zenithglobalinnovation.com.ng";
    const channelLower = channel.toLowerCase();
    if (channelLower.includes("telegram")) {
      const handleClean = contact.replace("@", "").trim();
      directLink = `https://t.me/${handleClean}`;
    } else if (channelLower.includes("whatsapp")) {
      const phoneClean = contact.replace(/[^0-9]/g, "");
      directLink = `https://wa.me/${phoneClean}?text=Hello%2C%20I%20am%20contacting%20you%20regarding%20my%20Zenith%20Global%20Innovation%20interview%20allocation%20under%20reference%20${reference}.`;
    } else if (channelLower.includes("zangi")) {
      const zangiNum = contact.replace(/[^0-9]/g, "");
      directLink = zangiNum ? `https://zangi.com/dl?number=${zangiNum}` : "https://zangi.com";
    } else if (contact.startsWith("http")) {
      directLink = contact;
    }
    const buttonColor = channelLower.includes("whatsapp") ? "#16a34a" : channelLower.includes("zangi") ? "#ea580c" : "#2563eb";
    let subject = `Application Update: ${newStatus} \u2014 ${role} | ${reference}`;
    let htmlContent = "";
    if (isInterview) {
      subject = `ACTION REQUIRED: Congratulations on Advancing to Direct Interview \u2014 ${role} | ${reference}`;
      htmlContent = `
<div style="font-family:'Segoe UI',Helvetica,Arial,sans-serif;max-width:620px;margin:auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,0.06);color:#0f172a">
  <!-- Executive Header -->
  <div style="background:#10243e;padding:32px 36px;color:#ffffff;text-align:left">
    <div style="display:inline-block;padding:4px 12px;background:rgba(217,119,6,0.25);border:1px solid #d97706;border-radius:6px;font-size:11px;font-weight:800;color:#fcd34d;letter-spacing:0.12em;text-transform:uppercase;margin-bottom:12px">
      CANDIDATE SELECTION NOTICE \xB7 DIRECT INTERVIEW ALLOCATION
    </div>
    <div style="font-size:24px;font-weight:800;letter-spacing:-0.02em;margin:0 0 6px">ZENITH GLOBAL INNOVATION</div>
    <div style="font-size:13px;opacity:0.85">Connecting Talent Across Continents \xB7 New York \xB7 London \xB7 Singapore \xB7 Toronto</div>
  </div>

  <div style="padding:36px">
    <!-- Big Congratulations Hero -->
    <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:12px;padding:20px;margin-bottom:28px">
      <div style="font-size:18px;font-weight:800;color:#166534;margin-bottom:6px">
        \u{1F389} Congratulations, ${applicantName}!
      </div>
      <p style="margin:0;font-size:14px;color:#15803d;line-height:1.6">
        Following a thorough review of your professional submission, the hiring committee has officially selected your profile to advance to the <strong>Direct Executive Screening & Technical Interview</strong> stage for <strong>${role}</strong>.
      </p>
    </div>

    <p style="font-size:14px;line-height:1.7;color:#334155;margin:0 0 20px">
      Out of thousands of international candidates evaluated for this intake, your background demonstrated the exact caliber of competence, autonomous execution, and technical discipline required by our global corporate clients.
    </p>

    <!-- Urgency Notice -->
    <div style="background:#fffbeb;border:1.5px solid #f59e0b;border-radius:10px;padding:16px 20px;margin-bottom:28px">
      <div style="font-size:12px;font-weight:800;color:#b45309;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:4px">
        \u23F1 STRICT ${deadline.toUpperCase()} CONFIRMATION DEADLINE
      </div>
      <p style="margin:0;font-size:13px;color:#92400e;line-height:1.6">
        Due to active corporate staffing timelines, your interview allocation is reserved for <strong>${deadline}</strong>. Unconfirmed interview slots are promptly reallocated to alternate finalists on our talent waitlist.
      </p>
    </div>

    <!-- The Handover & Interview Directive Box -->
    <div style="background:#0f172a;color:#ffffff;border-radius:14px;padding:26px;margin-bottom:28px">
      <div style="font-size:11px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#38bdf8;margin-bottom:10px">
        ACTION REQUIRED \xB7 DIRECT RECRUITER CONTACT HANDOVER
      </div>
      <p style="margin:0 0 16px;font-size:14px;color:#cbd5e1;line-height:1.6">
        To conduct your real-time interview, verify your credentials, and receive the official <strong>Zenith Company Onboarding Dossier & Role Specification Brief</strong>, you must contact our Senior Talent Lead directly:
      </p>
      
      <div style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.15);border-radius:10px;padding:16px;margin-bottom:20px">
        <div style="margin-bottom:8px;font-size:13px">
          <span style="color:#94a3b8">Assigned Interview Platform:</span> 
          <strong style="color:#ffffff;margin-left:6px">${channel}</strong>
        </div>
        <div style="margin-bottom:8px;font-size:13px">
          <span style="color:#94a3b8">Recruiter Direct Contact:</span> 
          <strong style="color:#38bdf8;margin-left:6px;font-size:15px">${contact}</strong>
        </div>
        <div style="font-size:13px">
          <span style="color:#94a3b8">Official Verification Code to Quote:</span> 
          <strong style="color:#fcd34d;font-family:monospace;font-size:15px;margin-left:6px;background:rgba(0,0,0,0.3);padding:2px 8px;border-radius:4px">${reference}</strong>
        </div>
      </div>

      ${channelLower.includes("zangi") ? `
      <div style="background:rgba(234,88,12,0.15);border:1px solid #ea580c;border-radius:8px;padding:12px 14px;margin-bottom:20px;font-size:12.5px;color:#fed7aa;line-height:1.5">
        \u{1F4AC} <strong>Zangi Safe Messenger Instructions:</strong> Open your Zangi app on your mobile device or desktop, search or add recruiter number <strong>${contact}</strong>, and send your reference code (<strong>${reference}</strong>) to immediately start your onboarding briefing.
      </div>` : ""}

      <div style="text-align:center">
        <a href="${directLink}" target="_blank" style="display:inline-block;background:${buttonColor};color:#ffffff;text-decoration:none;font-weight:800;font-size:14px;padding:14px 28px;border-radius:8px;letter-spacing:0.02em">
          Connect with Recruiter on ${channel} Now \u2192
        </a>
      </div>
    </div>

    <!-- Official Reference Details -->
    <div style="padding:18px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:24px">
      <p style="margin:0 0 8px;font-size:13px;color:#475569"><strong>Candidate Name:</strong> ${applicantName}</p>
      <p style="margin:0 0 8px;font-size:13px;color:#475569"><strong>Role Applied:</strong> ${role}</p>
      <p style="margin:0;font-size:13px;color:#475569"><strong>Current Stage:</strong> <span style="font-weight:800;color:#1e40af">${newStatus}</span></p>
    </div>

    ${customNote ? `<div style="padding:16px;background:#eff6ff;border-left:4px solid #2563eb;margin-bottom:24px;border-radius:4px"><strong style="display:block;margin-bottom:6px;color:#1e40af;font-size:13px">Recruitment Team Briefing Note:</strong><p style="margin:0;color:#1e3a8a;font-size:13px;line-height:1.6">${customNote}</p></div>` : ""}

    <p style="font-size:13px;color:#64748b;line-height:1.6;margin:0 0 20px">
      During your direct screening session, your interviewer will review your technical portfolio, confirm remuneration terms, answer questions regarding day-to-day operations, and provide the official company documents.
    </p>

    <div style="border-top:1px solid #e2e8f0;padding-top:20px;font-size:12px;color:#64748b">
      <p style="margin:0 0 4px"><strong>Zenith Global Innovation Recruitment Directorate</strong></p>
      <p style="margin:0 0 4px">Headquarters: New York, USA \xB7 London \xB7 Singapore \xB7 Toronto</p>
      <p style="margin:0">Official Contacts: <a href="mailto:info@zenithglobalinnovation.com.ng" style="color:#2563eb;text-decoration:none">info@zenithglobalinnovation.com.ng</a> \xB7 <a href="mailto:zenithglobalinnovationhq@protonmail.com" style="color:#2563eb;text-decoration:none">zenithglobalinnovationhq@protonmail.com</a></p>
    </div>
  </div>
</div>`;
    } else {
      htmlContent = `
<div style="font-family:'Segoe UI',Helvetica,Arial,sans-serif;max-width:620px;margin:auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,0.06);color:#0f172a">
  <div style="padding:28px 32px;background:#10243e;color:#fff">
    <div style="font-size:20px;font-weight:700">ZENITH GLOBAL INNOVATION</div>
    <div style="margin-top:6px;font-size:12px;opacity:.85">Connecting Talent Across Continents \xB7 New York \xB7 London \xB7 Singapore \xB7 Toronto</div>
  </div>
  <div style="padding:32px">
    <p style="font-size:16px;font-weight:700;color:#0f172a;margin:0 0 14px">Dear ${applicantName},</p>
    <p style="font-size:14px;line-height:1.6;color:#334155;margin:0 0 20px">
      We are pleased to provide you with an official update regarding your candidacy for the <strong>${role}</strong> position at Zenith Global Innovation.
    </p>
    <div style="padding:18px;background:#f8fafc;border:1px solid #dfe6ee;border-radius:10px;margin-bottom:20px">
      <p style="margin:0 0 8px;font-size:13px"><strong>Application Reference:</strong> <span style="font-family:monospace;color:#0f172a">${reference}</span></p>
      <p style="margin:0 0 8px;font-size:13px"><strong>Position:</strong> ${role}</p>
      <p style="margin:0;font-size:13px"><strong>Updated Stage:</strong> <span style="display:inline-block;padding:4px 12px;background:#e0f2fe;color:#0369a1;border-radius:999px;font-weight:700">${newStatus}</span></p>
    </div>
    ${customNote ? `<div style="padding:16px;background:#eff6ff;border-left:4px solid #2563eb;margin-bottom:20px;border-radius:4px"><strong style="display:block;margin-bottom:6px;color:#1e40af;font-size:13px">Recruitment Team Note:</strong><p style="margin:0;color:#1e3a8a;font-size:13px;line-height:1.6">${customNote}</p></div>` : ""}
    <p style="font-size:13px;color:#64748b;line-height:1.6">You can check the live progress of your application at any time using your application reference code on our portal.</p>
    <p style="font-size:13px;color:#64748b;line-height:1.6">For management or general enquiries, contact <a href="mailto:info@zenithglobalinnovation.com.ng" style="color:#2563eb;text-decoration:none">info@zenithglobalinnovation.com.ng</a> or <a href="mailto:zenithglobalinnovationhq@protonmail.com" style="color:#2563eb;text-decoration:none">zenithglobalinnovationhq@protonmail.com</a>.</p>
    <div style="border-top:1px solid #e2e8f0;padding-top:16px;margin-top:20px;font-size:12px;color:#64748b">
      <strong>Talent Acquisition Directorate</strong><br>Zenith Global Innovation
    </div>
  </div>
</div>`;
    }
    const result = await sendSystemEmail({
      to: applicantEmail,
      name: applicantName,
      subject,
      htmlContent
    });
    return { success: result.success, error: result.error, provider: result.provider };
  } catch (err) {
    return { success: false, error: err?.message || "Failed to dispatch update email" };
  }
}
apiRouter.put("/admin/applications/:id/status", async (req, res) => {
  if (!await requireAdminSession(req)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const status = String(req.body?.status || "");
  const notifyApplicant = Boolean(req.body?.notifyApplicant);
  const customNote = req.body?.customNote ? String(req.body.customNote) : void 0;
  const interviewChannel = req.body?.interviewChannel ? String(req.body.interviewChannel) : void 0;
  const interviewContact = req.body?.interviewContact ? String(req.body.interviewContact) : void 0;
  const interviewDeadline = req.body?.interviewDeadline ? String(req.body.interviewDeadline) : void 0;
  const extraData = {};
  if (interviewChannel) extraData.interviewChannel = interviewChannel;
  if (interviewContact) extraData.interviewContact = interviewContact;
  if (interviewDeadline) extraData.interviewDeadline = interviewDeadline;
  const ok = await adminStatus(req.params.id, status, ADMIN_EMAIL, extraData);
  if (!ok) {
    res.status(400).json({ message: "Unable to update application status" });
    return;
  }
  let emailSent = false;
  let emailError = "";
  if (notifyApplicant) {
    const item = await adminGet(req.params.id);
    if (item && item.email) {
      const result = await sendStatusUpdateEmail(
        String(item.email),
        String(item.name || "Applicant"),
        String(item.jobTitle || item.desiredRole || "Position"),
        String(item.reference),
        status,
        customNote,
        interviewChannel || item.interviewChannel || item.preferredChannel,
        interviewContact || item.interviewContact,
        interviewDeadline || item.interviewDeadline
      );
      emailSent = result.success;
      emailError = result.error || "";
    }
  }
  res.json({ updated: true, status, emailSent, emailError });
});
apiRouter.post("/admin/applications/:id/status", async (req, res) => {
  const b = req.body;
  const t = String(b.token || "");
  if (!await isValidAdminToken(t)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const status = String(b.status || "");
  const notifyApplicant = Boolean(b.notifyApplicant);
  const customNote = b.customNote ? String(b.customNote) : void 0;
  const interviewChannel = b.interviewChannel ? String(b.interviewChannel) : void 0;
  const interviewContact = b.interviewContact ? String(b.interviewContact) : void 0;
  const interviewDeadline = b.interviewDeadline ? String(b.interviewDeadline) : void 0;
  const extraData = {};
  if (interviewChannel) extraData.interviewChannel = interviewChannel;
  if (interviewContact) extraData.interviewContact = interviewContact;
  if (interviewDeadline) extraData.interviewDeadline = interviewDeadline;
  const ok = await adminStatus(req.params.id, status, ADMIN_EMAIL, extraData);
  if (!ok) {
    res.status(400).json({ message: "Unable to update application status" });
    return;
  }
  let emailSent = false;
  let emailError = "";
  if (notifyApplicant) {
    const item = await adminGet(req.params.id);
    if (item && item.email) {
      const result = await sendStatusUpdateEmail(
        String(item.email),
        String(item.name || "Applicant"),
        String(item.jobTitle || item.desiredRole || "Position"),
        String(item.reference),
        status,
        customNote,
        interviewChannel || item.interviewChannel || item.preferredChannel,
        interviewContact || item.interviewContact,
        interviewDeadline || item.interviewDeadline
      );
      emailSent = result.success;
      emailError = result.error || "";
    }
  }
  res.json({ updated: true, status, emailSent, emailError });
});
apiRouter.post("/admin/applications/:id/note", async (req, res) => {
  const b = req.body;
  const t = String(b.token || "");
  if (!await isValidAdminToken(t)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const note = String(b.note || "").trim();
  if (!note) {
    res.status(400).json({ message: "Note is required" });
    return;
  }
  const ok = await adminAddNote(req.params.id, note, ADMIN_EMAIL);
  if (ok) {
    res.json({ saved: true });
  } else {
    res.status(400).json({ message: "Unable to save note" });
  }
});
apiRouter.get("/admin/audit", async (req, res) => {
  if (!await requireAdminSession(req)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  res.json({ events: await adminAudit() });
});
apiRouter.post("/admin/audit", async (req, res) => {
  const b = req.body;
  const t = String(b.token || "");
  if (!await isValidAdminToken(t)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  res.json({ events: await adminAudit() });
});
apiRouter.post("/admin/brevo/status", async (req, res) => {
  const b = req.body;
  const t = String(b.token || "");
  if (!await isValidAdminToken(t)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  let resendKey = "";
  let brevoKey = "";
  try {
    resendKey = await secrets.readSecret("RESEND_API_KEY");
  } catch {
  }
  if (!resendKey && process.env.RESEND_API_KEY) resendKey = process.env.RESEND_API_KEY;
  try {
    brevoKey = await secrets.readSecret("BREVO_API_KEY");
  } catch {
  }
  if (!brevoKey && process.env.BREVO_API_KEY) brevoKey = process.env.BREVO_API_KEY;
  let resendValid = false;
  let resendError = "";
  let resendDomains = [];
  if (resendKey) {
    try {
      const rRes = await fetch("https://api.resend.com/domains", {
        headers: { "Authorization": `Bearer ${resendKey}`, "Accept": "application/json" }
      });
      if (rRes.ok) {
        const rData = await rRes.json().catch(() => ({ data: [] }));
        resendDomains = rData?.data || [];
        resendValid = true;
      } else {
        const rErr = await rRes.text().catch(() => "");
        resendError = `Resend HTTP ${rRes.status}: ${rErr.slice(0, 150)}`;
      }
    } catch (e) {
      resendError = e?.message || "Network error";
    }
  }
  let brevoValid = false;
  let brevoError = "";
  let brevoAccountEmail = "";
  if (brevoKey) {
    try {
      const bRes = await fetch("https://api.brevo.com/v3/account", {
        headers: { "api-key": brevoKey, "Accept": "application/json" }
      });
      if (bRes.ok) {
        const bData = await bRes.json().catch(() => ({}));
        brevoAccountEmail = bData?.email || "";
        brevoValid = true;
      } else {
        const bErr = await bRes.text().catch(() => "");
        brevoError = `Brevo HTTP ${bRes.status}: ${bErr.slice(0, 150)}`;
      }
    } catch (e) {
      brevoError = e?.message || "Network error";
    }
  }
  const isConfigured = Boolean(resendKey || brevoKey);
  const isValid = resendValid || brevoValid;
  let activeProvider = "None";
  if (resendValid && brevoValid) {
    activeProvider = "Resend (Primary) + Brevo (Failover)";
  } else if (resendValid) {
    activeProvider = "Resend (Active)";
  } else if (brevoValid) {
    activeProvider = "Brevo (Active)";
  }
  res.json({
    configured: isConfigured,
    valid: isValid,
    provider: activeProvider,
    resend: {
      configured: Boolean(resendKey),
      valid: resendValid,
      domains: resendDomains.map((d) => ({ name: d.name, status: d.status })),
      error: resendError
    },
    brevo: {
      configured: Boolean(brevoKey),
      valid: brevoValid,
      accountEmail: brevoAccountEmail,
      error: brevoError
    },
    senderEmail: "intake@zenithglobalinnovation.com.ng",
    message: isValid ? `Email dispatcher active via ${activeProvider}. Confirmation emails are operational.` : isConfigured ? "Email provider key configured, awaiting verification." : "No email key configured. Add a Resend (re_...) or Brevo (xkeysib-...) key."
  });
});
apiRouter.post("/admin/brevo/test", async (req, res) => {
  const b = req.body;
  const t = String(b.token || "");
  if (!await isValidAdminToken(t)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const recipient = String(b.recipientEmail || ADMIN_EMAIL).trim();
  const testHtml = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#0f172a">
      <div style="background:#10243e;padding:24px;color:#fff">
        <h2 style="margin:0">Zenith Global Innovation</h2>
        <p style="margin:4px 0 0;font-size:12px;opacity:0.85">Recruitment Operations \xB7 Email Integration Diagnostic</p>
      </div>
      <div style="padding:24px;border:1px solid #e2e8f0;border-top:none">
        <p>Hello,</p>
        <p>This is an automated test notification confirming that your <strong>Transactional Email Integration</strong> is properly authenticated and operating successfully for Zenith Global Innovation.</p>
        <div style="background:#f1f5f9;padding:16px;border-radius:8px;font-size:13px;margin:20px 0">
          <p style="margin:0 0 6px"><strong>Sender:</strong> intake@zenithglobalinnovation.com.ng</p>
          <p style="margin:0 0 6px"><strong>Recipient:</strong> ${recipient}</p>
          <p style="margin:0"><strong>Timestamp:</strong> ${(/* @__PURE__ */ new Date()).toISOString()}</p>
        </div>
        <p style="font-size:12px;color:#64748b">Automatic candidate intake confirmations and stage progression updates are now operating live.</p>
      </div>
    </div>
  `;
  const result = await sendSystemEmail({
    to: recipient,
    name: "Zenith Administrator",
    subject: "[Test] Email Integration Verification \u2014 Zenith Global Innovation",
    htmlContent: testHtml
  });
  if (result.success) {
    res.json({
      success: true,
      provider: result.provider,
      messageId: result.messageId || "ok",
      recipient,
      message: `Test email successfully dispatched via ${result.provider} to ${recipient}!`
    });
  } else {
    res.status(400).json({
      success: false,
      provider: result.provider,
      error: result.error || "Failed to dispatch email"
    });
  }
});
apiRouter.post("/admin/brevo/key", async (req, res) => {
  const b = req.body;
  const t = String(b.token || "");
  if (!await isValidAdminToken(t)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const rawKey = String(b.apiKey || "").trim();
  if (!rawKey) {
    res.status(400).json({ message: "API Key is required" });
    return;
  }
  if (rawKey.startsWith("re_")) {
    try {
      await secrets.writeSecret("RESEND_API_KEY", rawKey);
      const testRes = await fetch("https://api.resend.com/domains", {
        headers: { "Authorization": `Bearer ${rawKey}`, "Accept": "application/json" }
      });
      if (testRes.ok) {
        const dData = await testRes.json().catch(() => ({ data: [] }));
        const domains = dData?.data || [];
        const domainNames = domains.map((d) => d.name).join(", ") || "zenithglobalinnovation.com.ng";
        res.json({
          success: true,
          valid: true,
          provider: "Resend",
          message: `Resend API Key verified and active! Connected domain(s): ${domainNames}.`
        });
      } else {
        const errText = await testRes.text().catch(() => "");
        res.json({
          success: true,
          valid: false,
          provider: "Resend",
          warning: `Key saved to server, but Resend returned HTTP ${testRes.status}: ${errText.slice(0, 200)}`
        });
      }
    } catch (err) {
      res.status(500).json({ message: err?.message || "Failed to verify Resend API key" });
    }
  } else {
    try {
      await secrets.writeSecret("BREVO_API_KEY", rawKey);
      const accRes = await fetch("https://api.brevo.com/v3/account", {
        headers: { "api-key": rawKey, "Accept": "application/json" }
      });
      if (accRes.ok) {
        const accData = await accRes.json().catch(() => ({}));
        res.json({
          success: true,
          valid: true,
          provider: "Brevo",
          message: `Brevo API key saved and verified! Connected to ${accData.email || "account"}.`,
          accountEmail: accData.email
        });
      } else {
        const errText = await accRes.text().catch(() => "");
        res.json({
          success: true,
          valid: false,
          provider: "Brevo",
          warning: `Key saved to server, but Brevo returned HTTP ${accRes.status}: ${errText.slice(0, 200)}`
        });
      }
    } catch (err) {
      res.status(500).json({ message: err?.message || "Failed to update Brevo API key" });
    }
  }
});
apiRouter.get("/jobs", async (_req, res) => {
  try {
    const jobs = await ensureJobs();
    res.json({ jobs });
  } catch (err) {
    res.status(500).json({ message: err?.message || "Failed to fetch jobs" });
  }
});
apiRouter.post("/resumes", async (req, res) => {
  try {
    const b = req.body;
    if (!b.filename || !b.content || !b.contentType) {
      res.status(400).json({ message: "Resume file is required" });
      return;
    }
    const name = String(b.filename).replace(/[^a-zA-Z0-9._-]/g, "_");
    const resumePath = `applications/resumes/${Date.now()}-${name}`;
    const [ok] = await storage.write([{
      path: resumePath,
      content: String(b.content),
      contentType: String(b.contentType)
    }]);
    if (!ok) {
      res.status(500).json({ message: "Could not securely store resume" });
      return;
    }
    res.status(201).json({ path: resumePath });
  } catch (err) {
    res.status(500).json({ message: err?.message || "Failed to process resume" });
  }
});
apiRouter.get("/resumes/file/*", async (req, res) => {
  try {
    const filePath = req.params[0];
    if (!filePath) {
      res.status(400).send("File path required");
      return;
    }
    const file = await storage.read(filePath);
    if (!file) {
      res.status(404).send("Resume file not found");
      return;
    }
    res.setHeader("Content-Type", file.contentType);
    res.setHeader("Content-Disposition", `inline; filename="${path4.basename(filePath)}"`);
    res.send(file.buffer);
  } catch (err) {
    res.status(500).send("Error retrieving file");
  }
});
apiRouter.post("/applications", rateLimiter("submit-app", 12, 15 * 60 * 1e3), async (req, res) => {
  try {
    const b = req.body;
    const missing = [];
    if (!b.name || String(b.name).trim() === "") missing.push("Full legal name");
    if (!b.email || String(b.email).trim() === "") missing.push("Email address");
    if (!b.phone || String(b.phone).trim() === "") missing.push("Primary phone number");
    if (!b.country || String(b.country).trim() === "") missing.push("Country of residence");
    if (!b.nationality || String(b.nationality).trim() === "") missing.push("Nationality");
    if (!b.dob || String(b.dob).trim() === "") missing.push("Date of birth");
    if (!b.gender || String(b.gender).trim() === "") missing.push("Gender");
    if (!b.address || String(b.address).trim() === "") missing.push("Residential address");
    if (!b.availability || String(b.availability).trim() === "") missing.push("Availability / start date");
    if (!b.education || String(b.education).trim() === "") missing.push("Education level");
    if (!b.field || String(b.field).trim() === "") missing.push("Field of study");
    if (!b.resumePath && !b.resumeName) missing.push("Resume / CV document");
    if (!b.resumePath && b.resumeName) b.resumePath = b.resumeName;
    if (!b.signature || String(b.signature).trim() === "") missing.push("Digital signature");
    if (!b.preferredChannel || String(b.preferredChannel).trim() === "") {
      b.preferredChannel = "Telegram";
    }
    if (!b.contactHandle || String(b.contactHandle).trim() === "") {
      missing.push("Interview contact handle (Telegram @username, WhatsApp number, or Zangi ID)");
    }
    if (missing.length > 0) {
      res.status(400).json({
        message: `Please complete the following required field${missing.length > 1 ? "s" : ""}: ${missing.join(", ")}.`,
        missingFields: missing
      });
      return;
    }
    const emailStr = String(b.email || "").trim().toLowerCase();
    const [localPart] = emailStr.split("@");
    const cleanUser = (localPart || "").replace(/[^a-z]/g, "");
    if (cleanUser.length >= 7 && /[bcdfghjklmnpqrstvwxyz]{6,}/i.test(cleanUser) && !cleanUser.includes("schmidt") || /([a-z0-9]{2,})\1{2,}/i.test(localPart || "")) {
      res.status(400).json({
        message: "The submitted email address appears to contain random or invalid character patterns. Please provide a valid, active email address.",
        missingFields: ["Email address"]
      });
      return;
    }
    b.expectedSalary = b.expectedSalary && String(b.expectedSalary).trim() !== "" ? String(b.expectedSalary).trim() : "Open / Negotiable";
    b.employer = b.employer && String(b.employer).trim() !== "" ? String(b.employer).trim() : "Not specified";
    b.currentTitle = b.currentTitle && String(b.currentTitle).trim() !== "" ? String(b.currentTitle).trim() : "Not specified";
    const reference = "ZGI-2026-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const submittedAt = (/* @__PURE__ */ new Date()).toISOString();
    const responseBy = new Date(Date.now() + 5 * 864e5).toISOString().slice(0, 10);
    const preferredChannel = String(b.preferredChannel || "Telegram");
    const contactHandle = String(b.contactHandle || "").trim();
    const source = String(b.source || "Direct").trim();
    const additionalRoles = Array.isArray(b.additionalRoles) ? b.additionalRoles.filter(Boolean) : b.additionalRoles ? [String(b.additionalRoles)] : [];
    const initialRecord = {
      ...b,
      preferredChannel,
      contactHandle,
      source: source || "Direct",
      additionalRoles,
      reference,
      status: "Application Received",
      submittedAt,
      estimatedResponseDate: responseBy,
      companyEmail: "info@zenithglobalinnovation.com.ng",
      emailSent: false,
      emailError: ""
    };
    const [id] = await db.add("applications", [initialRecord]);
    if (!id) {
      res.status(500).json({ message: "Could not save application" });
      return;
    }
    let emailSent = false;
    let emailError = "";
    const applicantName = String(b.name);
    const role = String(b.jobTitle || b.desiredRole || b.jobId);
    try {
      const htmlContent = `
<div style="font-family:'Segoe UI',-apple-system,BlinkMacSystemFont,Roboto,Helvetica,Arial,sans-serif;max-width:640px;margin:auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;box-shadow:0 10px 25px rgba(0,0,0,0.05);color:#0f172a">
  <div style="background:linear-gradient(135deg,#0a192f 0%,#1e3a5f 100%);padding:36px 32px;color:#ffffff;text-align:left">
    <div style="display:inline-block;padding:4px 12px;background:rgba(217,119,6,0.25);border:1px solid #f59e0b;border-radius:20px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#fef3c7;margin-bottom:12px">
      \u25CF Official Candidate Intake \xB7 Priority Fast-Track
    </div>
    <h1 style="margin:0;font-size:24px;font-weight:800;letter-spacing:-0.5px;color:#ffffff">ZENITH GLOBAL INNOVATION</h1>
    <p style="margin:6px 0 0;font-size:13px;color:#94a3b8;letter-spacing:0.3px">Global Workforce & Strategic Talent Operations \xB7 Confidential</p>
  </div>

  <div style="padding:32px 32px 24px">
    <div style="background:#f0fdf4;border-left:4px solid #16a34a;padding:16px 20px;border-radius:0 8px 8px 0;margin-bottom:24px">
      <h3 style="margin:0 0 4px;font-size:16px;color:#15803d;font-weight:700">Congratulations, ${applicantName}</h3>
      <p style="margin:0;font-size:13px;color:#166534;line-height:1.5">
        Your candidate dossier for the position of <strong>${role}</strong> has been logged into our executive intake registry. Due to the high caliber of your submitted credentials, your profile has been tagged for accelerated qualification review.
      </p>
    </div>

    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:20px;margin-bottom:24px">
      <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#64748b;margin-bottom:12px">Candidate Profile Credentials</div>
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <tr>
          <td style="padding:6px 0;color:#64748b;width:40%">Application Reference:</td>
          <td style="padding:6px 0;font-family:monospace;font-weight:800;color:#0a192f;font-size:14px">${reference}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#64748b">Target Position:</td>
          <td style="padding:6px 0;font-weight:600;color:#0f172a">${role}</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#64748b">Current Pipeline Stage:</td>
          <td style="padding:6px 0;font-weight:700;color:#2563eb">Application Received & Under Executive Review</td>
        </tr>
        <tr>
          <td style="padding:6px 0;color:#64748b">Registered Interview Channel:</td>
          <td style="padding:6px 0;font-weight:700;color:#0f172a">${preferredChannel} (${contactHandle})</td>
        </tr>
      </table>
    </div>

    <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:18px 20px;margin-bottom:24px">
      <div style="font-size:13px;font-weight:700;color:#92400e;margin-bottom:4px">\u26A0\uFE0F Critical Hiring Notice \u2014 Limited Quota Allocation</div>
      <p style="margin:0;font-size:12px;color:#78350f;line-height:1.55">
        Zenith Global Innovation conducts structured, highly competitive screening cycles. Once our Talent Assessment committee completes credential verification, shortlisted candidates are issued exclusive interview access windows. <strong>Please keep your ${preferredChannel} account active and accessible at ${contactHandle}.</strong>
      </p>
    </div>

    <p style="font-size:13px;line-height:1.6;color:#334155;margin-bottom:20px">
      Our executive committee completes stage assessments within <strong>3\u20135 business days</strong>. Should your profile progress to the shortlist, you will receive real-time instructions to connect directly with your assigned recruitment director.
    </p>

    <div style="border-top:1px solid #e2e8f0;padding-top:20px;margin-top:28px">
      <p style="font-size:11px;color:#64748b;line-height:1.6;margin:0 0 10px">
        Official corporate communications: <a href="mailto:info@zenithglobalinnovation.com.ng" style="color:#2563eb;text-decoration:none">info@zenithglobalinnovation.com.ng</a> \xB7 <a href="mailto:zenithglobalinnovationhq@protonmail.com" style="color:#2563eb;text-decoration:none">zenithglobalinnovationhq@protonmail.com</a><br>
        Zenith Global Innovation \xB7 International Human Capital Management
      </p>
      <p style="font-size:10px;color:#94a3b8;margin:0">
        This notification was generated automatically for reference ${reference}. Do not reply directly to this automated transactional notice.
      </p>
    </div>
  </div>
</div>`;
      const emailResult = await sendSystemEmail({
        to: String(b.email),
        name: applicantName,
        subject: `Congratulations \u2014 Priority Review Intake Confirmed | ${role} (${reference})`,
        htmlContent
      });
      emailSent = emailResult.success;
      if (!emailResult.success) {
        emailError = emailResult.error || "Failed to dispatch confirmation email";
        console.log(`[APPLICATION NOTICE] Confirmation notice status (${emailResult.provider}): ${emailError}`);
      } else {
        console.log(`[CONFIRMATION EMAIL SENT] via ${emailResult.provider} to ${b.email} for application ${reference}`);
      }
    } catch (err) {
      emailError = err?.message || "Email delivery exception";
      console.error(emailError);
    }
    await db.update("applications", [{
      id,
      record: {
        ...initialRecord,
        emailSent,
        emailError
      }
    }]);
    res.status(201).json({
      id,
      reference,
      status: "Application Received",
      submittedAt,
      estimatedResponseDate: responseBy,
      expectedTimeline: "3-5 business days",
      companyEmail: "info@zenithglobalinnovation.com.ng",
      emailSent,
      emailError: emailSent ? "" : emailError
    });
  } catch (err) {
    res.status(500).json({ message: err?.message || "Failed to submit application" });
  }
});
apiRouter.get("/applications/:reference", async (req, res) => {
  try {
    const rawRef = String(req.params.reference || "").trim().toUpperCase();
    const { items } = await db.list("applications", { limit: 1e3 });
    const item = items.find((x) => String(x.reference || "").trim().toUpperCase() === rawRef);
    if (!item) {
      res.status(404).json({ message: "Application not found. Please verify your reference number." });
      return;
    }
    const rawName = String(item.name || "").trim();
    const maskedName = rawName ? rawName.split(" ").map((part) => part.length > 1 ? `${part[0]}${"*".repeat(Math.min(part.length - 1, 4))}` : part).join(" ") : "Applicant";
    res.json({
      reference: item.reference,
      status: item.status || "Application Received",
      submittedAt: item.submittedAt,
      estimatedResponseDate: item.estimatedResponseDate,
      jobTitle: item.jobTitle || item.desiredRole,
      applicantName: maskedName,
      country: item.country,
      preferredChannel: item.preferredChannel,
      interviewChannel: item.interviewChannel,
      interviewContact: item.interviewContact,
      interviewDeadline: item.interviewDeadline,
      companyEmail: "info@zenithglobalinnovation.com.ng"
    });
  } catch (err) {
    res.status(500).json({ message: err?.message || "Error querying application" });
  }
});
apiRouter.get("/admin/leads", async (req, res) => {
  if (!await requireAdminSession(req)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const { items } = await db.list("leads", { limit: 500 });
  res.json({ leads: items });
});
apiRouter.post("/admin/leads", async (req, res) => {
  const b = req.body;
  const t = String(b.token || "");
  if (!await isValidAdminToken(t)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const { items } = await db.list("leads", { limit: 500 });
  res.json({ leads: items });
});
apiRouter.post("/admin/leads/:id/status", async (req, res) => {
  const b = req.body;
  const t = String(b.token || "");
  if (!await isValidAdminToken(t)) {
    res.status(401).json({ message: "Administrator authentication required" });
    return;
  }
  const nextStatus = String(b.status || "Contacted");
  const [lead] = await db.get("leads", [req.params.id]);
  if (!lead) {
    res.status(404).json({ message: "Lead not found" });
    return;
  }
  const ok = (await db.update("leads", [{ id: req.params.id, record: { ...lead, status: nextStatus, updatedBy: ADMIN_EMAIL, updatedAt: (/* @__PURE__ */ new Date()).toISOString() } }]))[0];
  if (ok) {
    res.json({ updated: true, status: nextStatus });
  } else {
    res.status(400).json({ message: "Failed to update lead status" });
  }
});
apiRouter.post("/leads", rateLimiter("client-lead", 10, 15 * 60 * 1e3), async (req, res) => {
  try {
    const b = req.body;
    if (!b.name || !b.email || !b.message) {
      res.status(400).json({ message: "Name, email and message are required" });
      return;
    }
    const [id] = await db.add("leads", [{
      ...b,
      status: "New",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }]);
    if (!id) {
      res.status(500).json({ message: "Could not save request" });
      return;
    }
    res.status(201).json({ id, received: true });
  } catch (err) {
    res.status(500).json({ message: err?.message || "Error saving lead" });
  }
});
apiRouter.post("/job-alerts", async (req, res) => {
  try {
    const b = req.body;
    const email = String(b.email || "").trim().toLowerCase();
    if (!email || !email.includes("@")) {
      res.status(400).json({ message: "A valid email is required" });
      return;
    }
    const [subscriptionId] = await db.add("job_alerts", [{
      email,
      country: String(b.country || "Any country"),
      category: String(b.category || "All roles"),
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      active: true
    }]);
    if (!subscriptionId) {
      res.status(500).json({ message: "Could not create job alert" });
      return;
    }
    let confirmationSent = false;
    try {
      const html = `
<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;color:#18283d">
  <div style="padding:28px 30px;background:#10243e;color:#fff">
    <strong>ZENITH GLOBAL INNOVATION</strong>
    <div style="font-size:12px;margin-top:6px">Connecting Talent Across Continents</div>
  </div>
  <div style="padding:30px">
    <p>Your Zenith Global Innovation job alert is now active.</p>
    <p><strong>Category:</strong> ${String(b.category || "All roles")}<br><strong>Country:</strong> ${String(b.country || "Any country")}</p>
    <p>We will use this subscription to notify you when relevant opportunities become available.</p>
    <p>For enquiries: <a href="mailto:info@zenithglobalinnovation.com.ng">info@zenithglobalinnovation.com.ng</a> \xB7 <a href="mailto:zenithglobalinnovationhq@protonmail.com">zenithglobalinnovationhq@protonmail.com</a></p>
  </div>
</div>`;
      const res2 = await sendSystemEmail({
        to: email,
        subject: "Your Zenith Global Innovation job alert is active",
        htmlContent: html
      });
      confirmationSent = res2.success;
    } catch {
    }
    res.status(201).json({ subscriptionId, subscribed: true, confirmationSent });
  } catch (err) {
    res.status(500).json({ message: err?.message || "Error processing job alert" });
  }
});
apiRouter.get("/faqs", (req, res) => {
  try {
    const rawContext = String(req.query.context || "all").toLowerCase();
    const allowedContexts = ["all", "seekers", "careers", "track", "contact", "clients", "home"];
    const context = allowedContexts.includes(rawContext) ? rawContext : "all";
    const category = req.query.category ? String(req.query.category) : void 0;
    const q = req.query.q ? String(req.query.q) : void 0;
    const parsedLimit = req.query.limit ? Number(req.query.limit) : void 0;
    const limit = parsedLimit && !Number.isNaN(parsedLimit) && parsedLimit > 0 ? Math.min(parsedLimit, 50) : void 0;
    const payload = queryFaqs({ context, category, q, limit });
    res.setHeader("Cache-Control", "public, max-age=300");
    res.json(payload);
  } catch (err) {
    res.status(500).json({ message: err?.message || "Error loading recruitment FAQs" });
  }
});
apiRouter.get("/profile", async (_req, res) => {
  res.json({ email: ADMIN_EMAIL, name: "Zenith Administrator" });
});

// backend/seoJobsData.json
var seoJobsData_default = {
  organization: {
    "@type": "Organization",
    "@id": "https://www.zenithglobalinnovation.com.ng/#organization",
    name: "Zenith Global Innovation",
    alternateName: "Zenith Global HR & Strategic Remote Staffing",
    url: "https://www.zenithglobalinnovation.com.ng",
    logo: "https://www.zenithglobalinnovation.com.ng/logo.png",
    image: "https://www.zenithglobalinnovation.com.ng/og-image.jpg",
    foundingDate: "2019",
    description: "International corporate recruitment and remote staffing partner connecting thoroughly vetted professionals with companies worldwide.",
    email: "info@zenithglobalinnovation.com.ng",
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "245 West 29th Street, Suite 1204",
        addressLocality: "New York",
        addressRegion: "NY",
        postalCode: "10001",
        addressCountry: "US"
      },
      {
        "@type": "PostalAddress",
        streetAddress: "1350 Avenue of the Americas, Floor 3",
        addressLocality: "New York",
        addressRegion: "NY",
        postalCode: "10018",
        addressCountry: "US"
      },
      {
        "@type": "PostalAddress",
        streetAddress: "400 Park Avenue South, Suite 800",
        addressLocality: "New York",
        addressRegion: "NY",
        postalCode: "10022",
        addressCountry: "US"
      },
      {
        "@type": "PostalAddress",
        streetAddress: "82 Great Eastern Street",
        addressLocality: "London",
        postalCode: "EC2A 4NE",
        addressCountry: "GB"
      },
      {
        "@type": "PostalAddress",
        streetAddress: "152 City Road",
        addressLocality: "London",
        postalCode: "EC1V 9BD",
        addressCountry: "GB"
      },
      {
        "@type": "PostalAddress",
        streetAddress: "10 Marina Boulevard, Level 39",
        addressLocality: "Singapore",
        postalCode: "018956",
        addressCountry: "SG"
      },
      {
        "@type": "PostalAddress",
        streetAddress: "1 Raffles Place, Tower 2",
        addressLocality: "Singapore",
        postalCode: "049315",
        addressCountry: "SG"
      },
      {
        "@type": "PostalAddress",
        streetAddress: "88 Queen's Quay West, Suite 1900",
        addressLocality: "Toronto",
        addressRegion: "ON",
        postalCode: "M5V 2T6",
        addressCountry: "CA"
      },
      {
        "@type": "PostalAddress",
        streetAddress: "199 Bay Street, Commerce Court West",
        addressLocality: "Toronto",
        addressRegion: "ON",
        postalCode: "M5H 2N2",
        addressCountry: "CA"
      }
    ],
    areaServed: [
      "United States",
      "United Kingdom",
      "Canada",
      "Singapore",
      "Australia",
      "Worldwide"
    ],
    knowsAbout: [
      "Remote Staffing",
      "Executive Search",
      "Technical Recruitment",
      "Global Workforce Management"
    ],
    award: "Better Business Bureau (BBB) A+ Accredited Business",
    memberOf: [
      {
        "@type": "Organization",
        name: "Better Business Bureau (BBB)",
        sameAs: "https://www.bbb.org"
      },
      {
        "@type": "Organization",
        name: "Google Cloud Partner Advantage",
        sameAs: "https://cloud.google.com/partners"
      },
      {
        "@type": "Organization",
        name: "Meta Business Partner Network",
        sameAs: "https://www.facebook.com/business/partner-directory"
      }
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "info@zenithglobalinnovation.com.ng",
        url: "https://www.zenithglobalinnovation.com.ng/?page=contact",
        availableLanguage: [
          "English"
        ]
      },
      {
        "@type": "ContactPoint",
        contactType: "recruitment",
        email: "zenithglobalinnovationhq@protonmail.com",
        url: "https://www.zenithglobalinnovation.com.ng/?page=careers",
        availableLanguage: [
          "English"
        ]
      }
    ]
  },
  website: {
    "@type": "WebSite",
    "@id": "https://www.zenithglobalinnovation.com.ng/#website",
    url: "https://www.zenithglobalinnovation.com.ng",
    name: "Zenith Global Innovation",
    publisher: {
      "@id": "https://www.zenithglobalinnovation.com.ng/#organization"
    }
  },
  jobs: [
    {
      slug: "Chief-Technology-Officer-CTO",
      title: "Chief Technology Officer (CTO)",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Chief-Technology-Officer-CTO",
      description: "<p>As Chief Technology Officer (CTO) at Zenith Global Innovation, you set the technical vision, multi-year architecture roadmap, and engineering operating standards for distributed global delivery. You partner directly with executive leadership and enterprise clients to align platform scalability, AI/data readiness, and cybersecurity resilience with commercial growth.</p><p>This executive mandate requires hands-on architectural judgment alongside organizational leadership across remote engineering, SRE, and product teams spanning North America, Europe, and Asia-Pacific. You will oversee cloud economics, technical due diligence, vendor governance, and reliable release velocity across mission-critical systems.</p><h3>Key Responsibilities</h3><ul><li>Author the multi-year technology and platform architecture roadmap spanning cloud infrastructure, API ecosystems, data pipelines, and Zero-Trust security controls.</li><li>Lead, mentor, and scale distributed engineering VPs, architects, and DevOps leaders across time zones using clear engineering KPIs (DORA metrics, uptime SLAs, and delivery predictability).</li><li>Direct build-vs-buy evaluations, enterprise vendor contracts, cloud FinOps optimization, and technical risk audits across multi-region deployments.</li><li>Partner with C-suite stakeholders and enterprise client boards to translate technical capability into defensible market differentiation and compliant product launches.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND, OND, diploma or recognized professional qualification in a field related to the position is preferred, with equivalent practical experience considered where appropriate.</li><li>10+ years in progressive software engineering and technical leadership, including senior executive accountability (CTO, VP Engineering, or Chief Architect).</li><li>Deep fluency across cloud-native architectures (AWS/GCP/Azure), distributed systems, SOC 2 / ISO 27001 security posture, and modern CI/CD governance.</li><li>Executive communication mastery capable of aligning engineering roadmaps with board-level P&amp;L, compliance, and customer retention goals.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Multi-Year Tech Roadmap \xB7 DORA &amp; SLA Governance \xB7 Cloud FinOps &amp; Security \xB7 Executive Board Advisory</p><h3>What Success Looks Like</h3><p>Success in your first 12 months means establishing resilient 99.95%+ platform reliability, accelerating cross-team engineering throughput, and institutionalizing secure architectural standards across every global engagement.</p>",
      datePosted: "2026-11-14T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 125e3,
          maxValue: 285e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Enterprise Architecture, Engineering Org Scaling & Cloud Security Governance",
      metaDescription: "Remote Chief Technology Officer (CTO) ($125k\u2013$285k/yr) leading global engineering orgs, cloud architecture, DevSecOps and R&D strategy. Apply directly.",
      seoTitleSuffix: "Enterprise Architecture & Cloud"
    },
    {
      slug: "Chief-Marketing-Officer-CMO",
      title: "Chief Marketing Officer (CMO)",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Chief-Marketing-Officer-CMO",
      description: "<p>As Chief Marketing Officer (CMO), you architect Zenith Global Innovation\u2019s global brand equity, full-funnel demand generation engine, and commercial market positioning across North America, EMEA, and APAC. You own pipeline velocity, CAC/LTV efficiency, and executive communications that differentiate enterprise talent and digital solutions worldwide.</p><p>Working closely with revenue leadership and creative directors across remote hubs, you unite product marketing, paid acquisition, organic search, and partner co-marketing into a disciplined, attribution-driven growth organization.</p><h3>Key Responsibilities</h3><ul><li>Build and oversee annual global marketing budgets, regional campaign mixes, and multi-touch attribution models tied directly to qualified pipeline and closed revenue.</li><li>Refine enterprise brand positioning, messaging matrices, category narratives, and executive thought leadership across digital and partner channels.</li><li>Lead distributed directors across performance marketing, brand/creative, SEO/content, and lifecycle automation to hit quarterly MQL/SQL conversion targets.</li><li>Collaborate closely with Sales and Business Development leadership on ABM plays, enterprise pitch collateral, and international market entry campaigns.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND, OND, diploma or recognized professional qualification in a field related to the position is preferred, with equivalent practical experience considered where appropriate.</li><li>10+ years of senior B2B or international enterprise marketing experience, with proven ownership of multi-million-dollar demand generation budgets.</li><li>Track record scaling organic acquisition, account-based marketing (ABM), CRM/MAP attribution (HubSpot/Marketo/Salesforce), and global brand launches.</li><li>Strong analytical command of unit economics (CAC payback, pipeline velocity, channel ROI) combined with high-craft editorial and brand judgment.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Full-Funnel Pipeline Growth \xB7 ABM &amp; Enterprise Positioning \xB7 Multi-Touch Attribution \xB7 Global Brand Governance</p><h3>What Success Looks Like</h3><p>Success means establishing repeatable, capital-efficient pipeline growth, lifting brand search demand across target regions, and aligning marketing and sales around shared revenue accountability.</p>",
      datePosted: "2026-11-04T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 125e3,
          maxValue: 285e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Global Demand Generation, Brand Architecture & Multi-Region Revenue Marketing",
      metaDescription: "Remote Chief Marketing Officer (CMO) ($125k\u2013$285k/yr) driving global demand generation, B2B brand positioning, pipeline attribution and growth.",
      seoTitleSuffix: "Global Brand & Demand Gen"
    },
    {
      slug: "Chief-Operations-Officer-COO",
      title: "Chief Operations Officer (COO)",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Chief-Operations-Officer-COO",
      description: "<p>As Chief Operations Officer (COO), you serve as the operational backbone translating Zenith Global Innovation\u2019s corporate strategy into repeatable global execution. You govern multi-timezone service delivery, resource utilization, cross-department workflows, and operational margin across client engagements.</p><p>You will align Operations, HR, Finance, and Client Delivery leadership around transparent SLAs, scalable SOPs, and risk controls\u2014ensuring high-volume remote teams operate smoothly without bureaucratic friction.</p><h3>Key Responsibilities</h3><ul><li>Establish company-wide OKRs, quarterly operating cadences, Capacity/Utilization dashboards, and margin accountability across global delivery units.</li><li>Standardize end-to-end onboarding, quality assurance, SLA compliance, and escalation protocols across New York, London, Singapore, and Toronto operations.</li><li>Partner with Finance and HR leadership on workforce planning, vendor procurement, cross-border compliance, and unit-cost optimization.</li><li>Identify operational bottlenecks early and lead cross-functional process automation initiatives that elevate client retention and internal velocity.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND, OND, diploma or recognized professional qualification in a field related to the position is preferred, with equivalent practical experience considered where appropriate.</li><li>10+ years leading complex multi-region operations, global staffing, B2B professional services, or high-growth distributed enterprises.</li><li>Proven mastery of P&amp;L management, operational analytics, SLA governance, and change execution across remote matrixed teams.</li><li>Decisive executive leadership grounded in clarity, measurable accountability, and collaborative stakeholder trust.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Global OKR Cadence \xB7 Margin &amp; Utilization KPIs \xB7 Cross-Region SLA SOPs \xB7 Operational Automation</p><h3>What Success Looks Like</h3><p>Success looks like measurable SLA attainment above 98%, healthier operating margins through streamlined workflows, and seamless operational coordination across all global hubs.</p>",
      datePosted: "2026-10-25T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 125e3,
          maxValue: 285e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Global Service Delivery, Distributed Workforce Operations & P&L Execution",
      metaDescription: "Remote Chief Operations Officer (COO) ($125k\u2013$285k/yr) overseeing international service delivery, cross-functional SOPs, margin efficiency and scale.",
      seoTitleSuffix: "Global Ops & P&L Execution"
    },
    {
      slug: "Director-of-Digital-Transformation",
      title: "Director of Digital Transformation",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Director-of-Digital-Transformation",
      description: "<p>The Director of Digital Transformation leads end-to-end modernization programs that replace legacy manual workflows with integrated cloud, data, and automation platforms. You partner with client executives and internal technical architects to design practical roadmaps that deliver measurable ROI without disrupting live operations.</p><p>Operating across remote cross-functional pods, you bridge business strategy and systems engineering\u2014guiding legacy migration, ERP/CRM consolidation, AI-assisted workflow design, and enterprise user adoption.</p><h3>Key Responsibilities</h3><ul><li>Conduct digital maturity diagnostics across client operating units, pinpointing high-ROI automation, cloud migration, and data integration priorities.</li><li>Author phased transformation charters covering architecture scope, budget phasing, risk mitigation, cybersecurity gates, and executive KPIs.</li><li>Direct cross-disciplinary teams of business analysts, cloud engineers, and change consultants from pilot proof-of-value through enterprise rollout.</li><li>Track adoption metrics, cycle-time reductions, and cost-savings realization, presenting clear executive steering briefings to client leadership.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND, OND, diploma or recognized professional qualification in a field related to the position is preferred, with equivalent practical experience considered where appropriate.</li><li>8+ years leading enterprise digital transformation, systems modernization, or management-and-technology consulting engagements.</li><li>Broad fluency across cloud ecosystems, ERP/CRM platforms, API integration patterns, workflow automation, and Agile/hybrid program governance.</li><li>Strong executive facilitation skills able to win stakeholder buy-in and sustain momentum through complex organizational transitions.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Maturity Diagnostics \xB7 Modernization Roadmaps \xB7 Process Automation ROI \xB7 Executive Steering Governance</p><h3>What Success Looks Like</h3><p>Success means shipping transformation milestones on schedule and budget while achieving documented adoption rates and quantifiable operational efficiency gains.</p>",
      datePosted: "2026-10-15T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 125e3,
          maxValue: 285e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Enterprise Modernization, Workflow Automation & Cloud Operating Models",
      metaDescription: "Remote Director of Digital Transformation ($125k\u2013$285k/yr) leading cloud modernization, workflow automation, ERP/CRM integration and change execution.",
      seoTitleSuffix: "Enterprise Modernization"
    },
    {
      slug: "Vice-President-of-Business-Development",
      title: "Vice President of Business Development",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Vice-President-of-Business-Development",
      description: "<p>As Vice President of Business Development, you spearhead Zenith Global Innovation\u2019s commercial expansion into new enterprise accounts, strategic channel alliances, and multi-year staffing and consulting partnerships worldwide. You build executive C-suite relationships and structure high-value commercial agreements.</p><p>You will own strategic outbound territory planning, enterprise RFP leadership, partner ecosystem co-selling, and commercial deal negotiation across North America, Europe, and APAC.</p><h3>Key Responsibilities</h3><ul><li>Develop and execute international enterprise acquisition strategies targeting high-growth technology, financial services, and global corporate accounts.</li><li>Originate, structure, and negotiate multi-year MSAs, strategic staffing retainers, and co-delivery channel alliances with C-level buyers.</li><li>Forecast quarterly bookings and weighted pipeline rigorously in CRM, partnering with delivery heads to scope feasible, high-margin solutions.</li><li>Represent Zenith in executive roundtables, partner briefings, and high-stakes enterprise pitch presentations across global markets.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND, OND, diploma or recognized professional qualification in a field related to the position is preferred, with equivalent practical experience considered where appropriate.</li><li>8\u201310+ years exceeding enterprise B2B revenue, strategic partnerships, or staffing/consulting business development quotas ($2M+ annual deal portfolios).</li><li>Deep network and consultative selling experience with VP/C-suite decision-makers in technology, finance, or professional services.</li><li>Sharp commercial acumen covering multi-year pricing models, MSA negotiation, and long-cycle enterprise deal orchestration.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Enterprise MSA Origination \xB7 Channel Partner Alliances \xB7 Pipeline &amp; Bookings Forecast \xB7 Executive Pitch Leadership</p><h3>What Success Looks Like</h3><p>Success means consistently hitting net-new ARR/retainer targets, expanding flagship enterprise partnerships, and establishing repeatable regional commercial channels.</p>",
      datePosted: "2026-10-05T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 125e3,
          maxValue: 285e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Enterprise Partnerships, International Market Expansion & Strategic Deal Making",
      metaDescription: "Remote VP of Business Development ($125k\u2013$285k/yr) building Fortune-level partnerships, enterprise pipeline and international B2B revenue expansion.",
      seoTitleSuffix: "Enterprise Growth & Partnerships"
    },
    {
      slug: "Senior-Project-Manager",
      title: "Senior Project Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Project-Manager",
      description: "<p>As Senior Project Manager, you orchestrate complex, multi-workstream remote initiatives from charter through production handoff across distributed engineering, product, operations, and client teams. You enforce schedule discipline, budget transparency, and proactive dependency management.</p><p>Ideal for a seasoned delivery leader equally fluent in Agile sprints, hybrid PMO governance, and executive risk communication, this role keeps global stakeholders aligned and projects shipping predictably.</p><h3>Key Responsibilities</h3><ul><li>Build integrated project plans in Jira, Asana, or MS Project capturing critical paths, resource allocations, milestones, and acceptance gates.</li><li>Run crisp weekly steering committees, sprint ceremonies, and executive status readouts highlighting RAG status, burn rates, and blocker resolutions.</li><li>Maintain live RAID logs (Risks, Assumptions, Issues, Dependencies), driving root-cause mitigation before timeline slippage occurs.</li><li>Coordinate scope change controls, vendor handoffs, and UAT sign-offs across time-zone-distributed client and internal delivery pods.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND, OND, diploma or recognized professional qualification in a field related to the position is preferred, with equivalent practical experience considered where appropriate.</li><li>6+ years leading complex enterprise software, cloud, or business transformation projects across distributed international teams.</li><li>Hands-on command of Agile/Scrum and structured PMO frameworks (PMP, PRINCE2, CSM, or equivalent practical mastery).</li><li>Exceptional stakeholder diplomacy, clear executive writing, and relentless follow-through across fast-moving multi-vendor initiatives.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Integrated Critical-Path Plans \xB7 RAID &amp; Mitigation Controls \xB7 Budget &amp; Burn Reporting \xB7 Steering Committee Readouts</p><h3>What Success Looks Like</h3><p>Success means achieving &gt;95% on-time, on-budget milestone delivery with zero surprise escalations and high client confidence in execution rigor.</p>",
      datePosted: "2026-10-10T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 125e3,
          maxValue: 285e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Enterprise Delivery Governance, Cross-Functional Sprints & Risk Control",
      metaDescription: "Remote Senior Project Manager ($125k\u2013$285k/yr) orchestrating complex enterprise programs, Agile/hybrid schedules, budgets, dependencies and delivery SLAs.",
      seoTitleSuffix: "Enterprise Delivery & PMO"
    },
    {
      slug: "Product-Strategy-Lead",
      title: "Product Strategy Lead",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Product-Strategy-Lead",
      description: "<p>As Product Strategy Lead, you define where Zenith and client product portfolios play and win. Combining primary customer discovery, competitive market intelligence, and unit-economics modeling, you guide executive investment toward high-margin digital products and service offerings.</p><p>You partner daily with CTO/Engineering, Design, Marketing, and Revenue leaders to prioritize high-leverage bets, craft packaging and pricing structures, and track post-launch adoption KPIs.</p><h3>Key Responsibilities</h3><ul><li>Synthesize customer interviews, win/loss data, and TAM/SAM sizing into concrete product strategy memos and quarterly portfolio priorities.</li><li>Own outcome-driven multi-quarter roadmaps balancing core platform reliability, enterprise expansion features, and new AI/automation capabilities.</li><li>Design tiered packaging, monetization hypotheses, and ROI business cases with Finance and Sales Operations leadership.</li><li>Establish North Star metrics, cohort activation funnels, and post-launch review gates ensuring every release moves business KPIs.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND, OND, diploma or recognized professional qualification in a field related to the position is preferred, with equivalent practical experience considered where appropriate.</li><li>7+ years across strategic product management, B2B SaaS product strategy, or technology management consulting.</li><li>Demonstrated rigor translating qualitative user insight and quantitative product analytics (Amplitude/Mixpanel/SQL) into commercial decisions.</li><li>Outstanding executive storytelling capable of aligning engineering, design, and commercial teams around sharp trade-offs.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Portfolio Strategy Memos \xB7 Outcome-Based Roadmaps \xB7 Packaging &amp; Pricing Models \xB7 North Star Adoption KPIs</p><h3>What Success Looks Like</h3><p>Success means sharpening portfolio focus, launching well-validated capabilities that lift customer adoption and NRR, and eliminating low-impact roadmap thrash.</p>",
      datePosted: "2026-11-14T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 125e3,
          maxValue: 285e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Portfolio Roadmaps, Market Validation, Pricing & Commercial Product Bets",
      metaDescription: "Remote Product Strategy Lead ($125k\u2013$285k/yr) owning market validation, competitive positioning, pricing models and multi-product portfolio roadmaps.",
      seoTitleSuffix: "Product Roadmap & Market Strategy"
    },
    {
      slug: "Change-Management-Consultant",
      title: "Change Management Consultant",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Change-Management-Consultant",
      description: "<p>As Change Management Consultant, you ensure strategic technology, restructuring, and operating-model shifts are genuinely adopted by the people executing them. You assess cultural impact, coach leaders, design role-based enablement programs, and measure readiness across international teams.</p><p>Working alongside Transformation Directors and HR Business Partners, you turn technical go-lives into sustained behavioral adoption using structured frameworks such as Prosci ADKAR.</p><h3>Key Responsibilities</h3><ul><li>Conduct stakeholder impact assessments, change readiness surveys, and organizational risk heatmaps ahead of major system or process rollouts.</li><li>Design and execute multi-channel change communication plans, sponsor toolkits, and champion networks across distributed global teams.</li><li>Build role-based training curricula, office-hour coaching sessions, and self-service enablement guides tailored to frontline workflows.</li><li>Track adoption telemetry, helpdesk ticket volume trends, and post-go-live sentiment to sustain behavioral change past launch.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND, OND, diploma or recognized professional qualification in a field related to the position is preferred, with equivalent practical experience considered where appropriate.</li><li>6+ years leading organizational change management (OCM) on enterprise cloud, ERP/CRM, or distributed workforce transformations.</li><li>Deep familiarity with Prosci ADKAR, Kotter, or similar structured change methodologies and adult learning enablement design.</li><li>High emotional intelligence, cross-cultural fluency, and executive coaching credibility with VP/Director sponsors.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Stakeholder Impact Heatmaps \xB7 ADKAR Adoption Roadmaps \xB7 Executive Sponsor Toolkits \xB7 Enablement &amp; Sentiment KPIs</p><h3>What Success Looks Like</h3><p>Success means hitting target user adoption and proficiency benchmarks within 60 days of go-live while keeping productivity dip and resistance minimal.</p>",
      datePosted: "2026-11-04T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 125e3,
          maxValue: 285e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Organizational Readiness, Stakeholder Adoption & Transformation Communications",
      metaDescription: "Remote Change Management Consultant ($125k\u2013$285k/yr) guiding organizational readiness, ADKAR adoption programs and executive change communications.",
      seoTitleSuffix: "ADKAR & Org Readiness"
    },
    {
      slug: "Senior-Full-Stack-Developer",
      title: "Senior Full Stack Developer",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Full-Stack-Developer",
      description: "<p>As Senior Full Stack Developer, you design, build, test, and ship end-to-end production web applications across modern React/TypeScript frontends and resilient Node.js, Python, or Go backend services. You own features from architectural RFC through automated CI/CD rollout and observability.</p><p>Operating inside a high-ownership remote engineering pod, you write clean, maintainable code, mentor mid-level engineers through thoughtful PR reviews, and optimize API latency, database queries, and frontend Core Web Vitals.</p><h3>Key Responsibilities</h3><ul><li>Architect and deliver accessible, responsive React / Next.js / TypeScript interfaces paired with strongly typed state management and clean UI component libraries.</li><li>Build fault-tolerant REST and GraphQL APIs, authentication/RBAC layers, webhook processors, and async background queues backed by PostgreSQL and Redis.</li><li>Write comprehensive unit, integration, and end-to-end tests (Vitest/Jest/Playwright) alongside structured OpenTelemetry logging and error monitoring.</li><li>Partner asynchronously with Product, Design, and DevOps peers on technical specs, query indexing optimization, and zero-downtime production releases.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Computer Science, Software Engineering, Information Technology, Cybersecurity, Data Science, Mathematics, Engineering or a related technical discipline is preferred; HND/OND, recognized technical diplomas and substantial demonstrable experience may be considered for suitable roles.</li><li>5+ years of production full-stack engineering using modern TypeScript, React, Node.js (or Python/Go), and relational/NoSQL databases.</li><li>Solid grasp of web security fundamentals (OWASP Top 10, OAuth/JWT, CSRF/XSS prevention), REST API design, and SQL query tuning.</li><li>Strong remote engineering habits\u2014clear RFC writing, thorough code reviews, and autonomous problem ownership across time zones.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> React &amp; TypeScript Frontends \xB7 Scalable Backend APIs \xB7 PostgreSQL &amp; Redis Tuning \xB7 Automated Test &amp; CI Coverage</p><h3>What Success Looks Like</h3><p>Success means shipping reliable, low-defect features consistently, maintaining sub-200ms p95 API latency, and raising codebase quality for the entire engineering pod.</p>",
      datePosted: "2026-10-25T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 115e3,
          maxValue: 225e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "TypeScript, React, Node.js/Python APIs, PostgreSQL & Cloud Production Engineering",
      metaDescription: "Remote Senior Full Stack Developer ($115k\u2013$225k/yr) building scalable TypeScript/React web apps, distributed REST/GraphQL APIs and cloud databases.",
      seoTitleSuffix: "TypeScript, React & Node.js"
    },
    {
      slug: "Lead-Software-Architect",
      title: "Lead Software Architect",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Lead-Software-Architect",
      description: "<p>As Lead Software Architect, you establish the technical blueprints, service boundaries, data contracts, and non-functional standards that allow distributed product teams to scale safely. You untangle complex architectural bottlenecks, evaluate trade-offs cleanly, and guide multi-team system integration.</p><p>Rather than working in an ivory tower, you partner directly with staff/senior engineers through Architecture Decision Records (ADRs), reference implementations, security threat models, and high-leverage debugging.</p><h3>Key Responsibilities</h3><ul><li>Author clear Architecture Decision Records (ADRs) and C4 system diagrams defining domain boundaries, event-driven messaging, and API contracts.</li><li>Guide horizontal scalability, multi-region resilience, caching strategies, and database sharding/partitioning patterns for high-throughput workloads.</li><li>Lead architectural design reviews and security threat modeling across distributed engineering pods before major initiatives enter build.</li><li>Eliminate systemic tech debt by introducing shared SDKs, schema registries, observability standards, and clean strangler-fig migration paths.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Computer Science, Software Engineering, Information Technology, Cybersecurity, Data Science, Mathematics, Engineering or a related technical discipline is preferred; HND/OND, recognized technical diplomas and substantial demonstrable experience may be considered for suitable roles.</li><li>8+ years building and architecting high-scale distributed backend and cloud web platforms across multiple technology stacks.</li><li>Deep expertise in event-driven architectures (Kafka/SQS/PubSub), distributed consensus/idempotency, PostgreSQL internals, and API security.</li><li>Proven ability to influence engineers without friction through clear documentation, pragmatic trade-off analysis, and prototyping.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> ADR &amp; C4 Blueprints \xB7 Event &amp; API Governance \xB7 Threat Modeling Reviews \xB7 High-Scale Migration Plans</p><h3>What Success Looks Like</h3><p>Success means enabling autonomous teams to ship faster without breaking cross-service contracts, cutting systemic incidents, and future-proofing core platform scalability.</p>",
      datePosted: "2026-10-15T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 115e3,
          maxValue: 225e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Distributed Systems Design, Domain Boundaries, Microservices & Technical Standards",
      metaDescription: "Remote Lead Software Architect ($115k\u2013$225k/yr) defining distributed system blueprints, API governance, scalability standards and RFC reviews.",
      seoTitleSuffix: "Distributed Systems & APIs"
    },
    {
      slug: "Senior-DevOps-Engineer",
      title: "Senior DevOps Engineer",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-DevOps-Engineer",
      description: "<p>As Senior DevOps Engineer, you build and harden the automated cloud delivery pipelines, Infrastructure-as-Code modules, and observability stack powering global engineering teams. Your mission is making production deployments fast, auditable, self-healing, and secure by default.</p><p>You collaborate across backend and security engineers to automate Kubernetes orchestration, secrets management, disaster recovery drills, and SLO alerting across multi-cloud environments.</p><h3>Key Responsibilities</h3><ul><li>Author modular Terraform / OpenTofu Infrastructure-as-Code provisioning VPC networking, Kubernetes (EKS/GKE), managed databases, and IAM least-privilege policies.</li><li>Optimize CI/CD workflows (GitHub Actions, GitLab CI, ArgoCD) supporting canary/blue-green rollouts, automated rollbacks, and container vulnerability scanning.</li><li>Operate unified telemetry pipelines (Prometheus, Grafana, Datadog, OpenTelemetry) enforcing actionable SLOs, error budgets, and low-noise on-call runbooks.</li><li>Conduct chaos/failover testing, cloud FinOps right-sizing, and automated backup-restore verification supporting SOC 2 compliance audits.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Computer Science, Software Engineering, Information Technology, Cybersecurity, Data Science, Mathematics, Engineering or a related technical discipline is preferred; HND/OND, recognized technical diplomas and substantial demonstrable experience may be considered for suitable roles.</li><li>5+ years in production DevOps, Platform Engineering, or SRE roles running containerized workloads on AWS, GCP, or Azure.</li><li>Strong hands-on mastery of Terraform, Docker/Kubernetes, Linux internals, Bash/Python/Go automation, and modern CI/CD security.</li><li>Calm, methodical incident-response discipline and clear post-mortem writing in remote on-call environments.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Modular Terraform IaC \xB7 Canary CI/CD Pipelines \xB7 SLO &amp; Telemetry Dashboards \xB7 Cloud Security &amp; FinOps</p><h3>What Success Looks Like</h3><p>Success means cutting deploy lead times below 15 minutes, sustaining 99.95%+ availability, and eliminating manual infrastructure drift across all environments.</p>",
      datePosted: "2026-10-20T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 115e3,
          maxValue: 225e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Terraform IaC, Kubernetes, CI/CD Pipelines, Observability & SRE Reliability",
      metaDescription: "Remote Senior DevOps Engineer ($115k\u2013$225k/yr) automating Terraform IaC, Kubernetes clusters, zero-downtime CI/CD and 24/7 observability.",
      seoTitleSuffix: "Terraform, Kubernetes & SRE"
    },
    {
      slug: "Principal-Cloud-Engineer",
      title: "Principal Cloud Engineer",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Principal-Cloud-Engineer",
      description: "<p>As Principal Cloud Engineer, you architect enterprise-grade multi-account cloud foundations across AWS, Google Cloud, and Azure capable of supporting regulated, latency-sensitive global workloads. You solve the hardest infrastructure challenges around networking, zero-trust identity, data residency, and multi-region failover.</p><p>Working closely with the CTO and enterprise clients, you set organization-wide cloud guardrails, lead complex datacenter-to-cloud migrations, and trim wasteful cloud spend without compromising resilience.</p><h3>Key Responsibilities</h3><ul><li>Architect enterprise Cloud Landing Zones covering multi-account governance, Transit Gateway / VPC peering, DNS/CDN routing, and regional data residency.</li><li>Design active-active and warm-standby multi-region disaster recovery topologies with verified RTO/RPO benchmarks.</li><li>Lead FinOps governance\u2014auditing compute, storage, egress, and reservation commitments to achieve 20\u201335% cloud spend efficiency.</li><li>Partner with Security and Compliance leads to enforce automated CSPM policy-as-code (OPA/SCPs), KMS encryption, and workload identity federation.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Computer Science, Software Engineering, Information Technology, Cybersecurity, Data Science, Mathematics, Engineering or a related technical discipline is preferred; HND/OND, recognized technical diplomas and substantial demonstrable experience may be considered for suitable roles.</li><li>8+ years architecting and operating large-scale production cloud platforms (AWS Solutions Architect Pro / GCP Cloud Architect caliber).</li><li>Expert command of cloud networking (BGP, VPN, PrivateLink, Zero-Trust service mesh), IAM federation, and large-scale migration tooling.</li><li>Track record delivering clear cloud reference architectures and mentoring senior DevOps and platform engineers.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Enterprise Landing Zones \xB7 Multi-Region DR Topologies \xB7 Policy-as-Code Guardrails \xB7 FinOps Spend Efficiency</p><h3>What Success Looks Like</h3><p>Success means delivering compliant, self-service multi-cloud foundations that let product teams deploy safely while achieving measurable reductions in unit infrastructure cost.</p>",
      datePosted: "2026-10-10T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 115e3,
          maxValue: 225e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Multi-Cloud Architecture, AWS/GCP Landing Zones, Networking & Cost Resilience",
      metaDescription: "Remote Principal Cloud Engineer ($115k\u2013$225k/yr) designing enterprise AWS/GCP landing zones, multi-region networking and cloud cost optimization.",
      seoTitleSuffix: "Multi-Cloud & Landing Zones"
    },
    {
      slug: "Senior-Cybersecurity-Analyst",
      title: "Senior Cybersecurity Analyst",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Cybersecurity-Analyst",
      description: "<p>As Senior Cybersecurity Analyst, you safeguard Zenith and client cloud infrastructure, endpoints, and candidate/customer data from evolving threats. You operate continuous detection-and-response workflows, triage vulnerabilities by exploitability risk, and drive rapid containment.</p><p>You will bridge technical security operations with compliance governance\u2014tuning SIEM/EDR detections, partnering with developers on remediation SLAs, and leading tabletop incident exercises.</p><h3>Key Responsibilities</h3><ul><li>Monitor, tune, and investigate alerts across SIEM, CloudTrail/GCP Audit Logs, EDR, and IAM telemetry to detect anomalous lateral movement or credential abuse.</li><li>Lead end-to-end incident response triage, forensic timeline reconstruction, root-cause eradication, and executive post-incident reporting.</li><li>Run continuous vulnerability scanning, SAST/DAST/dependency triage, and penetration-test remediation tracking across cloud and web assets.</li><li>Maintain security control evidence, phishing-defense simulations, and technical hardening benchmarks for SOC 2, ISO 27001, and GDPR audits.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Computer Science, Software Engineering, Information Technology, Cybersecurity, Data Science, Mathematics, Engineering or a related technical discipline is preferred; HND/OND, recognized technical diplomas and substantial demonstrable experience may be considered for suitable roles.</li><li>5+ years in Blue Team SOC operations, incident response, cloud security monitoring, or application/vulnerability security.</li><li>Practical proficiency with SIEM rules, cloud IAM/network security, MITRE ATT&amp;CK threat mapping, and security automation scripting.</li><li>Industry credentials such as CISSP, CISM, GCIH, CySA+, or equivalent verifiable security engineering depth.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> SIEM Detection Rules \xB7 Incident Containment &amp; Forensics \xB7 Vulnerability SLA Triage \xB7 SOC 2 / ISO Evidence</p><h3>What Success Looks Like</h3><p>Success means cutting Mean Time to Detect (MTTD) and Mean Time to Respond (MTTR) substantially while maintaining zero unmitigated critical exposures.</p>",
      datePosted: "2026-11-14T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 115e3,
          maxValue: 225e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "SIEM Threat Hunting, Incident Response, Vulnerability Triage & Cloud Security",
      metaDescription: "Remote Senior Cybersecurity Analyst ($115k\u2013$225k/yr) leading SIEM threat detection, incident response, vulnerability triage and SOC 2 controls.",
      seoTitleSuffix: "SIEM, Threat Hunting & SOC"
    },
    {
      slug: "Lead-Data-Scientist",
      title: "Lead Data Scientist",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Lead-Data-Scientist",
      description: "<p>As Lead Data Scientist, you convert fragmented operational, talent, and customer datasets into predictive models and rigorous causal experiments that guide executive decisions. From churn propensity and demand forecasting to matching/ranking algorithms, you connect statistical rigor directly to P&amp;L impact.</p><p>You mentor analysts and data scientists, standardize experimentation playbooks, and partner closely with ML Engineering and Business Intelligence teams to move validated notebooks into production.</p><h3>Key Responsibilities</h3><ul><li>Design, validate, and deploy statistical and machine learning models (churn prediction, LTV estimation, demand forecasting, talent-role ranking) in Python and SQL.</li><li>Architect trustworthy A/B and quasi-experimental frameworks (power calculations, CUPED, sequential testing) preventing false-positive product launches.</li><li>Translate ambiguous business questions into clean feature stores, reproducible model evaluations, and interactive executive decision readouts.</li><li>Establish peer-review standards for statistical methodology, model drift monitoring, and ethical bias auditing across predictive workflows.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Computer Science, Software Engineering, Information Technology, Cybersecurity, Data Science, Mathematics, Engineering or a related technical discipline is preferred; HND/OND, recognized technical diplomas and substantial demonstrable experience may be considered for suitable roles.</li><li>6+ years applied data science in SaaS, marketplace, fintech, or global operations environments.</li><li>Expert fluency in Python (pandas, scikit-learn, XGBoost/LightGBM, PyTorch), advanced SQL, Bayesian/frequentist inference, and causal modeling.</li><li>Proven ability to explain nuanced confidence intervals and model trade-offs clearly to non-technical VPs and C-suite leaders.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Forecasting &amp; Propensity Models \xB7 Causal A/B Frameworks \xB7 Feature Engineering Specs \xB7 Drift &amp; Bias Governance</p><h3>What Success Looks Like</h3><p>Success means putting high-accuracy models into production decision loops that measurably improve conversion, retention, or operational forecasting precision.</p>",
      datePosted: "2026-11-04T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 115e3,
          maxValue: 225e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Predictive Modeling, Causal Experimentation, Forecasting & Executive Analytics",
      metaDescription: "Remote Lead Data Scientist ($115k\u2013$225k/yr) building predictive ML models, A/B experimentation frameworks and revenue forecasting pipelines.",
      seoTitleSuffix: "Predictive Modeling & Experimentation"
    },
    {
      slug: "Senior-Machine-Learning-Engineer",
      title: "Senior Machine Learning Engineer",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Machine-Learning-Engineer",
      description: "<p>As Senior Machine Learning Engineer, you bridge experimental data science and resilient production software\u2014architecting scalable training pipelines, low-latency model serving endpoints, and evaluated LLM/RAG workflows. You ensure models perform accurately under real-world traffic and cost budgets.</p><p>Working alongside Data Scientists and Platform Engineers, you automate feature ingestion, evaluation harnesses, quantized/GPU inference scaling, and continuous drift rollback.</p><h3>Key Responsibilities</h3><ul><li>Productionize classical ML, ranking, and generative AI/RAG architectures behind containerized microservices with strict p95 latency and token-cost budgets.</li><li>Build automated training, evaluation, and CI/CD pipelines (MLflow, Weights &amp; Biases, Vertex AI / SageMaker, Airflow/Prefect) with versioned datasets.</li><li>Design online/offline feature pipelines and hybrid vector/lexical retrieval indexes ensuring training-serving consistency.</li><li>Implement automated evaluation harnesses, hallucination/safety guardrails, shadow deployments, and real-time latency and accuracy alerting.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Computer Science, Software Engineering, Information Technology, Cybersecurity, Data Science, Mathematics, Engineering or a related technical discipline is preferred; HND/OND, recognized technical diplomas and substantial demonstrable experience may be considered for suitable roles.</li><li>5+ years engineering production ML systems, distributed Python services, and modern MLOps tooling at scale.</li><li>Strong command of PyTorch/JAX/scikit-learn, Docker/Kubernetes GPU/CPU serving, vector databases, and software engineering testing discipline.</li><li>Pragmatic engineering mindset focused on measurable model lift, reliability, and inference cost efficiency.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Low-Latency Model Serving \xB7 Automated Training CI/CD \xB7 Online Feature &amp; RAG Stores \xB7 Eval &amp; Drift Guardrails</p><h3>What Success Looks Like</h3><p>Success means shrinking idea-to-production ML cycles from months to weeks while hitting production accuracy, uptime, and inference unit-cost targets.</p>",
      datePosted: "2026-10-25T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 115e3,
          maxValue: 225e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Production MLOps, LLM/RAG Pipelines, Feature Stores & Low-Latency Inference",
      metaDescription: "Remote Senior Machine Learning Engineer ($115k\u2013$225k/yr) building production ML/LLM pipelines, vector search, model serving and MLOps telemetry.",
      seoTitleSuffix: "Production MLOps & AI Systems"
    },
    {
      slug: "Blockchain-Solutions-Architect",
      title: "Blockchain Solutions Architect",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Blockchain-Solutions-Architect",
      description: "<p>As Blockchain Solutions Architect, you design secure, audit-ready distributed ledger architectures, smart contract systems, and enterprise Web2-to-Web3 integration bridges. You advise technical leadership on chain selection, tokenomics/settlement mechanics, cryptographic key custody, and regulatory auditability.</p><p>With security and gas/throughput pragmatism front and center, you lead protocol specification, invariant testing, third-party audit remediation, and off-chain indexing pipelines.</p><h3>Key Responsibilities</h3><ul><li>Architect modular smart-contract systems (Solidity/Rust across EVM, Layer-2 rollups, or enterprise permissioned ledgers) with upgradeability and access controls.</li><li>Design secure off-chain indexers, RPC failover nodes, MPC/multi-sig treasury custody integrations, and deterministic Web2 API bridges.</li><li>Lead threat modeling, formal/fuzz testing (Foundry/Hardhat), and remediation cycles alongside external blockchain security auditors.</li><li>Produce crisp architectural specifications explaining finality assumptions, gas economics, and compliance/AML observability for enterprise stakeholders.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Computer Science, Software Engineering, Information Technology, Cybersecurity, Data Science, Mathematics, Engineering or a related technical discipline is preferred; HND/OND, recognized technical diplomas and substantial demonstrable experience may be considered for suitable roles.</li><li>5+ years architecting production smart contracts, cryptographic protocols, or enterprise distributed-ledger infrastructure.</li><li>Deep expertise in EVM internals, reentrancy/MEV/oracle security patterns, Foundry/Hardhat testing suites, and Node/Go/Rust off-chain services.</li><li>Zero-compromise security mindset with shipped audited contracts or enterprise settlement integrations in production.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Audited Contract Specs \xB7 MPC Custody &amp; RPC Bridges \xB7 Fuzz &amp; Invariant Test Suites \xB7 L2 Gas &amp; Finality Architecture</p><h3>What Success Looks Like</h3><p>Success means shipping battle-tested, clean-audit decentralized architectures with zero critical vulnerabilities and seamless enterprise backend integration.</p>",
      datePosted: "2026-10-30T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 115e3,
          maxValue: 225e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Smart Contract Architecture, EVM/Layer-2 Security, Custody & Web3 Integration",
      metaDescription: "Remote Blockchain Solutions Architect ($115k\u2013$225k/yr) designing secure smart contracts, Layer-2 enterprise integrations, audits and custody flows.",
      seoTitleSuffix: "Smart Contracts & Web3 Systems"
    },
    {
      slug: "Senior-Database-Administrator",
      title: "Senior Database Administrator",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Database-Administrator",
      description: "<p>As Senior Database Administrator (DBA), you own the performance, availability, integrity, and security of mission-critical relational and analytical databases supporting global applications. You eliminate lock contention, optimize multi-million-row queries, and guarantee zero-data-loss failover readiness.</p><p>Collaborating daily with application engineers and SREs, you steer zero-downtime schema migrations, connection pooling, replication topologies, and automated Point-in-Time Recovery (PITR) testing.</p><h3>Key Responsibilities</h3><ul><li>Manage HA database clusters (PostgreSQL, MySQL, RDS/Cloud SQL, Redis) including read replicas, PgBouncer pooling, and automated failover orchestration.</li><li>Diagnose and resolve slow queries, deadlocks, index bloat, and vacuum/wal bottlenecks using EXPLAIN ANALYZE and pg_stat_statements telemetry.</li><li>Review and safely orchestrate zero-downtime DDL schema migrations, table partitioning, and archival policies across high-concurrency workloads.</li><li>Own backup verification, PITR recovery drills, row-level encryption, PII masking, and least-privilege role auditing for compliance.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Computer Science, Software Engineering, Information Technology, Cybersecurity, Data Science, Mathematics, Engineering or a related technical discipline is preferred; HND/OND, recognized technical diplomas and substantial demonstrable experience may be considered for suitable roles.</li><li>5+ years hands-on production DBA experience managing high-transaction PostgreSQL and/or MySQL clusters in cloud environments.</li><li>Deep command of B-tree/GIN/BRIN indexing strategies, MVCC concurrency internals, WAL replication, and automated backup scripting.</li><li>Proactive collaboration style mentoring developers on efficient ORM and raw SQL query patterns.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> HA Replication &amp; Failover \xB7 Query &amp; Index Optimization \xB7 Zero-Downtime Migrations \xB7 Verified PITR Backups</p><h3>What Success Looks Like</h3><p>Success means maintaining 99.99% database availability, slashing p99 query latency, and passing scheduled disaster-recovery drills without data loss.</p>",
      datePosted: "2026-10-20T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 115e3,
          maxValue: 225e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "PostgreSQL/MySQL High Availability, Query Tuning, Replication & Zero-Loss Backup",
      metaDescription: "Remote Senior Database Administrator ($115k\u2013$225k/yr) managing PostgreSQL/MySQL high availability, index optimization, replication and disaster recovery.",
      seoTitleSuffix: "PostgreSQL HA & Query Tuning"
    },
    {
      slug: "Principal-UX-UI-Designer",
      title: "Principal UX/UI Designer",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Principal-UX-UI-Designer",
      description: "<p>As Principal UX/UI Designer, you define the visual clarity, interaction architecture, and multi-product design system powering Zenith and enterprise client web applications. You turn complex workflows\u2014like candidate portals, executive dashboards, and multi-step onboarding\u2014into effortless, high-trust experiences.</p><p>Partnering closely with Product Strategy and Frontend Engineering, you lead user research, build tokenized Figma libraries, enforce WCAG AA accessibility, and raise design craft across teams.</p><h3>Key Responsibilities</h3><ul><li>Conduct moderated usability testing, workflow shadowing, and funnel diagnostics to pinpoint friction across conversion and enterprise tools.</li><li>Architect and maintain a scalable tokenized Figma design system paired cleanly with React component specifications and interaction states.</li><li>Deliver end-to-end UX flows, wireframes, responsive high-fidelity UI, and interactive prototypes covering edge cases and empty/error states.</li><li>Partner directly with frontend engineers in design QA reviews ensuring pixel precision, motion restraint, and WCAG 2.1 AA accessibility compliance.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Computer Science, Software Engineering, Information Technology, Cybersecurity, Data Science, Mathematics, Engineering or a related technical discipline is preferred; HND/OND, recognized technical diplomas and substantial demonstrable experience may be considered for suitable roles.</li><li>7+ years designing complex B2B SaaS, web platforms, or enterprise portals with a strong portfolio demonstrating measurable UX outcomes.</li><li>Mastery of Figma variables/auto-layout, tokenized design systems, responsive grid ergonomics, and accessibility standards.</li><li>Systems-thinking mindset able to articulate clear UX rationale to product leaders and engineers asynchronously.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Tokenized Figma Systems \xB7 Usability Test Synthesis \xB7 High-Craft Interactive Flows \xB7 WCAG AA Design QA</p><h3>What Success Looks Like</h3><p>Success means boosting task-completion rates, cutting UI development rework through clean design tokens, and setting a cohesive, trusted visual standard.</p>",
      datePosted: "2026-10-10T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 115e3,
          maxValue: 225e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Enterprise Design Systems, User Research, Accessibility & Product Prototyping",
      metaDescription: "Remote Principal UX/UI Designer ($115k\u2013$225k/yr) crafting enterprise design systems, Figma prototypes, usability research and WCAG-compliant UX.",
      seoTitleSuffix: "Design Systems & Product UX"
    },
    {
      slug: "Senior-Digital-Marketing-Manager",
      title: "Senior Digital Marketing Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Digital-Marketing-Manager",
      description: "<p>As Senior Digital Marketing Manager, you plan, launch, and optimize full-funnel digital acquisition programs across Google Search, LinkedIn, Meta, and programmatic B2B channels. You own campaign ROI, CPA efficiency, creative testing velocity, and landing-page conversion optimization.</p><p>Working closely with Content, SEO, and Sales Operations, you diagnose funnel drop-offs daily using GA4 and CRM revenue data to scale winning channels profitably.</p><h3>Key Responsibilities</h3><ul><li>Manage monthly paid media budgets across Google Ads, LinkedIn Campaign Manager, and Meta, optimizing bids, audiences, and CPA/ROAS targets.</li><li>Run structured A/B experiments on ad creative, value-proposition hooks, lead forms, and dedicated conversion landing pages.</li><li>Build weekly channel-performance and cohort-CAC dashboards linking ad spend through CRM pipeline stages in HubSpot/Salesforce and GA4.</li><li>Coordinate retargeting sequences and audience suppression rules with Marketing Automation to maximize qualified pipeline yield.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.</li><li>5+ years driving measurable B2B or high-consideration digital acquisition with direct accountability for six-figure+ ad spend.</li><li>Hands-on fluency in Google Ads, LinkedIn Ads, GA4 attribution, UTM governance, and landing-page CRO tooling.</li><li>Data-first operator who spots diminishing returns quickly and reallocates budget toward highest-LTV cohorts.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Paid Search &amp; Social Scale \xB7 Landing Page CRO Tests \xB7 Pipeline ROAS Dashboards \xB7 ABM Audience Targeting</p><h3>What Success Looks Like</h3><p>Success means growing qualified lead volume sustainably while lowering blended cost per SQL and maintaining crisp attribution hygiene.</p>",
      datePosted: "2026-11-14T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 185e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Paid Acquisition, Funnel Conversion, Multi-Channel ROAS & Performance Analytics",
      metaDescription: "Remote Senior Digital Marketing Manager ($95k\u2013$185k/yr) scaling paid search, LinkedIn/Meta campaigns, landing conversion and multi-channel ROAS.",
      seoTitleSuffix: "Paid Acquisition & ROAS"
    },
    {
      slug: "Brand-Strategy-Director",
      title: "Brand Strategy Director",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Brand-Strategy-Director",
      description: "<p>As Brand Strategy Director, you define how Zenith Global Innovation and partner brands are understood, remembered, and trusted across international markets. You build cohesive positioning architectures, tone-of-voice systems, and executive narrative frameworks that turn credibility into competitive moat.</p><p>You partner across Creative, PR/Communications, Product Marketing, and Executive Leadership to ensure every customer and candidate touchpoint speaks with unified authority.</p><h3>Key Responsibilities</h3><ul><li>Lead brand perception audits, competitive category mapping, and buyer-persona research to sharpen core brand positioning and value pillars.</li><li>Author comprehensive brand books, messaging hierarchies, and editorial voice guidelines used by internal teams and regional agencies.</li><li>Direct strategic brand campaigns, employer-brand narratives, and flagship trust/accreditation storytelling across global markets.</li><li>Establish brand health KPIs\u2014aided/unaided recall, branded search lift, and message consistency audits across web, social, and sales decks.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.</li><li>7+ years in brand strategy, agency strategic planning, or senior corporate brand leadership for international B2B or service enterprises.</li><li>Portfolio proving successful rebrands, category-defining messaging architectures, and measurable brand-equity growth.</li><li>Sharp conceptual clarity, persuasive executive writing, and collaborative creative leadership across distributed teams.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Positioning Architecture \xB7 Messaging &amp; Voice Guides \xB7 Brand Health Benchmarking \xB7 Employer Brand Strategy</p><h3>What Success Looks Like</h3><p>Success means increasing branded search and direct traffic, eliminating fragmented messaging across regions, and commanding immediate credibility with enterprise buyers.</p>",
      datePosted: "2026-11-04T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 185e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Corporate Positioning, Messaging Architecture, Verbal Identity & Market Equity",
      metaDescription: "Remote Brand Strategy Director ($95k\u2013$185k/yr) shaping corporate positioning, messaging frameworks, visual guidelines and global brand trust.",
      seoTitleSuffix: "Positioning & Brand Equity"
    },
    {
      slug: "Senior-Content-Strategist",
      title: "Senior Content Strategist",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Content-Strategist",
      description: "<p>As Senior Content Strategist, you design the editorial engine that attracts organic search traffic, educates senior buyers, and nurtures prospects into pipeline. You map buyer questions across every funnel stage into authoritative long-form guides, research reports, case studies, and executive thought leadership.</p><p>Working hand-in-hand with SEO, Brand, and Subject-Matter Experts, you uphold rigorous editorial standards while tracking assisted conversions and organic pipeline contribution.</p><h3>Key Responsibilities</h3><ul><li>Develop quarterly multi-format editorial calendars aligned to high-intent keyword clusters, product launches, and sales enablement gaps.</li><li>Write and edit flagship research briefs, executive whitepapers, customer case studies, and authoritative cornerstones with original industry insight.</li><li>Partner with SEO and Growth teams on content briefs, internal-linking architecture, and historical content refreshes that recapture rankings.</li><li>Measure organic traffic quality, engagement depth, newsletter signups, and content-assisted SQL attribution.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.</li><li>5+ years leading B2B content strategy or senior editorial programs in technology, consulting, HR/staffing, or finance.</li><li>Exceptional long-form writing, editing, and SME interviewing skills paired with practical SEO content-modeling fluency.</li><li>Track record publishing content libraries that rank competitively and measurably influence pipeline velocity.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Editorial &amp; Cluster Plans \xB7 Executive Whitepapers \xB7 Case Study Production \xB7 Content Attribution KPIs</p><h3>What Success Looks Like</h3><p>Success means compounding non-branded organic traffic, lifting reader-to-lead conversion rates, and equipping commercial teams with persuasive proof assets.</p>",
      datePosted: "2026-11-09T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 185e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "B2B Editorial Roadmaps, Topic Clusters, Thought Leadership & Funnel Content",
      metaDescription: "Remote Senior Content Strategist ($95k\u2013$185k/yr) building B2B editorial roadmaps, SEO topic clusters, whitepapers and conversion-focused content.",
      seoTitleSuffix: "Editorial & Funnel Content"
    },
    {
      slug: "Creative-Director",
      title: "Creative Director",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Creative-Director",
      description: "<p>As Creative Director, you set the visual and conceptual bar across campaigns, digital experiences, motion/video storytelling, and executive brand collateral. You transform strategic briefs into memorable creative platforms that cut through crowded feeds and elevate brand trust.</p><p>You direct a distributed roster of designers, copywriters, video editors, and freelance specialists\u2014balancing bold creative ideas with fast, disciplined production delivery.</p><h3>Key Responsibilities</h3><ul><li>Conceive and art-direct integrated multi-channel campaign concepts across digital display, social video, web landing experiences, and event collateral.</li><li>Lead weekly creative critiques, establish visual quality standards, and mentor senior designers, illustrators, and copywriters across time zones.</li><li>Partner with CMO and Growth leads to test creative variations systematically and iterate concepts using live engagement and CTR metrics.</li><li>Manage external creative vendors, motion studios, and photography/illustration production within quarterly budget and timeline commitments.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.</li><li>8+ years in agency or in-house creative leadership with a standout portfolio spanning digital campaigns, brand identity, and art direction.</li><li>Deep fluency across visual hierarchy, typography, motion storytelling, and modern creative collaboration workflows (Figma/Adobe CC).</li><li>Inspiring creative mentor who elevates both high-concept campaigns and everyday performance marketing assets.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Integrated Campaign Concepts \xB7 Creative Critique &amp; QA \xB7 Video &amp; Motion Direction \xB7 External Studio Management</p><h3>What Success Looks Like</h3><p>Success means elevating visual brand distinction globally while improving ad engagement, landing clarity, and creative production throughput.</p>",
      datePosted: "2026-10-30T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 185e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Visual Storytelling, Campaign Art Direction, Video/Motion & Brand Craft",
      metaDescription: "Remote Creative Director ($95k\u2013$185k/yr) leading global campaign art direction, visual storytelling, video production and multidisciplinary design teams.",
      seoTitleSuffix: "Art Direction & Campaign Craft"
    },
    {
      slug: "Senior-SEO-Specialist",
      title: "Senior SEO Specialist",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-SEO-Specialist",
      description: "<p>As Senior SEO Specialist, you own technical site health, search architecture, structured data fidelity, and organic ranking strategy across high-value commercial and career pages. You ensure search engines crawl, index, and understand every page cleanly\u2014from XML sitemaps and canonical graphs to Core Web Vitals.</p><p>Beyond technical audits, you lead search-intent keyword research, programmatic/landing optimization, and ethical authority-building campaigns that grow non-branded organic clicks.</p><h3>Key Responsibilities</h3><ul><li>Conduct deep technical audits in Google Search Console, Screaming Frog, and log analyzers\u2014resolving crawl budget waste, canonical conflicts, and indexing gaps.</li><li>Architect and validate Schema.org JSON-LD (JobPosting, Organization, FAQPage, Article) maximizing Rich Results eligibility and CTR.</li><li>Lead competitive keyword gap analysis, SERP intent clustering, and on-page optimization across high-value service and vacancy pages.</li><li>Drive digital PR and authority link-acquisition programs alongside developers to optimize INP, LCP, CLS, and SSR rendering performance.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.</li><li>5+ years dedicated technical and strategic SEO experience delivering verifiable non-branded organic growth on medium-to-large domains.</li><li>Advanced command of Google Search Console, Schema.org/JSON-LD debugging, HTTP headers, SSR/SPA crawl behavior, and Ahrefs/Semrush.</li><li>Analytical rigor tying search visibility directly to qualified organic conversions rather than vanity keyword counts.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> GSC &amp; Crawl Health Audits \xB7 JSON-LD Rich Results \xB7 Intent Keyword Blueprints \xB7 Core Web Vitals Optimization</p><h3>What Success Looks Like</h3><p>Success means achieving near-100% indexation of priority URLs, expanding Rich Results coverage, and compounding qualified non-branded organic traffic.</p>",
      datePosted: "2026-10-20T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 185e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Technical SEO, Schema.org Architecture, Core Web Vitals & Organic Growth",
      metaDescription: "Remote Senior SEO Specialist ($95k\u2013$185k/yr) mastering technical SEO, Schema.org JSON-LD, crawl optimization, link authority and non-branded rank growth.",
      seoTitleSuffix: "Technical SEO & Schema"
    },
    {
      slug: "Marketing-Automation-Lead",
      title: "Marketing Automation Lead",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Marketing-Automation-Lead",
      description: "<p>As Marketing Automation Lead, you architect the lifecycle messaging infrastructure, lead-scoring logic, and CRM data hygiene connecting Marketing and Sales. You build automated, personalized email and behavioral journeys that nurture candidates and B2B buyers without manual toil.</p><p>You oversee database segmentation, email deliverability (SPF/DKIM/DMARC), webhook integrations, and closed-loop attribution reporting across global regions.</p><h3>Key Responsibilities</h3><ul><li>Build multi-branch nurture workflows, transactional triggers, and re-engagement sequences in HubSpot, Marketo, or Customer.io.</li><li>Design behavioral + firmographic lead-scoring models and instant SLA-backed CRM routing rules connecting directly to Sales Operations.</li><li>Safeguard global email sender reputation via SPF/DKIM/DMARC governance, list hygiene automation, and inbox-placement monitoring.</li><li>Maintain clean API/webhook syncs across web forms, CRM objects, and BI warehouses ensuring trustworthy funnel conversion metrics.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.</li><li>5+ years managing enterprise marketing automation and RevOps tech stacks (HubSpot, Marketo, Salesforce, Zapier/API webhooks).</li><li>Strong command of relational segmentation, dynamic Liquid/Handlebars personalization, A/B lifecycle testing, and GDPR/CAN-SPAM compliance.</li><li>Detail-obsessed systems thinker who prevents broken syncs and turns lifecycle data into higher SQL conversion rates.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Behavioral Nurture Flows \xB7 Lead Scoring &amp; Routing \xB7 SPF/DKIM Deliverability \xB7 Closed-Loop CRM Sync</p><h3>What Success Looks Like</h3><p>Success means maintaining &gt;99% inbox deliverability, boosting email-influenced conversions, and keeping CRM lead routing instantaneous and clean.</p>",
      datePosted: "2026-10-10T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 185e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "CRM Lifecycle Flows, HubSpot/Marketo Ops, Lead Scoring & Attribution Routing",
      metaDescription: "Remote Marketing Automation Lead ($95k\u2013$185k/yr) architecting HubSpot/Marketo nurture flows, lead scoring, CRM routing and deliverability.",
      seoTitleSuffix: "CRM Lifecycle & RevOps"
    },
    {
      slug: "Senior-Growth-Hacker",
      title: "Senior Growth Hacker",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Growth-Hacker",
      description: "<p>As Senior Growth Hacker, you apply disciplined scientific experimentation across acquisition, activation, and referral loops to unlock step-function growth. You spot untapped leverage across onboarding flows, interactive calculators/tools, referral mechanics, and unconventional distribution channels.</p><p>Working autonomously alongside engineering and marketing peers, you design rapid weekly hypotheses, ship lean MVPs/tests, and double down ruthlessly on validated conversion winners.</p><h3>Key Responsibilities</h3><ul><li>Run a high-cadence experimentation backlog (ICE/RICE prioritized) shipping 4\u20138 validated growth tests monthly across acquisition and activation.</li><li>Diagnose user drop-offs using event funnels and session recordings, redesigning sign-up, application, and onboarding flows to lift completion.</li><li>Architect scalable growth loops including referral incentives, shareable micro-tools, programmatic landing templates, and partner distribution hooks.</li><li>Quantify incremental lift cleanly via holdout/split tests and document repeatable playbooks from winning experiments.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.</li><li>5+ years in product-led growth or high-velocity growth marketing with documented experiment win rates and funnel lift metrics.</li><li>Cross-functional agility combining SQL/analytics fluency, lightweight web prototyping/CRO tools, copywriting, and paid/organic distribution sense.</li><li>Bias for empirical speed\u2014testing hypotheses in days instead of debating decks for months.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> High-Velocity Test Backlog \xB7 Activation Funnel CRO \xB7 Referral &amp; Viral Loops \xB7 Statistical Lift Reports</p><h3>What Success Looks Like</h3><p>Success means lifting end-to-end funnel conversion rates measurably every quarter through compounding, documented experiment wins.</p>",
      datePosted: "2026-11-14T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 185e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Rapid Experimentation, Acquisition Loops, Activation CRO & Viral Mechanics",
      metaDescription: "Remote Senior Growth Hacker ($95k\u2013$185k/yr) shipping high-velocity growth experiments, onboarding optimization, referral loops and funnel analytics.",
      seoTitleSuffix: "Experimentation & Acquisition"
    },
    {
      slug: "E-commerce-Strategy-Manager",
      title: "E-commerce Strategy Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/E-commerce-Strategy-Manager",
      description: "<p>As E-commerce Strategy Manager, you drive top-line GMV, conversion rate, Average Order Value (AOV), and repeat purchase velocity across digital storefronts and global marketplaces. You connect merchandising strategy, pricing/bundling tests, and frictionless checkout UX.</p><p>Collaborating with Growth, Inventory/Ops, and Web Engineering, you audit category performance weekly and deploy retention and cross-sell mechanics that expand customer lifetime value.</p><h3>Key Responsibilities</h3><ul><li>Own storefront merchandising, category architecture, site-search tuning, and promotional calendars aligned to seasonal demand and margin targets.</li><li>Optimize checkout UX, payment-method localization, cart recovery flows, and post-purchase upsells to maximize revenue per session.</li><li>Develop bundling, subscription/replenishment, and loyalty pricing strategies increasing AOV and 90-day repeat purchase rates.</li><li>Coordinate multi-market marketplace expansion, feed hygiene, and inventory forecasting across regional fulfillment partners.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.</li><li>5+ years managing high-volume D2C or B2B e-commerce P&amp;Ls across platforms such as Shopify Plus, Magento, or headless commerce stacks.</li><li>Strong analytical fluency in unit margin, cohort LTV, checkout funnel diagnostics, and ERP/OMS integration workflows.</li><li>Commercial operator combining visual merchandising instinct with disciplined conversion-rate testing.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Storefront &amp; Search CRO \xB7 AOV &amp; Bundling Strategy \xB7 Checkout Recovery Flows \xB7 Marketplace Feed Scaling</p><h3>What Success Looks Like</h3><p>Success means compounding revenue per visitor, elevating checkout completion above industry benchmarks, and growing repeat buyer contribution.</p>",
      datePosted: "2026-10-05T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 185e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Digital Storefront P&L, Merchandising, Checkout CRO & Marketplace Growth",
      metaDescription: "Remote E-commerce Strategy Manager ($95k\u2013$185k/yr) optimizing D2C/B2B storefronts, merchandising, AOV growth, checkout conversion and marketplaces.",
      seoTitleSuffix: "Digital Commerce & CRO"
    },
    {
      slug: "Senior-Financial-Analyst",
      title: "Senior Financial Analyst",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Financial-Analyst",
      description: "<p>As Senior Financial Analyst, you build the financial models, margin analyses, and forward projections that guide capital allocation across Zenith and enterprise client portfolios. You turn raw general-ledger and operational telemetry into clear executive insights.</p><p>Partnering closely with department heads and FP&amp;A Leadership, you oversee monthly close variance reviews, headcount/capacity cost modeling, pricing profitability studies, and board-ready financial packages.</p><h3>Key Responsibilities</h3><ul><li>Build and maintain dynamic 3-statement financial models (P&amp;L, Balance Sheet, Cash Flow) supporting scenario sensitivity and annual operating plans.</li><li>Lead monthly Budget-vs-Actual (BvA) variance analyses with budget owners, surfacing margin drivers, cost overruns, and corrective actions.</li><li>Model product/client gross margins, customer payback periods, regional FX impacts, and hiring capacity ROI.</li><li>Prepare crisp monthly financial packs, KPI scorecards, and ad-hoc commercial deal evaluations for senior executive leadership.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Accounting, Finance, Economics, Business, Mathematics, Statistics or a closely related discipline is normally required; HND/OND plus substantial relevant experience and recognized professional qualifications may be considered for appropriate positions.</li><li>5+ years in corporate finance, FP&amp;A, investment banking, or Big 4 transaction advisory.</li><li>Mastery of Excel/Google Sheets financial modeling best practices, SQL/BI querying, and ERP/accounting systems (NetSuite/QuickBooks/Xero).</li><li>Strong business partnering skill\u2014communicating financial trade-offs simply to operational and commercial stakeholders.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> 3-Statement Operating Models \xB7 Monthly BvA Variance Packs \xB7 Client &amp; Margin Economics \xB7 Executive KPI Scorecards</p><h3>What Success Looks Like</h3><p>Success means tightening forecast accuracy within \xB13%, accelerating monthly close insights, and sharpening margin discipline across every business unit.</p>",
      datePosted: "2026-11-09T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 105e3,
          maxValue: 195e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "3-Statement Modeling, Variance Analysis, Unit Economics & Executive Reporting",
      metaDescription: "Remote Senior Financial Analyst ($105k\u2013$195k/yr) owning 3-statement financial models, budget-vs-actual variance, unit economics and board packs.",
      seoTitleSuffix: "Modeling & Corporate Finance"
    },
    {
      slug: "Business-Intelligence-Manager",
      title: "Business Intelligence Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Business-Intelligence-Manager",
      description: "<p>As Business Intelligence Manager, you transform scattered CRM, finance, application, and operational databases into a single, trusted analytics layer. You own metric definitions, semantic data models, and self-service executive dashboards used daily across the business.</p><p>You mentor BI analysts, establish dbt/SQL testing discipline, and eliminate conflicting spreadsheet numbers so leadership can trust every conversion, revenue, and operational SLA metric.</p><h3>Key Responsibilities</h3><ul><li>Architect clean Kimball/dimensional data models (Snowflake/BigQuery + dbt) unifying finance, recruitment pipeline, and marketing attribution data.</li><li>Build and govern high-adoption executive dashboards in Looker, Power BI, or Tableau with documented metric definitions and row-level security.</li><li>Establish automated data-quality tests, freshness alerts, and SLA monitoring preventing silent dashboard breakages.</li><li>Partner with department leaders on self-serve analytics training and deep-dive commercial/operational investigations.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Accounting, Finance, Economics, Business, Mathematics, Statistics or a closely related discipline is normally required; HND/OND plus substantial relevant experience and recognized professional qualifications may be considered for appropriate positions.</li><li>5+ years leading Business Intelligence or Analytics Engineering teams using modern cloud warehouses and BI platforms.</li><li>Expert command of SQL optimization, dbt modular modeling, dimensional schema design, and executive data visualization craft.</li><li>Strong stakeholder alignment skill turning vague metric requests into standardized, company-wide KPI definitions.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Certified dbt Data Models \xB7 Executive BI Suites \xB7 KPI Dictionary &amp; Governance \xB7 Data Quality Monitoring</p><h3>What Success Looks Like</h3><p>Success means achieving high daily dashboard adoption across leadership with zero conflicting KPIs and automated trust in every board metric.</p>",
      datePosted: "2026-10-30T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 105e3,
          maxValue: 195e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Data Warehouse Modeling, dbt/SQL Pipelines, Looker/Power BI & Self-Serve KPIs",
      metaDescription: "Remote Business Intelligence Manager ($105k\u2013$195k/yr) building single-source-of-truth dbt warehouses, Power BI/Looker suites and KPI governance.",
      seoTitleSuffix: "BI Dashboards & Data Modeling"
    },
    {
      slug: "Senior-Investment-Analyst",
      title: "Senior Investment Analyst",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Investment-Analyst",
      description: "<p>As Senior Investment Analyst, you perform institutional-grade financial analysis, sector thesis research, and commercial due diligence on strategic investments, M&amp;A targets, and growth capital allocations. Your work equips investment committees with objective upside/downside clarity.</p><p>From primary industry interviews and cohort data room audits to DCF, LBO, and public/transaction comps modeling, you synthesize complex diligence findings into concise, conviction-backed investment memoranda.</p><h3>Key Responsibilities</h3><ul><li>Build granular DCF, trading/precedent comps, and scenario return sensitivity models evaluating prospective investments and strategic acquisitions.</li><li>Execute end-to-end commercial due diligence\u2014auditing unit cohorts, customer concentration, pricing power, and competitive moats.</li><li>Maintain live sector market maps, macro/capital-market trackers, and quarterly portfolio company KPI performance reviews.</li><li>Author structured investment committee memos articulating thesis drivers, structural risks, and concrete diligence conditions.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Accounting, Finance, Economics, Business, Mathematics, Statistics or a closely related discipline is normally required; HND/OND plus substantial relevant experience and recognized professional qualifications may be considered for appropriate positions.</li><li>5+ years in private equity, venture/growth equity, investment banking, corporate development, or institutional asset management.</li><li>Rigorous valuation modeling precision, accounting mastery, and track record dissecting SaaS/tech or services unit cohorts.</li><li>Progress toward or holding CFA designation or equivalent graduate finance training is strongly valued.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> DCF &amp; Comps Models \xB7 Commercial Diligence Audits \xB7 Investment Committee Memos \xB7 Portfolio KPI Tracking</p><h3>What Success Looks Like</h3><p>Success means surfacing decisive diligence insights early, protecting capital from hidden structural risks, and underwriting high-conviction opportunities accurately.</p>",
      datePosted: "2026-10-20T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 105e3,
          maxValue: 195e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Valuation Modeling, Due Diligence, Sector Thesis Research & Portfolio Memos",
      metaDescription: "Remote Senior Investment Analyst ($105k\u2013$195k/yr) conducting DCF/comps valuation, commercial due diligence, market mapping and investment memos.",
      seoTitleSuffix: "Valuation & Due Diligence"
    },
    {
      slug: "Risk-Management-Consultant",
      title: "Risk Management Consultant",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Risk-Management-Consultant",
      description: "<p>As Risk Management Consultant, you help Zenith and enterprise clients identify, quantify, and mitigate financial, operational, cyber, and third-party vendor risks before they disrupt business continuity. You build practical governance frameworks balanced with commercial agility.</p><p>Working closely with executive leadership, legal, and operations, you establish live risk registers, key risk indicators (KRIs), scenario stress tests, and business-continuity playbooks.</p><h3>Key Responsibilities</h3><ul><li>Facilitate enterprise risk assessments across strategic, operational, third-party vendor, FX/liquidity, and cyber-resilience domains.</li><li>Design quantitative risk scoring matrices, Key Risk Indicators (KRIs), and escalation thresholds integrated into executive governance packs.</li><li>Conduct vendor due-diligence reviews and stress-test business continuity / disaster recovery plans across remote global operations.</li><li>Recommend pragmatic internal controls and insurance/hedging mitigations tracked through remediation sign-off.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Accounting, Finance, Economics, Business, Mathematics, Statistics or a closely related discipline is normally required; HND/OND plus substantial relevant experience and recognized professional qualifications may be considered for appropriate positions.</li><li>5+ years in enterprise risk management (ERM), Big 4 risk advisory, financial risk, or operational control consulting.</li><li>Deep familiarity with ISO 31000, COSO ERM frameworks, third-party risk management (TPRM), and operational resilience standards.</li><li>Clear executive communication style framing risk quantitatively in business impact rather than abstract compliance jargon.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Enterprise Risk Registers \xB7 KRI &amp; Threshold Dashboards \xB7 Vendor TPRM Audits \xB7 Continuity Stress Testing</p><h3>What Success Looks Like</h3><p>Success means closing material operational blind spots proactively and giving leadership reliable early-warning visibility across global risk exposures.</p>",
      datePosted: "2026-10-10T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 105e3,
          maxValue: 195e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Enterprise Risk Frameworks, Operational Controls, Stress Testing & Mitigation",
      metaDescription: "Remote Risk Management Consultant ($105k\u2013$195k/yr) designing enterprise risk registers, third-party vendor controls, stress tests and mitigation plans.",
      seoTitleSuffix: "Enterprise Risk & Controls"
    },
    {
      slug: "Senior-Compliance-Officer",
      title: "Senior Compliance Officer",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Compliance-Officer",
      description: "<p>As Senior Compliance Officer, you safeguard corporate integrity across international labor, financial, privacy, and industry regulations spanning US, UK, EU, Singapore, and Canadian operations. You translate statutory rules into clear, enforceable operational policies and monitoring controls.</p><p>You oversee compliance training, third-party due diligence, regulatory change tracking, and external audit responses while maintaining responsive escalation channels.</p><h3>Key Responsibilities</h3><ul><li>Maintain corporate compliance policies covering anti-bribery/FCPA, AML/KYC vendor verification, cross-border contractor classification, and data privacy.</li><li>Track regulatory updates across key operating jurisdictions and translate legal changes into updated SOPs and control checklists.</li><li>Manage internal compliance monitoring, incident/whistleblower triage investigations, and regulator/partner compliance questionnaires.</li><li>Design annual mandatory employee/contractor compliance training modules and track 100% completion records for external audits.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Accounting, Finance, Economics, Business, Mathematics, Statistics or a closely related discipline is normally required; HND/OND plus substantial relevant experience and recognized professional qualifications may be considered for appropriate positions.</li><li>5+ years in corporate compliance, regulatory governance, financial/HR compliance, or legal-risk operations.</li><li>Strong command of international regulatory frameworks (GDPR, AML/KYC, US/UK employment &amp; anti-corruption standards).</li><li>High ethical backbone, thorough documentation habits, and calm investigative rigor.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Policy &amp; SOP Library \xB7 Regulatory Horizon Scans \xB7 Vendor &amp; KYC Verification \xB7 Audit Response Packs</p><h3>What Success Looks Like</h3><p>Success means passing partner and statutory compliance audits cleanly with zero material findings and seamless regional regulatory adherence.</p>",
      datePosted: "2026-10-15T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 105e3,
          maxValue: 195e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Multi-Jurisdiction Regulatory Compliance, AML/KYC, Policy & Audit Readiness",
      metaDescription: "Remote Senior Compliance Officer ($105k\u2013$195k/yr) overseeing multi-region regulatory compliance, policy governance, AML/KYC checks and audit controls.",
      seoTitleSuffix: "Regulatory Compliance & AML"
    },
    {
      slug: "Treasury-Manager",
      title: "Treasury Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Treasury-Manager",
      description: "<p>As Treasury Manager, you manage global cash visibility, multi-currency banking infrastructure, working-capital efficiency, and foreign-exchange exposure across North American, European, and APAC entities. You ensure international payroll, contractor disbursements, and vendor settlements clear reliably and cost-effectively.</p><p>Collaborating closely with Finance Leadership and Accounting, you optimize idle cash yields, negotiate banking fees, and maintain tight treasury payment controls.</p><h3>Key Responsibilities</h3><ul><li>Own daily global cash positioning and rolling 13-week direct cash-flow forecasts across USD, GBP, EUR, SGD, and CAD accounts.</li><li>Manage international banking relationships, payment rails (ACH, SEPA, FAST, SWIFT), and FX conversion/hedging execution minimizing spread leakage.</li><li>Enforce dual-authorization treasury payment controls, bank-account entitlement audits, and fraud-prevention protocols.</li><li>Partner with Accounting and FP&amp;A on working-capital optimization, intercompany funding flows, and short-term liquidity yield strategies.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Accounting, Finance, Economics, Business, Mathematics, Statistics or a closely related discipline is normally required; HND/OND plus substantial relevant experience and recognized professional qualifications may be considered for appropriate positions.</li><li>5+ years in corporate treasury, international cash management, or multi-currency corporate finance.</li><li>Deep expertise in 13-week cash forecasting, global banking/FX operations, TMS/ERP banking integrations, and treasury internal controls.</li><li>CTP (Certified Treasury Professional) credential or equivalent international corporate treasury track record preferred.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> 13-Week Liquidity Forecasts \xB7 Multi-Currency FX Control \xB7 Global Banking Fee Optimization \xB7 Treasury Approval Controls</p><h3>What Success Looks Like</h3><p>Success means achieving &gt;98% cash-forecast accuracy, cutting international FX/wire fees substantially, and ensuring uninterrupted on-time global settlements.</p>",
      datePosted: "2026-10-05T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 105e3,
          maxValue: 195e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Global Cash Liquidity, Multi-Currency FX, Banking Ops & Working Capital",
      metaDescription: "Remote Treasury Manager ($105k\u2013$195k/yr) managing multi-currency liquidity forecasting, banking partners, FX hedging and international payout rails.",
      seoTitleSuffix: "Global Liquidity & FX Ops"
    },
    {
      slug: "Financial-Planning-Analysis-Lead",
      title: "Financial Planning & Analysis Lead",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Financial-Planning-Analysis-Lead",
      description: "<p>As Financial Planning &amp; Analysis (FP&amp;A) Lead, you run the company-wide planning cadence\u2014uniting department leaders around disciplined annual operating plans, rolling quarterly re-forecasts, and forward-looking strategic modeling.</p><p>Acting as a strategic co-pilot to the CFO/COO and functional VPs, you turn financial trends into clear capital-allocation decisions, headcount pacing guardrails, and investor/board-grade reporting.</p><h3>Key Responsibilities</h3><ul><li>Lead annual bottom-up budgeting and monthly/quarterly rolling forecast cycles across revenue, COGS, headcount, and OpEx.</li><li>Partner directly with GTM, Engineering, and Operations VPs to manage department budgets, ROI business cases, and hiring trade-offs.</li><li>Build executive board decks, investor reporting packages, and long-range (3\u20135 year) strategic financial scenario models.</li><li>Modernize FP&amp;A tooling (Adaptive, Anaplan, Pigment, or structured BI-connected models) automating actuals ingestion and variance drill-downs.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Accounting, Finance, Economics, Business, Mathematics, Statistics or a closely related discipline is normally required; HND/OND plus substantial relevant experience and recognized professional qualifications may be considered for appropriate positions.</li><li>6+ years progressive FP&amp;A experience, including leading annual budgeting and executive/board reporting cadences.</li><li>Advanced financial modeling mastery, GAAP/IFRS fluency, and strong command of planning platforms and SQL/BI data.</li><li>Proactive executive partner who challenges assumptions constructively and sharpens company-wide ROI.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Annual Operating Plan \xB7 Rolling Quarterly Forecasts \xB7 Board &amp; Executive Packs \xB7 Department Headcount Pacing</p><h3>What Success Looks Like</h3><p>Success means delivering predictable quarterly financial performance, shortening planning cycles, and empowering functional leaders with real-time margin clarity.</p>",
      datePosted: "2026-11-09T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 105e3,
          maxValue: 195e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Annual Operating Plans, Rolling Forecasts, Strategic Scenario Modeling & Board KPIs",
      metaDescription: "Remote FP&A Lead ($105k\u2013$195k/yr) directing annual budgets, rolling forecasts, executive board reporting and strategic SaaS/services financial modeling.",
      seoTitleSuffix: "FP&A & Operating Plans"
    },
    {
      slug: "Senior-Tax-Consultant",
      title: "Senior Tax Consultant",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Tax-Consultant",
      description: "<p>As Senior Tax Consultant, you navigate complex cross-border corporate tax, indirect tax (Sales Tax/VAT/GST), withholding obligations, and contractor/permanent-establishment considerations across North America, Europe, and APAC.</p><p>You partner closely with Finance, Legal, and external CPA/tax counsel to optimize effective tax rate efficiency, maintain clean transfer-pricing documentation, and guarantee timely statutory compliance.</p><h3>Key Responsibilities</h3><ul><li>Manage multi-jurisdiction corporate income, payroll, and indirect tax compliance calendars alongside regional external tax advisors.</li><li>Assess permanent-establishment (PE) risk, withholding tax treaties, and cross-border remote workforce tax implications proactively.</li><li>Support transfer-pricing documentation, R&amp;D tax credit substantiation, and quarterly GAAP/IFRS tax provision workpapers.</li><li>Advise commercial and treasury teams on contract structure tax impacts ahead of new country expansions or enterprise deals.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Accounting, Finance, Economics, Business, Mathematics, Statistics or a closely related discipline is normally required; HND/OND plus substantial relevant experience and recognized professional qualifications may be considered for appropriate positions.</li><li>5+ years in corporate international tax, Big 4 tax consulting, or multi-entity global accounting.</li><li>Strong technical grounding in cross-border tax treaties, US/UK/international corporate &amp; indirect tax rules, and tax provisioning.</li><li>CPA, EA, CTA, or equivalent recognized tax/accounting credential strongly valued.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Multi-Region Tax Calendars \xB7 PE &amp; Treaty Risk Memos \xB7 Transfer Pricing Workpapers \xB7 Indirect Tax Governance</p><h3>What Success Looks Like</h3><p>Success means achieving 100% on-time statutory filings, preventing unexpected PE/withholding penalties, and identifying legitimate global tax efficiencies.</p>",
      datePosted: "2026-10-30T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 105e3,
          maxValue: 195e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Cross-Border Corporate Tax, Transfer Pricing, Indirect Tax & Filing Strategy",
      metaDescription: "Remote Senior Tax Consultant ($105k\u2013$195k/yr) advising on cross-border corporate tax compliance, transfer pricing, VAT/GST and entity structuring.",
      seoTitleSuffix: "International Tax Advisory"
    },
    {
      slug: "Senior-Operations-Manager",
      title: "Senior Operations Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Operations-Manager",
      description: "<p>As Senior Operations Manager, you keep day-to-day global delivery operations running like clockwork. You manage cross-regional team capacity, standardize operating procedures, troubleshoot service escalations, and drive continuous operational quality across client accounts.</p><p>Reporting to executive operations leadership, you coach team leads, automate repetitive manual handoffs, and maintain clear real-time visibility into turnaround times and productivity KPIs.</p><h3>Key Responsibilities</h3><ul><li>Manage daily/weekly workload balancing, coverage schedules, and capacity utilization across distributed international delivery teams.</li><li>Author, refine, and audit operational SOPs ensuring repeatable quality standards, fast onboarding, and zero dropped client handoffs.</li><li>Monitor live SLA turnaround metrics, QA error rates, and customer satisfaction scores, intervening rapidly when queues back up.</li><li>Lead cross-functional tooling improvements (CRM, ticketing, project trackers) reducing administrative friction across teams.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Human Resources, Management, Industrial Relations, Public Administration, Psychology or a related discipline is preferred; HND/OND or an equivalent diploma with relevant experience may be considered for appropriate positions.</li><li>5+ years managing multi-team service operations, B2B shared services, or distributed remote delivery teams.</li><li>Strong operational analytics habits\u2014comfortable building capacity models, SLA dashboards, and root-cause corrective plans.</li><li>Hands-on people leadership balancing high accountability with empathetic coaching.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Capacity &amp; Coverage Models \xB7 Audited Operational SOPs \xB7 Live SLA &amp; QA Scorecards \xB7 Workflow Friction Removal</p><h3>What Success Looks Like</h3><p>Success means sustaining &gt;97% SLA compliance, raising team utilization smoothly without burnout, and visibly elevating client delivery satisfaction.</p>",
      datePosted: "2026-10-20T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 9e4,
          maxValue: 175e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Multi-Team Delivery Workflows, SLA Attainment, Capacity Planning & Quality Control",
      metaDescription: "Remote Senior Operations Manager ($90k\u2013$175k/yr) optimizing multi-team delivery workflows, capacity planning, QA audits and client SLA attainment.",
      seoTitleSuffix: "Delivery Ops & Capacity"
    },
    {
      slug: "Director-of-Remote-Workforce-Management",
      title: "Director of Remote Workforce Management",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Director-of-Remote-Workforce-Management",
      description: "<p>As Director of Remote Workforce Management, you architect the operating playbook that makes 100% distributed, multi-continent teams outperform co-located offices. You standardize asynchronous communication norms, follow-the-sun shift coverage, remote performance accountability, and cross-border onboarding.</p><p>You partner closely with Operations, HR, and IT Security to monitor remote workforce health, compliance, and productivity across 30+ countries.</p><h3>Key Responsibilities</h3><ul><li>Design global remote workforce operating policies\u2014covering async documentation standards, meeting hygiene, time-zone overlap windows, and SLA norms.</li><li>Build multi-timezone scheduling, follow-the-sun handoff protocols, and real-time workforce adherence tracking across global delivery pods.</li><li>Partner with IT and Compliance on remote workstation security readiness, EOR/contractor onboarding flows, and regional labor alignment.</li><li>Track distributed productivity, turnover drivers, and manager enablement scores, coaching leaders on outcome-based remote management.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Human Resources, Management, Industrial Relations, Public Administration, Psychology or a related discipline is preferred; HND/OND or an equivalent diploma with relevant experience may be considered for appropriate positions.</li><li>7+ years leading distributed operations, global WFM, or remote-first workforce strategy at scale across multiple continents.</li><li>Deep expertise in Workforce Management (WFM) forecasting, async collaboration tooling, and cross-border remote labor practices.</li><li>Clear strategic communicator adept at turning distributed complexity into calm operational cadence.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Async Operating Playbooks \xB7 Follow-the-Sun Scheduling \xB7 Global Remote Onboarding \xB7 Productivity &amp; Retention KPIs</p><h3>What Success Looks Like</h3><p>Success means eliminating time-zone bottlenecks, boosting distributed manager effectiveness, and improving retention across remote hubs worldwide.</p>",
      datePosted: "2026-10-25T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 9e4,
          maxValue: 175e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Distributed Operating Models, Time-Zone Orchestration, Async Culture & Productivity",
      metaDescription: "Remote Director of Remote Workforce Management ($90k\u2013$175k/yr) scaling asynchronous operations, distributed staffing productivity and global governance.",
      seoTitleSuffix: "Distributed Workforce Strategy"
    },
    {
      slug: "Senior-HR-Business-Partner",
      title: "Senior HR Business Partner",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-HR-Business-Partner",
      description: "<p>As Senior HR Business Partner (HRBP), you serve as the trusted people advisor to functional VPs and global directors. You align workforce structure, leadership coaching, performance cycles, succession planning, and sensitive employee-relations resolutions with strategic business goals.</p><p>Operating across international hubs, you diagnose organizational friction early, champion equitable compensation calibration, and help leaders scale high-performing distributed teams.</p><h3>Key Responsibilities</h3><ul><li>Partner with department executives on quarterly headcount planning, org-design restructuring, role leveling, and succession pipelines.</li><li>Facilitate company-wide performance review cycles, merit/promotion calibrations, and targeted executive leadership coaching.</li><li>Advise managers and handle complex, sensitive employee relations cases, PIPs, and policy investigations with fairness and regional compliance.</li><li>Synthesize attrition, eNPS, and engagement analytics into proactive retention interventions tailored by department and region.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Human Resources, Management, Industrial Relations, Public Administration, Psychology or a related discipline is preferred; HND/OND or an equivalent diploma with relevant experience may be considered for appropriate positions.</li><li>6+ years progressive HR Business Partner experience supporting global, remote, or fast-scaling technology/professional teams.</li><li>Strong working knowledge of international employment practices (US, UK, EU, APAC/Canada) and executive coaching frameworks.</li><li>High discretion, sound judgment under ambiguity, and ability to balance employee advocacy with commercial business needs.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Headcount &amp; Org Blueprints \xB7 Calibration &amp; Succession Cycles \xB7 Compliant ER Resolutions \xB7 Department Retention Plans</p><h3>What Success Looks Like</h3><p>Success means lifting leadership bench strength, cutting regrettable attrition across key divisions, and driving equitable, high-trust performance culture.</p>",
      datePosted: "2026-10-15T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 9e4,
          maxValue: 175e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Strategic Talent Advisory, Performance Calibration, Org Design & Employee Relations",
      metaDescription: "Remote Senior HR Business Partner ($90k\u2013$175k/yr) advising executives on org design, performance calibration, retention and international ER.",
      seoTitleSuffix: "People Strategy & HRBP"
    },
    {
      slug: "Talent-Acquisition-Lead",
      title: "Talent Acquisition Lead",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Talent-Acquisition-Lead",
      description: "<p>As Talent Acquisition Lead, you own the end-to-end global recruiting engine\u2014from strategic passive-candidate sourcing and structured competency scorecards to offer negotiation and candidate experience. You ensure every Zenith hire meets rigorous vetting standards without dragging out time-to-fill.</p><p>You oversee ATS pipeline analytics, calibrate recruiters and hiring managers across time zones, and keep candidates informed reliably within our 3\u20135 business day review commitment.</p><h3>Key Responsibilities</h3><ul><li>Design and optimize structured recruiting workflows, intake calibrations, rubric-based interview scorecards, and SLA tracking across all open requisitions.</li><li>Lead proactive multi-channel sourcing strategies (LinkedIn Recruiter, GitHub/boolean sourcing, talent communities, referral programs) for hard-to-fill roles.</li><li>Track and tighten core funnel metrics\u2014pass-through rates, time-to-fill, source quality, candidate NPS, and offer acceptance rates.</li><li>Train hiring managers on bias-free structured interviewing and manage competitive compensation offer positioning with HR/Finance.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Human Resources, Management, Industrial Relations, Public Administration, Psychology or a related discipline is preferred; HND/OND or an equivalent diploma with relevant experience may be considered for appropriate positions.</li><li>5+ years leading full-cycle international technical, executive, or corporate recruiting across multiple regions.</li><li>Hands-on mastery of modern ATS platforms, boolean/passive sourcing, structured scorecard design, and recruitment funnel analytics.</li><li>Candidate-centric operator obsessive about transparent communication, quality of hire, and hiring-manager alignment.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Structured Interview Scorecards \xB7 Global Sourcing Pipelines \xB7 Funnel &amp; Time-to-Fill KPIs \xB7 High-Touch Offer Closing</p><h3>What Success Looks Like</h3><p>Success means beating target time-to-fill SLAs across senior requisitions while sustaining &gt;90% offer acceptance and high 1-year hire quality.</p>",
      datePosted: "2026-10-05T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 9e4,
          maxValue: 175e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Full-Cycle Executive/Tech Recruiting, Sourcing Pipelines, ATS Ops & Employer Brand",
      metaDescription: "Remote Talent Acquisition Lead ($90k\u2013$175k/yr) scaling global sourcing pipelines, structured interviewing, ATS workflows and offer conversion.",
      seoTitleSuffix: "Global Recruiting & Sourcing"
    },
    {
      slug: "Organizational-Development-Consultant",
      title: "Organizational Development Consultant",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Organizational-Development-Consultant",
      description: "<p>As Organizational Development (OD) Consultant, you evaluate how structure, leadership habits, decision rights, and incentives shape organizational performance\u2014and redesign them for scale. You partner with C-suite and HR leaders on structural transformations, leadership assessments, and competency frameworks.</p><p>Using empirical organizational diagnostics and structured facilitation, you eliminate siloed bottlenecks and build resilient, high-trust remote culture across global teams.</p><h3>Key Responsibilities</h3><ul><li>Conduct organizational health diagnostics, span-of-control audits, and decision-rights mapping across scaling departments.</li><li>Design company-wide role leveling, career architecture, and behavioral leadership competency frameworks.</li><li>Facilitate executive team effectiveness offsites, conflict alignment workshops, and post-merger or structural integration plans.</li><li>Partner with People Analytics to link OD interventions directly to manager effectiveness scores, team velocity, and retention.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Human Resources, Management, Industrial Relations, Public Administration, Psychology or a related discipline is preferred; HND/OND or an equivalent diploma with relevant experience may be considered for appropriate positions.</li><li>6+ years in Organizational Development, I/O Psychology, or Human Capital consulting for distributed or enterprise organizations.</li><li>Proven mastery of org-design frameworks, leadership psychometric/360 diagnostics, and executive facilitation.</li><li>Insightful systems thinker who translates human dynamics into clear, practical structural interventions.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Org Health &amp; Span Audits \xB7 Career &amp; Leveling Frameworks \xB7 Executive Alignment Workshops \xB7 Decision-Rights Charters</p><h3>What Success Looks Like</h3><p>Success means clarifying cross-functional ownership, accelerating leadership readiness, and lifting measurable organizational health scores.</p>",
      datePosted: "2026-11-09T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 9e4,
          maxValue: 175e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Org Architecture, Leadership Capability, Culture Diagnostics & Team Effectiveness",
      metaDescription: "Remote Organizational Development Consultant ($90k\u2013$175k/yr) leading org diagnostics, leadership architecture, competency models and culture change.",
      seoTitleSuffix: "Org Design & Culture"
    },
    {
      slug: "Senior-Learning-Development-Specialist",
      title: "Senior Learning & Development Specialist",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Learning-Development-Specialist",
      description: "<p>As Senior Learning &amp; Development (L&amp;D) Specialist, you design scalable learning ecosystems that accelerate employee ramp time, sharpen leadership capability, and close emerging technical and commercial skill gaps across global remote teams.</p><p>You blend instructional design rigor with modern asynchronous micro-learning, live cohort workshops, and Kirkpatrick learning-impact measurement.</p><h3>Key Responsibilities</h3><ul><li>Conduct annual company-wide skills-gap analyses with functional leaders to prioritize technical, commercial, and manager academies.</li><li>Design engaging blended learning tracks (async LMS modules, job aids, live virtual simulations) slashing new-hire time-to-productivity.</li><li>Deliver and curate flagship Manager Effectiveness programs equipping leaders to coach, delegate, and evaluate remote staff fairly.</li><li>Measure training completion, knowledge transfer, and downstream performance/promotion lift using structured L&amp;D analytics.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Human Resources, Management, Industrial Relations, Public Administration, Psychology or a related discipline is preferred; HND/OND or an equivalent diploma with relevant experience may be considered for appropriate positions.</li><li>5+ years in instructional design, corporate L&amp;D program management, or distributed enterprise enablement.</li><li>Fluency with modern LMS/authoring platforms (Articulate 360, Rise, TalentLMS/Docebo) and adult-learning measurement frameworks.</li><li>Engaging facilitator capable of keeping virtual cohorts interactive and directly tied to daily job realities.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Skills-Gap Blueprints \xB7 Async Onboarding Academies \xB7 Manager Enablement Tracks \xB7 Learning Impact Metrics</p><h3>What Success Looks Like</h3><p>Success means reducing new-hire ramp time by 25%+ and earning consistently high satisfaction and behavioral application scores across programs.</p>",
      datePosted: "2026-10-30T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 9e4,
          maxValue: 175e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Corporate Academies, Onboarding Curricula, Leadership Training & LMS Analytics",
      metaDescription: "Remote Senior L&D Specialist ($90k\u2013$175k/yr) building global remote onboarding academies, leadership programs, LMS tracks and skill ROI metrics.",
      seoTitleSuffix: "L&D Curricula & Enablement"
    },
    {
      slug: "Employee-Experience-Manager",
      title: "Employee Experience Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Employee-Experience-Manager",
      description: "<p>As Employee Experience Manager, you treat the internal employee journey with the rigor of a flagship product\u2014crafting cohesive milestones from offer-signed pre-boarding through career growth, recognition, and alumni transitions across 30+ countries.</p><p>You run structured listening programs (eNPS and lifecycle pulses), partner with regional leads on inclusive remote rituals, and translate candid employee feedback into concrete workplace improvements.</p><h3>Key Responsibilities</h3><ul><li>Own continuous employee listening architecture\u2014running onboarding, quarterly pulse, and exit surveys to spot friction across regions.</li><li>Design high-touch distributed onboarding experiences, virtual cultural rituals, and peer-recognition programs driving belonging across time zones.</li><li>Audit and simplify internal HR self-service touchpoints, benefit communications, and milestone celebrations worldwide.</li><li>Track eNPS, belonging indices, and 90-day retention metrics, driving action-planning follow-through with department managers.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Human Resources, Management, Industrial Relations, Public Administration, Psychology or a related discipline is preferred; HND/OND or an equivalent diploma with relevant experience may be considered for appropriate positions.</li><li>5+ years in Employee Experience, Internal Culture/Engagement, or People Operations inside remote-first or international companies.</li><li>Strong survey-design analytics, program project management, and empathetic cross-cultural communication fluency.</li><li>Creative, execution-focused builder who turns survey insights into visible policy and ritual upgrades.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> eNPS &amp; Pulse Listening \xB7 Day-1 to Day-90 Journeys \xB7 Global Recognition Programs \xB7 Manager Action Toolkits</p><h3>What Success Looks Like</h3><p>Success means lifting eNPS and 90-day onboarding satisfaction scores while lowering early-tenure voluntary turnover.</p>",
      datePosted: "2026-11-04T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 9e4,
          maxValue: 175e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Lifecycle Engagement, Pulse Listening, Recognition Programs & Remote Wellbeing",
      metaDescription: "Remote Employee Experience Manager ($90k\u2013$175k/yr) shaping distributed onboarding moments, eNPS pulse listening, recognition and retention programs.",
      seoTitleSuffix: "Engagement & Lifecycle UX"
    },
    {
      slug: "Workforce-Analytics-Lead",
      title: "Workforce Analytics Lead",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Workforce-Analytics-Lead",
      description: "<p>As Workforce Analytics Lead, you bring rigorous statistical and BI discipline to talent strategy\u2014answering critical questions around hiring efficiency, regrettable turnover drivers, compensation parity, and organizational span health.</p><p>Partnering with HR Leadership, Finance, and Talent Acquisition, you build privacy-compliant executive dashboards and predictive workforce models that optimize global talent investment.</p><h3>Key Responsibilities</h3><ul><li>Unify HRIS, ATS, engagement, and performance datasets to power live executive People Analytics dashboards across global regions.</li><li>Conduct statistical pay-equity audits, promotion-velocity analyses, and adverse-impact checks safeguarding fair compensation.</li><li>Build predictive attrition models and headcount/hiring-capacity forecasts tied directly into annual FP&amp;A budgets.</li><li>Enforce strict PII anonymization, aggregation thresholds, and GDPR privacy safeguards across all workforce reporting.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Human Resources, Management, Industrial Relations, Public Administration, Psychology or a related discipline is preferred; HND/OND or an equivalent diploma with relevant experience may be considered for appropriate positions.</li><li>5+ years in People Analytics, Workforce Planning, or Data Science/BI within mid-to-large international organizations.</li><li>Strong command of SQL, Python/R statistical modeling, HRIS/ATS schemas (Workday/BambooHR/Greenhouse), and BI visualization.</li><li>High ethical stewardship over sensitive employee data paired with compelling executive insight storytelling.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> People KPI Dashboards \xB7 Pay Equity &amp; Parity Audits \xB7 Attrition Risk Modeling \xB7 Headcount Plan Analytics</p><h3>What Success Looks Like</h3><p>Success means enabling proactive retention and equitable comp decisions backed by trusted, privacy-safe workforce intelligence.</p>",
      datePosted: "2026-10-25T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 9e4,
          maxValue: 175e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "People Analytics, Attrition Modeling, Comp Equity Audits & Headcount Forecasting",
      metaDescription: "Remote Workforce Analytics Lead ($90k\u2013$175k/yr) delivering attrition prediction, pay-equity audits, recruiting funnel analytics and headcount models.",
      seoTitleSuffix: "People Analytics & Modeling"
    },
    {
      slug: "Senior-Management-Consultant",
      title: "Senior Management Consultant",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Management-Consultant",
      description: "<p>As Senior Management Consultant, you advise enterprise executives on their highest-stakes strategic, commercial, and operational challenges\u2014structuring ambiguous problems quickly, validating hypotheses with hard market data, and guiding pragmatic implementation.</p><p>Operating across diverse international client engagements on flexible remote contract terms, you lead client workstreams, deliver board-ready strategy decks, and drive measurable P&amp;L and operating-model gains.</p><h3>Key Responsibilities</h3><ul><li>Structure complex executive problems using MECE issue trees, commercial market sizing, and granular operational/financial diagnostics.</li><li>Lead client interviews, competitive benchmarking, and capability gap analyses translating findings into prioritized strategic options.</li><li>Author crisp C-suite steering decks, investment business cases, and 100-day value-creation implementation roadmaps.</li><li>Coach client workstream owners through execution governance, milestone tracking, and quantified value realization.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Management, Economics, Engineering, Information Systems, Data/Analytics, Law or another discipline relevant to the consulting specialty is preferred; HND/OND or professional qualifications plus strong consulting experience may be considered.</li><li>6+ years in top-tier management consulting or internal corporate strategy leading multi-workstream client engagements.</li><li>Exceptional structured problem-solving, financial/market modeling, and pyramid-principle executive slide &amp; memo writing.</li><li>Adaptable consultant presence winning immediate executive trust across industries in remote engagements.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> MECE Diagnostic Frameworks \xB7 C-Suite Strategy Decks \xB7 Commercial Value Cases \xB7 100-Day Execution Plans</p><h3>What Success Looks Like</h3><p>Success means delivering crystal-clear strategic recommendations that client boards approve and executing measurable revenue or margin lift.</p>",
      datePosted: "2026-10-15T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "CONTRACT",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 11e4,
          maxValue: 25e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Corporate Strategy, Operating Model Turnaround, Market Entry & C-Suite Advisory",
      metaDescription: "Remote Senior Management Consultant ($110k\u2013$250k/yr) advising C-suite clients on corporate strategy, market entry, P&L turnaround and execution.",
      seoTitleSuffix: "Corporate Strategy Advisory"
    },
    {
      slug: "Digital-Transformation-Consultant",
      title: "Digital Transformation Consultant",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Digital-Transformation-Consultant",
      description: "<p>As Digital Transformation Consultant, you help client organizations modernize fragmented legacy processes into connected digital workflows. From mapping current-state tech debt and running objective vendor RFPs to orchestrating API/ERP rollouts, you keep transformations anchored in business value.</p><p>You partner closely with client IT, Operations, and Finance stakeholders across remote workstreams so technology investments pay back quickly in cycle speed and customer experience.</p><h3>Key Responsibilities</h3><ul><li>Map current-state systems, manual spreadsheet bottlenecks, and data silos across sales, finance, and service delivery functions.</li><li>Author target-state digital blueprints, build-vs-buy RFPs, vendor evaluation scorecards, and phased TCO/ROI models.</li><li>Guide cross-functional pilot deployments integrating CRM, ERP, low-code automation, and AI-assisted service workflows.</li><li>Establish governance KPIs tracking user adoption, error reduction, and operational cost-to-serve improvements post-launch.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Management, Economics, Engineering, Information Systems, Data/Analytics, Law or another discipline relevant to the consulting specialty is preferred; HND/OND or professional qualifications plus strong consulting experience may be considered.</li><li>5+ years in technology/digital consulting, enterprise architecture advisory, or systems-integration delivery.</li><li>Broad cross-platform fluency spanning modern SaaS/cloud stacks, REST APIs, RPA/workflow automation, and Agile rollout management.</li><li>Clear communicator fluent with both C-suite budget holders and hands-on engineering teams.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Tech Stack Rationalization \xB7 Vendor RFP Scorecards \xB7 Target-State Blueprints \xB7 Automation ROI Tracking</p><h3>What Success Looks Like</h3><p>Success means retiring redundant legacy tools, cutting manual process hours sharply, and delivering smooth, budget-disciplined modernizations.</p>",
      datePosted: "2026-10-05T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "CONTRACT",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 11e4,
          maxValue: 25e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Tech Stack Audits, Cloud/AI Workflow Redesign, Vendor Selection & Implementation",
      metaDescription: "Remote Digital Transformation Consultant ($110k\u2013$250k/yr) guiding tech stack rationalization, cloud/AI workflows, vendor RFPs and rollout ROI.",
      seoTitleSuffix: "Cloud & Workflow Redesign"
    },
    {
      slug: "Process-Improvement-Specialist",
      title: "Process Improvement Specialist",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Process-Improvement-Specialist",
      description: "<p>As Process Improvement Specialist, you diagnose hidden operational friction, rework loops, and cycle-time delays\u2014redesigning core business workflows using Lean, Six Sigma, and modern workflow automation. You turn chaotic ad-hoc operations into predictable, measurable systems.</p><p>Working directly with frontline operators and executive sponsors, you baseline process telemetry, run root-cause Kaizen sprints, and embed control plans so gains stick permanently.</p><h3>Key Responsibilities</h3><ul><li>Conduct time-motion, value-stream, and BPMN 2.0 workflow mapping to expose handoff delays, defect rates, and unnecessary approval loops.</li><li>Lead root-cause statistical analyses (Fishbone, Pareto, 5-Whys, SPC control charts) sizing cost-of-poor-quality savings.</li><li>Redesign streamlined SOPs and partner with Systems/Ops engineers to automate repetitive validation, routing, and reporting steps.</li><li>Train operational supervisors on daily visual management and ongoing KPI control charts sustaining 6-month post-project gains.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Management, Economics, Engineering, Information Systems, Data/Analytics, Law or another discipline relevant to the consulting specialty is preferred; HND/OND or professional qualifications plus strong consulting experience may be considered.</li><li>5+ years leading Lean Six Sigma, operational excellence (OpEx), or business process re-engineering engagements.</li><li>Lean Six Sigma Black Belt / Green Belt certification or equivalent quantitative continuous-improvement track record.</li><li>Pragmatic collaborator who earns frontline buy-in rather than imposing theoretical processes.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Value-Stream &amp; BPMN Maps \xB7 Root-Cause Waste Audits \xB7 Streamlined SOP Controls \xB7 Cycle-Time Reduction KPIs</p><h3>What Success Looks Like</h3><p>Success means cutting end-to-end process cycle times and defect rates by 25\u201340% while improving frontline clarity and throughput.</p>",
      datePosted: "2026-11-09T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "CONTRACT",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 11e4,
          maxValue: 25e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Lean Six Sigma, BPMN Workflow Mapping, Bottleneck Elimination & Automation",
      metaDescription: "Remote Process Improvement Specialist ($110k\u2013$250k/yr) eliminating operational waste via Lean Six Sigma, BPMN mapping and workflow redesign.",
      seoTitleSuffix: "Lean Six Sigma & BPMN"
    },
    {
      slug: "Senior-Business-Analyst",
      title: "Senior Business Analyst",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Business-Analyst",
      description: "<p>As Senior Business Analyst, you bridge business stakeholders and engineering/delivery teams\u2014eliminating ambiguity before a single line of code or configuration is built. You uncover edge cases, document crystal-clear functional requirements, model data flows, and guide User Acceptance Testing (UAT).</p><p>Your precision across Jira epics, acceptance criteria, and stakeholder workshops prevents costly scope creep and keeps distributed technical releases predictable.</p><h3>Key Responsibilities</h3><ul><li>Facilitate discovery workshops with business sponsors, operations leads, and end users to elicit and challenge true functional requirements.</li><li>Produce unambiguous BRDs, process state diagrams, API/data field mappings, and Gherkin-style acceptance criteria inside Jira and Confluence.</li><li>Analyze SQL/operational datasets to validate business rules, edge cases, and legacy-to-new data migration mapping.</li><li>Coordinate UAT test plans, triage defect severity with QA and engineers, and secure formal stakeholder release sign-offs.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Management, Economics, Engineering, Information Systems, Data/Analytics, Law or another discipline relevant to the consulting specialty is preferred; HND/OND or professional qualifications plus strong consulting experience may be considered.</li><li>5+ years as a Senior Business Analyst or Technical Product Analyst on enterprise software, ERP/CRM, or data-platform programs.</li><li>Strong fluency in SQL querying, BPMN/UML flow modeling, Jira backlog grooming, and structured UAT governance.</li><li>Relentless attention to edge cases paired with clear, diplomatic cross-functional communication.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> BRDs &amp; User Story Epics \xB7 Data &amp; API Field Mappings \xB7 BPMN Edge-Case Diagrams \xB7 UAT Plans &amp; Sign-Offs</p><h3>What Success Looks Like</h3><p>Success means slashing requirement rework defects by 50%+ and ensuring engineering sprints ship exactly what business users need.</p>",
      datePosted: "2026-11-14T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "CONTRACT",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 11e4,
          maxValue: 25e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Requirements Engineering, User Stories, Acceptance Criteria & Data Gap Analysis",
      metaDescription: "Remote Senior Business Analyst ($110k\u2013$250k/yr) translating stakeholder goals into crisp BRDs, Jira epics, process flows and UAT sign-offs.",
      seoTitleSuffix: "Requirements & Systems Analysis"
    },
    {
      slug: "IT-Strategy-Consultant",
      title: "IT Strategy Consultant",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/IT-Strategy-Consultant",
      description: "<p>As IT Strategy Consultant, you partner with CIOs, CTOs, and enterprise leaders to align IT spending, architecture standards, cybersecurity investment, and organizational operating models with business priorities. You cut through vendor hype with objective capability and TCO benchmarks.</p><p>From portfolio rationalization and cloud-exit/adoption economics to ITIL/Agile service operating models, you build actionable IT roadmaps that raise reliability while optimizing total cost of ownership.</p><h3>Key Responsibilities</h3><ul><li>Benchmark client IT capability maturity, application-portfolio TCO, and technical debt against industry peer cohorts.</li><li>Design IT target operating models (product-vs-project funding, platform teams, sourcing mix, and ITIL/SRE governance).</li><li>Lead strategic vendor assessments, license rationalization reviews, and multi-year CapEx/OpEx technology investment roadmaps.</li><li>Present objective risk-adjusted IT board recommendations reconciling innovation velocity with regulatory and cyber resilience.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Management, Economics, Engineering, Information Systems, Data/Analytics, Law or another discipline relevant to the consulting specialty is preferred; HND/OND or professional qualifications plus strong consulting experience may be considered.</li><li>6+ years in IT strategy consulting, CIO office advisory, or enterprise IT architecture leadership.</li><li>Broad command of enterprise infrastructure, SaaS/ERP landscapes, FinOps, cybersecurity governance (NIST/ISO), and sourcing models.</li><li>Executive advisory polish translating complex IT trade-offs into crisp financial and risk narratives.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> App Portfolio TCO Audits \xB7 Target IT Operating Models \xB7 Vendor &amp; Sourcing Plans \xB7 CIO Board Roadmaps</p><h3>What Success Looks Like</h3><p>Success means eliminating redundant IT spend while accelerating high-value digital initiatives and strengthening enterprise governance.</p>",
      datePosted: "2026-11-04T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "CONTRACT",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 11e4,
          maxValue: 25e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "CIO Advisory, Enterprise IT Governance, Modernization Portfolio & FinOps",
      metaDescription: "Remote IT Strategy Consultant ($110k\u2013$250k/yr) advising CIOs on technology portfolios, IT operating models, security posture and vendor strategy.",
      seoTitleSuffix: "CIO Advisory & IT Governance"
    },
    {
      slug: "Customer-Experience-Consultant",
      title: "Customer Experience Consultant",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Customer-Experience-Consultant",
      description: "<p>As Customer Experience (CX) Consultant, you uncover where customers experience friction across marketing, onboarding, support, and renewal\u2014and redesign end-to-end service blueprints that turn detractors into promoters. You connect Voice-of-Customer (VoC) sentiment directly to revenue retention.</p><p>Collaborating across Product, Support, Sales, and Ops, you quantify how fixing top journey pain points reduces support cost-to-serve and lifts NPS, CSAT, and Customer Effort Score (CES).</p><h3>Key Responsibilities</h3><ul><li>Map end-to-end omnichannel customer journeys and backstage service blueprints exposing handoff breaks, wait times, and expectation gaps.</li><li>Design closed-loop Voice-of-Customer (NPS, CSAT, CES) listening frameworks tying verbatim themes to operational root causes.</li><li>Redesign proactive onboarding, self-service knowledge bases, and escalation recovery playbooks reducing customer effort.</li><li>Quantify the commercial ROI of CX investments through churn reduction, support-ticket deflection, and expansion propensity modeling.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Management, Economics, Engineering, Information Systems, Data/Analytics, Law or another discipline relevant to the consulting specialty is preferred; HND/OND or professional qualifications plus strong consulting experience may be considered.</li><li>5+ years in Customer Experience consulting, Service Design, or CX transformation leadership across B2B or high-touch service brands.</li><li>Proven command of journey mapping, Qualtrics/Medallia/VoC text analytics, service-blueprint workshops, and retention ROI modeling.</li><li>Empathetic customer advocate skilled at mobilizing operations, product, and support leaders around unified service standards.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> End-to-End Journey Maps \xB7 Closed-Loop VoC Programs \xB7 Service Recovery Blueprints \xB7 NPS &amp; Deflection ROI</p><h3>What Success Looks Like</h3><p>Success means lifting NPS/CSAT scores measurably, lowering repeat support contact rates, and strengthening customer renewal loyalty.</p>",
      datePosted: "2026-10-25T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "CONTRACT",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 11e4,
          maxValue: 25e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Journey Mapping, Voice-of-Customer (VoC), Service Blueprints & NPS Lift",
      metaDescription: "Remote Customer Experience Consultant ($110k\u2013$250k/yr) redesigning omnichannel customer journeys, VoC programs, service blueprints and NPS retention.",
      seoTitleSuffix: "Journey Mapping & VoC"
    },
    {
      slug: "Supply-Chain-Optimization-Expert",
      title: "Supply Chain Optimization Expert",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Supply-Chain-Optimization-Expert",
      description: "<p>As Supply Chain Optimization Expert, you help global enterprises balance inventory capital efficiency, fulfillment speed, and multi-tier supplier resilience. You optimize Sales &amp; Operations Planning (S&amp;OP), safety-stock algorithms, carrier/lane economics, and single-source supply risk.</p><p>Leveraging ERP telemetry and quantitative network modeling, you eliminate costly stockouts and working-capital tie-ups across international procurement and logistics networks.</p><h3>Key Responsibilities</h3><ul><li>Redesign monthly S&amp;OP demand-supply balancing cadences incorporating statistical demand forecasting, lead-time variability, and supplier capacity.</li><li>Optimize multi-echelon safety stock, reorder points, and SKU rationalization\u2014freeing trapped working capital without hurting OTIF fulfillment.</li><li>Analyze freight, customs, and 3PL lane spend to consolidate carriers, re-route bottlenecks, and build dual-sourcing contingency buffers.</li><li>Implement live supply-chain control-tower KPIs tracking On-Time In-Full (OTIF), cash-to-cash cycle, and supplier defect rates.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Management, Economics, Engineering, Information Systems, Data/Analytics, Law or another discipline relevant to the consulting specialty is preferred; HND/OND or professional qualifications plus strong consulting experience may be considered.</li><li>6+ years in supply chain strategy consulting, global S&amp;OP planning, or network/inventory optimization.</li><li>Strong quantitative command of inventory optimization math, ERP/WMS/TMS workflows (SAP/NetSuite/Kinaxis), and SQL/Python/Excel solver modeling.</li><li>APICS CSCP / CPIM credential or proven international multi-node logistics turnaround track record preferred.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> S&amp;OP Cadence Redesign \xB7 Safety-Stock Optimization \xB7 3PL &amp; Carrier Economics \xB7 Supplier Dual-Sourcing Plans</p><h3>What Success Looks Like</h3><p>Success means raising OTIF fulfillment above 98% while freeing 15\u201325% of excess working capital tied up in suboptimal inventory.</p>",
      datePosted: "2026-10-15T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "CONTRACT",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 11e4,
          maxValue: 25e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "S&OP Forecasting, Inventory Modeling, Procurement Flows & Logistics Resilience",
      metaDescription: "Remote Supply Chain Optimization Expert ($110k\u2013$250k/yr) optimizing S&OP demand planning, safety-stock modeling, freight routing and supplier risk.",
      seoTitleSuffix: "S&OP, Inventory & Logistics"
    },
    {
      slug: "Senior-Data-Privacy-Consultant",
      title: "Senior Data Privacy Consultant",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Data-Privacy-Consultant",
      description: "<p>As Senior Data Privacy Consultant, you architect practical privacy governance programs helping global organizations comply with GDPR, UK GDPR, CCPA/CPRA, LGPD, and international transfer frameworks without stalling product velocity. You turn statutory privacy obligations into repeatable engineering and operational workflows.</p><p>Working closely with Legal, InfoSec, Product, and HR, you lead Data Protection Impact Assessments (DPIAs), maintain Records of Processing Activities (RoPA), and streamline Data Subject Access Request (DSAR) automation.</p><h3>Key Responsibilities</h3><ul><li>Maintain enterprise Records of Processing Activities (RoPA), data-flow lineage maps, and retention/deletion schedules across cloud and SaaS systems.</li><li>Conduct thorough Data Protection Impact Assessments (DPIAs) and AI-privacy reviews embedding Privacy-by-Design into new features early.</li><li>Review international cross-border data transfer mechanisms (SCCs, UK IDTA, DPF) and vendor Data Processing Agreements (DPAs).</li><li>Build automated DSAR fulfillment playbooks, consent/cookie governance controls, and breach-notification readiness drills.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Management, Economics, Engineering, Information Systems, Data/Analytics, Law or another discipline relevant to the consulting specialty is preferred; HND/OND or professional qualifications plus strong consulting experience may be considered.</li><li>5+ years in global data privacy consulting, privacy operations, or privacy engineering across US/EU/APAC regimes.</li><li>Deep practical command of GDPR, CCPA/CPRA, data mapping platforms (OneTrust/TrustArc), and cloud data retention architectures.</li><li>IAPP certifications (CIPP/E, CIPP/US, CIPM, or CIPT) strongly valued.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> RoPA &amp; Data Lineage Maps \xB7 DPIA &amp; AI Privacy Reviews \xB7 SCC &amp; Vendor DPA Audits \xB7 Automated DSAR Playbooks</p><h3>What Success Looks Like</h3><p>Success means achieving audit-ready global privacy compliance, 100% on-time DSAR SLA closure, and frictionless privacy sign-offs across product teams.</p>",
      datePosted: "2026-10-05T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "CONTRACT",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 11e4,
          maxValue: 25e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "GDPR/CCPA Governance, DPIA Assessments, RoPA Mapping & Cross-Border Transfers",
      metaDescription: "Remote Senior Data Privacy Consultant ($110k\u2013$250k/yr) leading GDPR/UK GDPR/CCPA programs, DPIAs, SCC transfers and privacy-by-design controls.",
      seoTitleSuffix: "GDPR, CCPA & Privacy Ops"
    },
    {
      slug: "Senior-Account-Manager",
      title: "Senior Account Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Account-Manager",
      description: "<p>As Senior Account Manager, you own post-sale commercial stewardship, renewal certainty, and net expansion across a portfolio of strategic enterprise and mid-market accounts. You deepen executive relationships, prove ongoing business ROI, and uncover multi-department upsell and cross-sell opportunities.</p><p>Collaborating tightly with Customer Success, Solutions Delivery, and Finance, you forecast renewal/expansion ARR accurately and convert satisfied clients into long-term multi-year advocates.</p><h3>Key Responsibilities</h3><ul><li>Own an assigned commercial account portfolio\u2014driving 95%+ gross renewal retention and meeting quarterly net expansion and upsell quotas.</li><li>Prepare and co-lead structured Quarterly Business Reviews (QBRs) showcasing quantified ROI, utilization wins, and next-quarter growth roadmaps.</li><li>Spot expansion whitespace across client divisions early, structuring tailored proposals, scope addendums, and multi-year contract renewals.</li><li>Coordinate proactively with delivery and support teams to resolve commercial blockers well before 90-day renewal negotiation windows.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Marketing, Communications, Sales, Economics, Management or a related discipline is preferred; HND/OND or equivalent professional qualifications may be considered with substantial client-facing or commercial experience.</li><li>5+ years carrying B2B post-sale renewal and expansion quotas ($1M\u2013$5M+ book of business) in SaaS, staffing, or enterprise services.</li><li>Sharp executive presentation, commercial contract negotiation, and Salesforce/HubSpot renewal pipeline forecasting discipline.</li><li>Client-obsessed relationship builder balancing trusted advisory credibility with confident commercial closing.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Book Retention &amp; Expansion \xB7 Executive ROI QBR Decks \xB7 Multi-Year Renewal Deals \xB7 Account Whitespace Plans</p><h3>What Success Looks Like</h3><p>Success means exceeding 110%+ Net Revenue Retention across your portfolio with predictable, zero-surprise renewal forecasting.</p>",
      datePosted: "2026-10-10T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 85e3,
          maxValue: 18e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Post-Sale Account Growth, Multi-Year Renewals, Upsell Strategy & Executive QBRs",
      metaDescription: "Remote Senior Account Manager ($85k\u2013$180k/yr + commission) managing enterprise client renewals, multi-year expansion and executive QBR relationships.",
      seoTitleSuffix: "Account Growth & Renewals"
    },
    {
      slug: "Customer-Success-Director",
      title: "Customer Success Director",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Customer-Success-Director",
      description: "<p>As Customer Success Director, you lead Zenith Global Innovation\u2019s post-sale customer retention architecture, onboarding velocity, and international Customer Success team operations. You partner directly with enterprise clients and distributed CSM leads across North America, Europe, and APAC to maximize time-to-value, adoption depth, and long-term Net Revenue Retention (NRR).</p><p>You replace reactive account firefighting with automated customer health-scoring telemetry, standardized onboarding and QBR playbooks, and clear escalation paths linking Customer Voice directly into Product and Delivery.</p><h3>Key Responsibilities</h3><ul><li>Lead, coach, and scale a distributed Customer Success team covering enterprise, mid-market, and scaled digital onboarding cohorts across time zones.</li><li>Architect predictive customer health scores combining product usage, SLA satisfaction, executive sponsor engagement, and renewal-risk signals.</li><li>Standardize Day-1 to Day-90 onboarding playbooks, executive QBR templates, and churn-mitigation intervention sprints across all client tiers.</li><li>Partner with Sales, Operations, and Product leadership to forecast quarterly GRR/NRR within \xB13% and turn client outcomes into expansion triggers.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Marketing, Communications, Sales, Economics, Management or a related discipline is preferred; HND/OND or equivalent professional qualifications may be considered with substantial client-facing or commercial experience.</li><li>6+ years leading Customer Success organizations in B2B SaaS, international staffing, or enterprise consulting with direct NRR/GRR accountability.</li><li>Hands-on mastery of CS platforms (Gainsight/ChurnZero/HubSpot), customer lifecycle segmentation, and remote team coaching.</li><li>Executive presence able to step into high-stakes client escalations calmly and align senior stakeholders around measurable value.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> GRR / NRR Forecasting \xB7 Predictive Health Scoring \xB7 90-Day Onboarding Playbooks \xB7 Global CSM Coaching</p><h3>What Success Looks Like</h3><p>Success means cutting onboarding time-to-value by 30%+, lifting Gross and Net Revenue Retention consistently, and building a disciplined, proactive CS org.</p>",
      datePosted: "2026-11-14T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 85e3,
          maxValue: 18e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "SaaS/Enterprise Net Revenue Retention (NRR), Onboarding Playbooks & Global CS Leadership",
      metaDescription: "Remote Customer Success Director ($85k\u2013$180k/yr + commission) scaling global CS teams, onboarding playbooks, health scoring and Net Revenue Retention.",
      seoTitleSuffix: "NRR, Retention & Global CS"
    },
    {
      slug: "Senior-Sales-Strategist",
      title: "Senior Sales Strategist",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Sales-Strategist",
      description: "<p>As Senior Sales Strategist, you sharpen how commercial teams win complex B2B deals\u2014designing repeatable MEDDPICC/consultative qualification frameworks, competitive battlecards, territory segmentation models, and tailored executive deal strategies.</p><p>Working directly alongside Account Executives, VP of Business Development, and Revenue Operations, you diagnose where deals stall by stage and coach reps on high-leverage multi-threading and value-based pricing.</p><h3>Key Responsibilities</h3><ul><li>Author standardized sales playbooks covering discovery frameworks, MEDDPICC qualification gates, multi-threading plans, and executive Mutual Action Plans.</li><li>Lead strategic deal reviews and win/loss analyses across flagship opportunities, sharpening competitive battlecards and objection-handling guides.</li><li>Partner with Marketing and SDR teams on ideal customer profile (ICP) messaging sequences tailored by industry vertical and buyer persona.</li><li>Analyze stage-to-stage conversion velocity and average sales cycle length to remove late-stage procurement and pricing bottlenecks.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Marketing, Communications, Sales, Economics, Management or a related discipline is preferred; HND/OND or equivalent professional qualifications may be considered with substantial client-facing or commercial experience.</li><li>5+ years in complex enterprise B2B sales, sales strategy, or revenue enablement carrying direct revenue or win-rate impact.</li><li>Deep fluency in MEDDPICC/Challenger methodologies, CRM funnel diagnostics, and commercial deal structuring.</li><li>Analytical coach who turns real call recordings and loss patterns into crisp, immediately usable field plays.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> MEDDPICC Field Playbooks \xB7 Competitive Battlecards \xB7 Win / Loss Diagnostics \xB7 Deal Desk Strategy Reviews</p><h3>What Success Looks Like</h3><p>Success means lifting late-stage opportunity win rates by 5\u201310+ points and shortening enterprise deal cycles across remote sales pods.</p>",
      datePosted: "2026-11-04T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 85e3,
          maxValue: 18e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Enterprise Sales Playbooks, Deal Desk Coaching, Territory Design & Win-Rate Optimization",
      metaDescription: "Remote Senior Sales Strategist ($85k\u2013$180k/yr + commission) building MEDDPICC sales playbooks, territory segmentation, deal strategies and win-rate lift.",
      seoTitleSuffix: "GTM Playbooks & Enterprise Sales"
    },
    {
      slug: "Key-Account-Manager",
      title: "Key Account Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Key-Account-Manager",
      description: "<p>As Key Account Manager, you act as the primary strategic partner for Zenith\u2019s highest-value flagship enterprise accounts\u2014handling complex multi-department relationships where service precision, executive alignment, and proactive governance are non-negotiable.</p><p>You craft individualized annual Joint Account Plans aligning Zenith\u2019s staffing and consulting capacity with each client\u2019s multi-quarter hiring, technology, and operational expansion priorities.</p><h3>Key Responsibilities</h3><ul><li>Develop comprehensive Joint Account Plans mapping C-level sponsors, regional buying centers, contractual SLAs, and annual expansion targets.</li><li>Orchestrate cross-functional delivery pods (Recruiting, Ops, Finance, Legal) ensuring flagship accounts receive white-glove turnaround and reporting.</li><li>Lead monthly operational cadence check-ins and semi-annual executive sponsor summits protecting multi-year retention and NPS.</li><li>Identify emerging regional or functional needs early to position Zenith proactively ahead of competitive RFPs.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Marketing, Communications, Sales, Economics, Management or a related discipline is preferred; HND/OND or equivalent professional qualifications may be considered with substantial client-facing or commercial experience.</li><li>5+ years managing named Fortune-1000 or high-value enterprise key accounts across international markets.</li><li>Proven mastery of strategic account planning, executive stakeholder diplomacy, and custom SLA governance.</li><li>Composed, ultra-responsive commercial operator trusted by senior client procurement and business-unit heads alike.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Joint Annual Account Plans \xB7 Executive Sponsor Alignment \xB7 White-Glove SLA Governance \xB7 RFP Pre-Emption &amp; Growth</p><h3>What Success Looks Like</h3><p>Success means preserving near-100% flagship account retention while growing multi-region wallet share year over year.</p>",
      datePosted: "2026-10-25T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 85e3,
          maxValue: 18e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Flagship Strategic Accounts, Multi-Stakeholder Mapping, SLAs & Executive Alignment",
      metaDescription: "Remote Key Account Manager ($85k\u2013$180k/yr + commission) leading flagship enterprise accounts, stakeholder alignment, custom SLAs and long-term growth.",
      seoTitleSuffix: "Strategic Key Accounts"
    },
    {
      slug: "Client-Relationship-Manager",
      title: "Client Relationship Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Client-Relationship-Manager",
      description: "<p>As Client Relationship Manager, you cultivate durable, high-trust client partnerships across day-to-day remote service delivery\u2014ensuring every client feels heard, informed, and consistently supported from initial kickoff through ongoing milestones.</p><p>You manage structured check-in cadences, resolve service hiccups swiftly before they escalate, and gather actionable client feedback that strengthens long-term satisfaction and referral advocacy.</p><h3>Key Responsibilities</h3><ul><li>Manage smooth client kickoffs, expectation alignment, communication cadences, and regular relationship health check-ins across an active portfolio.</li><li>Serve as responsive first escalation point\u2014coordinating quickly with internal delivery specialists to close service gaps within SLA targets.</li><li>Track client sentiment, CSAT feedback, and contract renewal milestones cleanly inside CRM systems.</li><li>Nurture client advocacy\u2014converting delighted partners into case studies, testimonials, and warm peer referrals.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Marketing, Communications, Sales, Economics, Management or a related discipline is preferred; HND/OND or equivalent professional qualifications may be considered with substantial client-facing or commercial experience.</li><li>4+ years in B2B client relationship management, agency client services, or consultative account support.</li><li>Exceptional written/verbal diplomacy, active listening, and calm ownership during urgent client inquiries.</li><li>Organized CRM hygiene managing concurrent client check-ins and action items reliably across time zones.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Seamless Client Kickoffs \xB7 Rapid Issue Resolution \xB7 CSAT &amp; Sentiment Tracking \xB7 Referral &amp; Advocacy Growth</p><h3>What Success Looks Like</h3><p>Success means sustaining top-quartile CSAT scores across your portfolio with zero silent churn risks.</p>",
      datePosted: "2026-10-15T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 85e3,
          maxValue: 18e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Client Onboarding Satisfaction, Issue Resolution, Feedback Loops & Retention Care",
      metaDescription: "Remote Client Relationship Manager ($85k\u2013$180k/yr + commission) nurturing ongoing client partnerships, service quality reviews and retention care.",
      seoTitleSuffix: "Client Onboarding & Retention"
    },
    {
      slug: "Senior-Business-Development-Manager",
      title: "Senior Business Development Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Business-Development-Manager",
      description: "<p>As Senior Business Development Manager, you build net-new commercial pipeline from targeted outbound prospecting, warm partner introductions, and inbound enterprise qualification\u2014guiding prospects cleanly from initial discovery call through tailored commercial proposals.</p><p>Working closely with VP of Business Development and Delivery Solutions leads, you turn complex client hiring and operational pain points into scoped, profitable new engagements.</p><h3>Key Responsibilities</h3><ul><li>Execute disciplined multi-channel outbound campaigns targeting high-fit decision-makers across North America, EMEA, and APAC.</li><li>Run consultative discovery calls diagnosing client staffing capacity gaps, transformation bottlenecks, budget timing, and buying committees.</li><li>Draft persuasive commercial proposals, pricing options, and capability pitches alongside Solutions and Delivery leadership.</li><li>Maintain accurate CRM activity tracking, stage conversion hygiene, and weekly pipeline commitments.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Marketing, Communications, Sales, Economics, Management or a related discipline is preferred; HND/OND or equivalent professional qualifications may be considered with substantial client-facing or commercial experience.</li><li>4+ years closing or originating B2B enterprise solutions, remote staffing, SaaS, or professional consulting deals.</li><li>High-grit outbound cadence discipline paired with articulate consultative discovery and proposal writing.</li><li>Strong CRM proficiency (HubSpot/Salesforce, Apollo/LinkedIn Sales Navigator) and goal-driven autonomy.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Qualified Pipeline Origination \xB7 Consultative Discovery Calls \xB7 Custom Commercial Proposals \xB7 Net-New Logo Closings</p><h3>What Success Looks Like</h3><p>Success means hitting quarterly SQL origination and new-logo bookings targets consistently with healthy deal margins.</p>",
      datePosted: "2026-10-20T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 85e3,
          maxValue: 18e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Outbound B2B Prospecting, Pipeline Origination, Enterprise Proposals & Partnerships",
      metaDescription: "Remote Senior Business Development Manager ($85k\u2013$180k/yr + commission) originating enterprise B2B pipeline, pitches, proposals and net-new revenue.",
      seoTitleSuffix: "Outbound Pipeline & Proposals"
    },
    {
      slug: "Sales-Operations-Lead",
      title: "Sales Operations Lead",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Sales-Operations-Lead",
      description: "<p>As Sales Operations Lead, you engineer the systems, data hygiene, forecasting cadences, and incentive mechanics powering global commercial teams. You give sales and marketing leadership crystal-clear visibility into pipeline coverage, stage conversion rates, rep productivity, and quota attainment.</p><p>Bridging HubSpot/Salesforce administration, Finance commission alignment, and BI reporting, you eliminate manual CRM data entry and standardize how revenue metrics are calculated company-wide.</p><h3>Key Responsibilities</h3><ul><li>Administer and optimize CRM architecture (objects, validation rules, stage gates, CPQ quoting, and automated enrichment workflows).</li><li>Run weekly pipeline hygiene and weighted commit/upside forecasting cadences with commercial leadership.</li><li>Design balanced territory assignments, annual quota models, and auditable commission payout calculators with Finance.</li><li>Build RevOps funnel dashboards analyzing lead response SLA, win rates by source, CAC payback, and rep ramp velocity.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Marketing, Communications, Sales, Economics, Management or a related discipline is preferred; HND/OND or equivalent professional qualifications may be considered with substantial client-facing or commercial experience.</li><li>5+ years in Sales Operations or Revenue Operations (RevOps) inside B2B SaaS, staffing, or enterprise consulting firms.</li><li>Hands-on mastery of Salesforce or HubSpot administration, SQL/BI reporting, territory/quota modeling, and GTM tool integration.</li><li>Analytical precision combined with practical empathy for frontline sales workflow speed.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Clean CRM &amp; CPQ Workflows \xB7 Weighted Revenue Forecasts \xB7 Quota &amp; Commission Models \xB7 GTM Funnel Telemetry</p><h3>What Success Looks Like</h3><p>Success means forecasting quarterly bookings within \xB15%, automating manual CRM friction, and equipping commercial leaders with live bottleneck clarity.</p>",
      datePosted: "2026-10-10T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 85e3,
          maxValue: 18e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "CRM Architecture, Pipeline Forecasting, Commission Ops & Revenue Analytics",
      metaDescription: "Remote Sales Operations Lead ($85k\u2013$180k/yr + commission) managing CRM architecture, territory quotas, pipeline forecasting and RevOps automation.",
      seoTitleSuffix: "RevOps, CRM & Forecasting"
    },
    {
      slug: "Senior-Research-Analyst",
      title: "Senior Research Analyst",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Research-Analyst",
      description: "<p>As Senior Research Analyst, you deliver rigorous primary and secondary market research\u2014turning complex industry filings, labor compensation datasets, competitor movements, and structured expert interviews into crisp strategic briefings.</p><p>Supporting Executive Strategy, Marketing Thought Leadership, and Client Advisory pods, you uncover non-obvious market shifts backed by verifiable methodology and clean data visualization.</p><h3>Key Responsibilities</h3><ul><li>Design primary survey studies and structured qualitative interview guides exploring remote work economics, hiring demand, and sector benchmarks.</li><li>Conduct exhaustive secondary research across industry databases, regulatory filings, and competitive product/pricing landscapes.</li><li>Clean, synthesize, and visualize large research datasets into executive-ready whitepapers, market-entry reports, and board slides.</li><li>Maintain live competitive intelligence trackers alerting commercial and product teams to emerging rival positioning or M&amp;A moves.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND or equivalent professional qualification in the discipline most relevant to the position is preferred. For specialized roles, relevant postgraduate study, professional certification or a recognized industry qualification may strengthen an application.</li><li>5+ years in market intelligence, strategic consulting research, equity/macro research, or B2B industry analyst roles.</li><li>Strong quantitative synthesis (Excel/SQL/Python or R survey weighting) alongside concise, publication-grade executive writing.</li><li>Intellectual curiosity balanced with strict source-verification rigor.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Primary Market Surveys \xB7 Competitive Pricing Matrices \xB7 Published Research Briefs \xB7 Executive Intelligence Decks</p><h3>What Success Looks Like</h3><p>Success means anchoring company and client decisions in authoritative, citation-backed market intelligence that sharpens commercial positioning.</p>",
      datePosted: "2026-11-14T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 19e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Market Intelligence, Primary/Secondary Research, Competitive Benchmarks & Briefings",
      metaDescription: "Remote Senior Research Analyst ($95k\u2013$190k/yr) producing primary market intelligence, salary benchmarks, competitor audits and executive briefings.",
      seoTitleSuffix: "Market Intelligence & Insights"
    },
    {
      slug: "Corporate-Trainer",
      title: "Corporate Trainer",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Corporate-Trainer",
      description: "<p>As Corporate Trainer, you facilitate high-energy virtual training cohorts, technical/process onboarding bootcamps, and communication/leadership workshops for internal teams and enterprise client personnel across global time zones.</p><p>Going well beyond passive slide reading, you run scenario role-plays, live tool labs, and post-session skill assessments that measurably elevate participant confidence and on-the-job execution.</p><h3>Key Responsibilities</h3><ul><li>Deliver engaging live-virtual workshops and multi-day onboarding bootcamps tailored to diverse international audiences.</li><li>Customize facilitator guides, participant workbooks, hands-on simulation exercises, and recorded async micro-refreshers.</li><li>Conduct practical role-play evaluations and post-training reinforcement check-ins confirming real workplace skill transfer.</li><li>Analyze participant feedback scores and manager performance outcomes to refine curriculum relevance continually.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND or equivalent professional qualification in the discipline most relevant to the position is preferred. For specialized roles, relevant postgraduate study, professional certification or a recognized industry qualification may strengthen an application.</li><li>5+ years facilitating corporate workshops, enterprise software/process enablement, or leadership training in virtual environments.</li><li>Commanding virtual classroom facilitation style adept at keeping distributed participants actively engaged.</li><li>Clear instructional organization paired with cross-cultural sensitivity across US, UK, EMEA, and APAC cohorts.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Interactive Virtual Cohorts \xB7 Hands-On Simulation Labs \xB7 Facilitator &amp; Learner Guides \xB7 Skill Transfer Evaluations</p><h3>What Success Looks Like</h3><p>Success means sustaining 4.8+/5.0 participant engagement scores while accelerating measurable post-training job proficiency.</p>",
      datePosted: "2026-11-04T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 19e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Live Virtual Workshops, Curriculum Facilitation, Sales/Tech Upskilling & Coaching",
      metaDescription: "Remote Corporate Trainer ($95k\u2013$190k/yr) delivering interactive virtual training cohorts, client enablement workshops and measurable skill coaching.",
      seoTitleSuffix: "Virtual Facilitation & Training"
    },
    {
      slug: "Senior-Legal-Counsel",
      title: "Senior Legal Counsel",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Legal-Counsel",
      description: "<p>As Senior Legal Counsel, you serve as a responsive, business-minded legal advisor negotiating commercial client Master Services Agreements (MSAs), Data Processing Addendums (DPAs), vendor contracts, and cross-border remote engagement frameworks.</p><p>You balance rigorous risk protection\u2014IP ownership, indemnification, limitation of liability, and jurisdictional compliance\u2014with pragmatic commercial speed so enterprise deals close smoothly.</p><h3>Key Responsibilities</h3><ul><li>Draft, redline, and negotiate enterprise MSAs, SOWs, NDAs, partner alliances, and vendor SaaS agreements from intake to execution.</li><li>Advise Business Development and Operations teams on contract liability caps, IP assignment clauses, SLA remedies, and dispute governance.</li><li>Partner with HR and Compliance on international contractor vs. EOR agreements, IP invention protection, and multi-country labor rules.</li><li>Maintain standardized legal playbook templates, clause fallback libraries, and external specialist counsel coordination.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND or equivalent professional qualification in the discipline most relevant to the position is preferred. For specialized roles, relevant postgraduate study, professional certification or a recognized industry qualification may strengthen an application.</li><li>LLB/JD qualification and bar/practicing admission in a recognized jurisdiction with 5+ years in corporate commercial legal practice.</li><li>Deep experience negotiating B2B technology, SaaS, or global staffing/consulting MSAs and GDPR/privacy DPAs.</li><li>Pragmatic commercial counsel who unblocks deals swiftly through clear risk-tiered fallbacks.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Enterprise MSA / SOW Redlines \xB7 Contract Fallback Playbooks \xB7 DPAs &amp; IP Assignment Terms \xB7 Cross-Border Legal Advisory</p><h3>What Success Looks Like</h3><p>Success means slashing average contract negotiation turnaround time while protecting Zenith and client interests against uncapped liability.</p>",
      datePosted: "2026-10-25T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 19e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Commercial MSAs/SOWs, Cross-Border Employment Law, IP Protection & Risk Advisory",
      metaDescription: "Remote Senior Legal Counsel ($95k\u2013$190k/yr) drafting MSAs, SOWs, DPAs, international contractor agreements and advising on corporate commercial risk.",
      seoTitleSuffix: "Commercial Contracts & Law"
    },
    {
      slug: "Senior-Procurement-Specialist",
      title: "Senior Procurement Specialist",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Procurement-Specialist",
      description: "<p>As Senior Procurement Specialist, you manage end-to-end vendor sourcing, competitive RFP bidding, SaaS license consolidation, and supplier contract negotiation across global technology, marketing, and operational spend categories.</p><p>Partnering closely with Finance, Legal, and InfoSec, you stretch every dollar of third-party spend while ensuring vendors pass security, privacy, and SLA resilience checks before onboarding.</p><h3>Key Responsibilities</h3><ul><li>Lead competitive RFP processes, supplier benchmarking, and multi-year commercial rate/volume negotiations across SaaS and service vendors.</li><li>Audit upcoming vendor renewals proactively (90 days ahead), eliminating redundant tool seats and unfavorable auto-renewal clauses.</li><li>Coordinate third-party vendor onboarding workflows with Legal (DPAs), Security (SOC 2 review), and Accounts Payable.</li><li>Track realized cost avoidance, negotiated savings against budget, and quarterly supplier SLA performance scorecards.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND or equivalent professional qualification in the discipline most relevant to the position is preferred. For specialized roles, relevant postgraduate study, professional certification or a recognized industry qualification may strengthen an application.</li><li>5+ years in corporate procurement, indirect/SaaS strategic sourcing, or vendor management.</li><li>Strong commercial negotiation command covering enterprise SaaS pricing models, SLAs, and renewal leverage.</li><li>Organized stakeholder partner keeping internal budget owners supported without bureaucratic bottlenecks.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Competitive Vendor RFPs \xB7 SaaS Renewal Savings \xB7 Vendor Intake Governance \xB7 Supplier SLA Scorecards</p><h3>What Success Looks Like</h3><p>Success means capturing 12\u201320% hard savings on managed renewals while tightening vendor security and contractual protections.</p>",
      datePosted: "2026-10-30T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 19e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Strategic Sourcing, Vendor RFPs, SaaS Spend Negotiation & Supplier SLA Control",
      metaDescription: "Remote Senior Procurement Specialist ($95k\u2013$190k/yr) leading strategic vendor sourcing, SaaS contract renewals, RFP evaluations and cost savings.",
      seoTitleSuffix: "Strategic Sourcing & Vendor Ops"
    },
    {
      slug: "Quality-Assurance-Lead",
      title: "Quality Assurance Lead",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Quality-Assurance-Lead",
      description: "<p>As Quality Assurance (QA) Lead, you safeguard software and operational release quality across web applications, APIs, and integrations\u2014shifting teams from late manual bug-hunting to fast, automated continuous verification.</p><p>You design comprehensive test strategies spanning Playwright/Cypress end-to-end suites, API contract tests, cross-browser/mobile accessibility checks, and clear CI/CD release-gate sign-offs.</p><h3>Key Responsibilities</h3><ul><li>Own company-wide QA strategy, test-pyramid balance (unit, API integration, Playwright E2E), and regression coverage across core user journeys.</li><li>Build and maintain stable automated UI/API test suites integrated directly into GitHub Actions / CI pipelines blocking breaking merges.</li><li>Coordinate structured exploratory testing, mobile/iOS/Android viewport verification, and bug triage prioritization ahead of major releases.</li><li>Track escaped-defect rates, flaky-test quarantine health, and mean-time-to-reproduce metrics alongside Engineering Leads.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND or equivalent professional qualification in the discipline most relevant to the position is preferred. For specialized roles, relevant postgraduate study, professional certification or a recognized industry qualification may strengthen an application.</li><li>5+ years in Software QA Engineering / SDET leadership across modern React web apps and REST/GraphQL APIs.</li><li>Strong hands-on scripting with Playwright, Cypress, or Selenium in TypeScript/JavaScript/Python alongside Postman/API test automation.</li><li>Detail-first quality advocate who catches edge cases early without slowing healthy release velocity.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Playwright / API Test Suites \xB7 CI/CD Release Quality Gates \xB7 Cross-Device &amp; Mobile QA \xB7 Escaped-Defect Telemetry</p><h3>What Success Looks Like</h3><p>Success means reducing production regressions by 70%+ while keeping automated CI test feedback under 10 minutes.</p>",
      datePosted: "2026-10-20T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 19e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "QA Automation Strategy, Playwright/Cypress Suites, Release Gates & Defect Prevention",
      metaDescription: "Remote Quality Assurance Lead ($95k\u2013$190k/yr) architecting automated E2E/API testing, CI release gates, exploratory QA and zero-regression launches.",
      seoTitleSuffix: "QA Automation & Release Quality"
    },
    {
      slug: "Senior-Compliance-Auditor",
      title: "Senior Compliance Auditor",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Compliance-Auditor",
      description: "<p>As Senior Compliance Auditor, you independently test the design and operating effectiveness of financial, IT security, operational, and privacy controls across global business units. Your objective evidence testing ensures Zenith and clients pass external audits seamlessly.</p><p>You prepare audit scopes, inspect system logs and access samples, document objective exceptions, and verify Corrective Action Plans (CAPs) through closure.</p><h3>Key Responsibilities</h3><ul><li>Plan and execute risk-based internal audits covering access controls, change management, financial approvals, and candidate privacy workflows.</li><li>Conduct rigorous population sampling and evidence testing aligned to SOC 2 Type II, ISO 27001, and internal policy controls.</li><li>Author clear audit findings reports classifying control gaps by severity and partnering with control owners on practical Corrective Action Plans.</li><li>Verify remediation evidence cleanly ahead of external CPA/registrar audit windows to ensure zero repeat exceptions.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND or equivalent professional qualification in the discipline most relevant to the position is preferred. For specialized roles, relevant postgraduate study, professional certification or a recognized industry qualification may strengthen an application.</li><li>5+ years in IT/compliance auditing, Big 4 assurance/risk advisory, or corporate internal audit.</li><li>Deep familiarity with SOC 2 Trust Services Criteria, ISO 27001 controls, SOX/internal control sampling methodology, and GRC tooling.</li><li>CISA, CIA, or CPA credential strongly valued alongside objective, analytical documentation clarity.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Risk-Based Audit Plans \xB7 Control Evidence Workpapers \xB7 Clear Exception Reports \xB7 Verified CAP Remediation</p><h3>What Success Looks Like</h3><p>Success means delivering clean, unqualified external audit outcomes with verified, sustainable control fixes across all departments.</p>",
      datePosted: "2026-10-10T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 19e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Independent Control Testing, SOC 2 / ISO 27001 Audits, Evidence Sampling & Remediation",
      metaDescription: "Remote Senior Compliance Auditor ($95k\u2013$190k/yr) executing independent SOC 2/ISO/internal control testing, evidence sampling and CAP remediation.",
      seoTitleSuffix: "Internal Audit & SOC 2 Testing"
    },
    {
      slug: "Corporate-Communications-Manager",
      title: "Corporate Communications Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Corporate-Communications-Manager",
      description: "<p>As Corporate Communications Manager, you craft high-trust internal and external communications reflecting Zenith\u2019s global voice\u2014spanning executive announcements, accreditation milestones, press briefings, crisis readiness, and company-wide town halls.</p><p>You partner closely with C-suite leaders, HR, and Legal to ensure sensitive news, market launches, and stakeholder updates land with clarity, consistency, and credibility across regions.</p><h3>Key Responsibilities</h3><ul><li>Draft executive memos, company-wide policy updates, press releases, and partner/accreditation announcements aligned to corporate voice.</li><li>Manage media/PR inquiries, contributed executive bylines, and external reputation messaging across business and tech trade press.</li><li>Build proactive crisis and incident-communications playbooks with pre-approved holding statements and rapid executive sign-off paths.</li><li>Organize quarterly all-hands communications toolkits keeping distributed teams across North America, Europe, and APAC aligned.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND or equivalent professional qualification in the discipline most relevant to the position is preferred. For specialized roles, relevant postgraduate study, professional certification or a recognized industry qualification may strengthen an application.</li><li>5+ years in corporate communications, PR agency leadership, or executive communications inside international enterprises.</li><li>Impeccable editorial craft, nuance under high-stakes reputational pressure, and experience prepping C-suite spokespersons.</li><li>Proactive cross-functional coordinator connecting HR, Legal, and Brand messaging seamlessly.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Executive &amp; All-Hands Comms \xB7 Press Releases &amp; Bylines \xB7 Crisis Playbook Templates \xB7 Stakeholder Messaging Alignment</p><h3>What Success Looks Like</h3><p>Success means preserving high internal alignment and earning credible, consistent external brand narrative across key business markets.</p>",
      datePosted: "2026-11-14T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 19e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Executive Messaging, Press/PR Governance, Internal Comms & Reputation Management",
      metaDescription: "Remote Corporate Communications Manager ($95k\u2013$190k/yr) leading press releases, executive announcements, crisis comms and internal company updates.",
      seoTitleSuffix: "PR, Executive & Internal Comms"
    },
    {
      slug: "Senior-Product-Manager",
      title: "Senior Product Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Senior-Product-Manager",
      description: "<p>As Senior Product Manager, you own end-to-end discovery, specification, launch, and iteration for high-impact digital workflows and enterprise tools. You stay deeply close to user friction, synthesize qualitative and analytics signals, and align Engineering and Design around outcomes that matter.</p><p>You write crisp, edge-case-complete PRDs, make disciplined scope trade-offs during sprints, and measure feature adoption and retention impact after launch.</p><h3>Key Responsibilities</h3><ul><li>Conduct continuous user discovery, support-ticket mining, and funnel analytics to prioritize the highest-leverage roadmap problems.</li><li>Author crisp PRDs, user flows, and prioritized Jira backlogs clarifying scope, success metrics, and non-functional constraints.</li><li>Lead agile product-engineering-design triads daily to ship reliable increments cleanly on schedule without thrash.</li><li>Track feature adoption cohorts, activation lift, and user feedback post-release\u2014iterating or sunsetting capabilities based on evidence.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND or equivalent professional qualification in the discipline most relevant to the position is preferred. For specialized roles, relevant postgraduate study, professional certification or a recognized industry qualification may strengthen an application.</li><li>5+ years shipping B2B SaaS, marketplace, or enterprise workflow products in remote cross-functional teams.</li><li>Fluent in product analytics (Mixpanel/Amplitude/GA4/SQL), structured discovery habits, and pragmatic engineering collaboration.</li><li>High-ownership product builder obsessed with solving real user problems simply rather than shipping bloated feature checklists.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Validated Discovery Insights \xB7 Crisp PRDs &amp; Sprint Scope \xB7 Cross-Functional Launches \xB7 Feature Adoption Metrics</p><h3>What Success Looks Like</h3><p>Success means shipping high-adoption releases on predictable cadences that visibly move customer activation, retention, and efficiency KPIs.</p>",
      datePosted: "2026-11-04T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 95e3,
          maxValue: 19e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Product Discovery, Roadmap Prioritization, PRDs, Sprint Execution & Feature Adoption",
      metaDescription: "Remote Senior Product Manager ($95k\u2013$190k/yr) owning user discovery, PRDs, sprint prioritization, cross-functional launches and adoption KPIs.",
      seoTitleSuffix: "SaaS Roadmap & Discovery"
    },
    {
      slug: "Virtual-Assistant",
      title: "Virtual Assistant",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Virtual-Assistant",
      description: "<p>As Virtual Assistant, you serve as an organized, proactive remote operational partner handling calendar management, priority inbox triage, travel coordination, document formatting, and CRM/spreadsheet upkeep for busy leaders and distributed teams.</p><p>Thriving in fast-moving international time zones, you protect leadership focus time, prevent scheduling collisions, summarize action items reliably, and keep day-to-day administrative logistics effortless.</p><h3>Key Responsibilities</h3><ul><li>Manage multi-timezone executive calendars\u2014coordinating client calls, internal reviews, focus blocks, and conflict-free rescheduling.</li><li>Triage daily inboxes, flag urgent correspondence, draft courteous routine replies, and track pending follow-up commitments.</li><li>Book international flights, hotels, and ground itineraries cleanly with organized calendar briefs and expense receipt logs.</li><li>Update CRM records, prepare clean Google Workspace / MS Office briefs, and capture crisp meeting notes and next-step owners.</li></ul><h3>Qualifications</h3><ul><li>A minimum of a secondary-school qualification or OND/Certificate is acceptable; an HND, diploma or bachelor's degree in Business Administration, Office Administration, Communications, Management or a related discipline is an advantage.</li><li>2+ years supporting remote executives, founders, or distributed consulting teams as a Virtual or Administrative Assistant.</li><li>Strong command of Google Workspace, Microsoft 365, Zoom/Teams, Calendly, Slack, and CRM data hygiene.</li><li>Dependable written English, high discretion with confidential matters, and meticulous calendar/timezone accuracy.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Conflict-Free Calendars \xB7 Priority Inbox Triage \xB7 Travel &amp; Expense Logs \xB7 Meeting Notes &amp; CRM Hygiene</p><h3>What Success Looks Like</h3><p>Success means reclaiming 10+ hours a week for supported leaders through zero missed deadlines, clean inboxes, and proactive follow-through.</p>",
      datePosted: "2026-11-09T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 65e3,
          maxValue: 95e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Calendar Orchestration, Inbox Triage, Travel Logistics, CRM Updates & Remote Support",
      metaDescription: "Remote Virtual Assistant ($65k\u2013$95k/yr) managing multi-timezone calendars, inbox triage, travel coordination, CRM hygiene and document prep.",
      seoTitleSuffix: "Remote Admin & Scheduling"
    },
    {
      slug: "Executive-Assistant",
      title: "Executive Assistant",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Executive-Assistant",
      description: "<p>As Executive Assistant, you act as a strategic force-multiplier to C-suite executives and senior directors\u2014anticipating bottlenecks weeks ahead, orchestrating complex board/leadership cadences, prepping briefing binders, and handling confidential correspondence with impeccable discretion.</p><p>More than reactive scheduling, you partner seamlessly across department leads to gather monthly reporting inputs, enforce meeting agendas, and keep executive priorities moving smoothly.</p><h3>Key Responsibilities</h3><ul><li>Manage complex, shifting C-suite schedules across US, UK, Singapore, and Toronto time zones, guarding deep strategic work blocks.</li><li>Compile executive briefing packets, board meeting pre-reads, and monthly leadership decks from cross-departmental inputs.</li><li>Draft polished executive communications, coordinate sensitive confidential logistics, and track key leadership action items to completion.</li><li>Arrange multi-city international executive travel, board offsites, and VIP client hospitality end-to-end.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Business Administration, Human Resources, Management, Industrial Relations, Public Administration, Psychology or a related discipline is preferred; HND/OND or an equivalent diploma with relevant experience may be considered for appropriate positions.</li><li>4+ years serving as an Executive Assistant directly supporting C-level executives, VPs, or Managing Partners.</li><li>Exceptional polish in written correspondence, executive slide formatting, confidential judgment, and calm prioritization under shifting deadlines.</li><li>Advanced proficiency across Google Workspace, MS Office Suite, Notion/Asana, Slack, and expense/travel systems.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> C-Suite Calendar Mastery \xB7 Board &amp; Briefing Packets \xB7 Executive Action Tracking \xB7 VIP Travel &amp; Offsite Ops</p><h3>What Success Looks Like</h3><p>Success means enabling executives to walk into every meeting prepared, on time, and confident that every operational follow-up is handled.</p>",
      datePosted: "2026-10-30T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 65e3,
          maxValue: 95e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "C-Suite Gatekeeping, Board Pack Prep, Confidential Ops & Multi-Region Coordination",
      metaDescription: "Remote Executive Assistant ($65k\u2013$95k/yr) providing high-trust C-suite scheduling, board deck assembly, stakeholder comms and confidential ops.",
      seoTitleSuffix: "C-Suite Support & Board Ops"
    },
    {
      slug: "Customer-Service-Representative",
      title: "Customer Service Representative",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Customer-Service-Representative",
      description: "<p>As Customer Service Representative, you deliver warm, accurate, solution-oriented support across email, live chat, and helpdesk channels\u2014helping candidates and clients resolve account, application tracking, billing, and portal questions on the very first touch.</p><p>You balance empathy with crisp troubleshooting, maintain spotless ticket tagging in helpdesk queues, and flag recurring user confusion so FAQ and product teams can fix root causes.</p><h3>Key Responsibilities</h3><ul><li>Respond promptly and empathetically to inbound email and chat inquiries across helpdesk queues while meeting first-response and resolution SLAs.</li><li>Troubleshoot user account, application-status, portal navigation, and routine billing questions accurately without unnecessary escalations.</li><li>Log clean ticket dispositions, tags, and escalation summaries inside CRM/helpdesk software (Zendesk, Intercom, Freshdesk).</li><li>Spot recurring customer friction themes and draft clear macro/knowledge-base improvements lifting self-service deflection.</li></ul><h3>Qualifications</h3><ul><li>A minimum of a secondary-school qualification or OND/Certificate is acceptable; an HND, diploma or bachelor's degree in Business Administration, Office Administration, Communications, Management or a related discipline is an advantage.</li><li>2+ years in remote customer service, SaaS technical/account support, or high-touch client care.</li><li>Clear, warm written communication free of robotic templates, paired with strong active listening and patient de-escalation skill.</li><li>Comfortable juggling helpdesk queues calmly with high accuracy and typing speed.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> First-Contact SLA Resolution \xB7 Top-Quartile CSAT Scores \xB7 Clean CRM Ticket Tagging \xB7 FAQ &amp; Macro Improvements</p><h3>What Success Looks Like</h3><p>Success means achieving &gt;92% CSAT, fast first-response times, and turning confused visitors into confident, satisfied users.</p>",
      datePosted: "2026-10-20T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 65e3,
          maxValue: 95e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Omnichannel Support Tickets, Live Chat/Email Resolution, SLA Care & Knowledge Docs",
      metaDescription: "Remote Customer Service Representative ($65k\u2013$95k/yr) resolving email/chat support tickets accurately within SLA and uplifting CSAT loyalty.",
      seoTitleSuffix: "Omnichannel Ticket Support"
    },
    {
      slug: "Data-Entry-Specialist",
      title: "Data Entry Specialist",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Data-Entry-Specialist",
      description: "<p>As Data Entry Specialist, you maintain clean, verified, audit-ready records across CRM databases, applicant logs, financial spreadsheets, and operational trackers. You spot formatting anomalies, duplicate entries, and missing mandatory fields before dirty data skews reporting.</p><p>Working systematically across standardized validation checklists, you safeguard PII confidentiality while handling high-volume multi-source record digitization smoothly.</p><h3>Key Responsibilities</h3><ul><li>Transcribe, normalize, and enter structured candidate, client, invoice, and catalog records into CRM/ERP databases with &gt;99.5% accuracy.</li><li>Run routine deduplication checks, postal/phone/email format validations, and cross-spreadsheet reconciliation audits.</li><li>Verify supporting source documents against database records and flag incomplete or conflicting entries promptly for correction.</li><li>Organize digital document folders consistently and maintain daily throughput logs against SLA accuracy targets.</li></ul><h3>Qualifications</h3><ul><li>A minimum of a secondary-school qualification or OND/Certificate is acceptable; an HND, diploma or bachelor's degree in Business Administration, Office Administration, Communications, Management or a related discipline is an advantage.</li><li>1\u20133+ years in structured data entry, CRM/database administration, or high-precision records processing.</li><li>Strong Excel / Google Sheets fluency (VLOOKUP/XLOOKUP, conditional formatting, data validation, CSV cleanup) and fast accurate typing.</li><li>High concentration, privacy discipline over sensitive records, and consistent daily output.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> 99.5%+ Entry Accuracy \xB7 Clean CRM Deduplication \xB7 Document-to-DB Audits \xB7 Standardized Sheet Cleanup</p><h3>What Success Looks Like</h3><p>Success means hitting daily volume SLAs with near-zero error rates and keeping core company databases clean, searchable, and audit-ready.</p>",
      datePosted: "2026-10-10T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 65e3,
          maxValue: 95e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "High-Accuracy CRM/ERP Entry, Record Validation, Deduplication & Data Hygiene",
      metaDescription: "Remote Data Entry Specialist ($65k\u2013$95k/yr) maintaining 99.5%+ data validation accuracy across CRM records, spreadsheets, invoices and audits.",
      seoTitleSuffix: "Data Validation & CRM Hygiene"
    },
    {
      slug: "Social-Media-Manager",
      title: "Social Media Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Social-Media-Manager",
      description: "<p>As Social Media Manager, you steward Zenith and client social channels daily across LinkedIn, X (Twitter), Instagram, and Facebook\u2014turning open remote roles, industry insights, and corporate credibility into thumb-stopping posts and active community conversations.</p><p>You oversee editorial calendars, timely comment/DM triage, trend-responsive short posts, and monthly engagement/click-through analytics tying social reach back to real career and brand traffic.</p><h3>Key Responsibilities</h3><ul><li>Plan and publish cohesive daily/weekly social calendars across LinkedIn, X, Instagram, and Meta tailored cleanly to each platform algorithm.</li><li>Engage actively in comments, DMs, and industry conversations\u2014building responsive community trust and routing hiring questions smoothly.</li><li>Collaborate with designers and writers to produce crisp carousels, role-spotlight graphics, short video clips, and employee-brand stories.</li><li>Track impressions, engagement rate, link CTR, and follower growth weekly to double down on top-performing formats.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.</li><li>3+ years managing B2B, recruitment/employer-brand, or modern digital brand social accounts with documented audience growth.</li><li>Fluent grasp of LinkedIn/X/Instagram platform best practices, social scheduling tools (Buffer/Hootsuite/Sprout), and UTM tracking.</li><li>Sharp copywriting voice balancing corporate professionalism with authentic human engagement.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Multi-Platform Calendars \xB7 Role Spotlight Campaigns \xB7 Responsive Community Care \xB7 Weekly Reach &amp; CTR Reports</p><h3>What Success Looks Like</h3><p>Success means growing qualified organic social referral traffic and engagement rates consistently across priority channels.</p>",
      datePosted: "2026-11-14T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 75e3,
          maxValue: 11e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "LinkedIn/X/Instagram Content Calendars, Community Engagement & Social Analytics",
      metaDescription: "Remote Social Media Manager ($75k\u2013$110k/yr) growing B2B/employer brand presence across LinkedIn, X, Instagram and tracking social engagement.",
      seoTitleSuffix: "Social Content & Community"
    },
    {
      slug: "Content-Creator",
      title: "Content Creator",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Content-Creator",
      description: "<p>As Content Creator, you bring ideas to life across words, visuals, and short-form video\u2014producing original digital assets that educate candidates, spotlight global remote careers, and humanize partner brands.</p><p>Combining strong storytelling hooks, Canva/Figma visual craft, and clean short-video editing, you keep creative pipelines stocked with fresh, on-brand content tested across web, email, and social channels.</p><h3>Key Responsibilities</h3><ul><li>Produce original short-form explainer videos, vertical reels, LinkedIn carousels, and clean visual graphics aligned to brand guidelines.</li><li>Write punchy, high-retention hooks, scripts, blog feature articles, and campaign copy tailored to remote professionals and B2B buyers.</li><li>Collaborate with Creative Director and Social Media Manager to adapt core campaign themes into multi-format asset suites quickly.</li><li>Monitor viewer retention, swipe-through rates, and asset CTRs to iterate hooks and visual pacing continuously.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.</li><li>2\u20134+ years producing digital multimedia content with a portfolio showcasing engaging video edits, social graphics, and sharp copy.</li><li>Hands-on fluency in Figma/Canva, CapCut/Premiere Pro (or Descript), and clean audio/lighting remote production standards.</li><li>Self-starting creative energy who turns briefs rapidly into polished, publish-ready assets.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Short-Form Video &amp; Reels \xB7 Visual Social Carousels \xB7 Campaign Copy &amp; Scripts \xB7 Hook Retention Testing</p><h3>What Success Looks Like</h3><p>Success means shipping high-craft multimedia assets weekly that raise average watch time, shares, and landing-page click-throughs.</p>",
      datePosted: "2026-10-05T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 75e3,
          maxValue: 11e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Short-Form Video, Visual Carousels, Copywriting, Blog Assets & Brand Storytelling",
      metaDescription: "Remote Content Creator ($75k\u2013$110k/yr) producing original B2B short videos, visual carousels, blog stories and social assets for global campaigns.",
      seoTitleSuffix: "Multimedia & Copy Creation"
    },
    {
      slug: "SEO-Specialist",
      title: "SEO Specialist",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/SEO-Specialist",
      description: "<p>As SEO Specialist, you execute hands-on keyword research, on-page title/meta optimization, semantic heading structure, and Google Search Console indexation monitoring across job listings, blog guides, and service pages.</p><p>Partnering closely with Senior SEO and Content teams, you write clear SEO content briefs, fix broken/redirect links, enrich internal link graphs, and track ranking gains systematically.</p><h3>Key Responsibilities</h3><ul><li>Conduct bottom-of-funnel keyword research and SERP competitor analysis identifying winnable remote career and staffing search queries.</li><li>Optimize page `&lt;title&gt;` tags, meta descriptions, H1/H2 hierarchy, image alt text, and clean internal anchor links across priority pages.</li><li>Create detailed writer content briefs covering target keywords, semantic subtopics, FAQ opportunities, and word-count benchmarks.</li><li>Monitor Google Search Console weekly for crawl errors, indexing coverage changes, CTR drops, and page-2 ranking quick wins.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.</li><li>2\u20134+ years hands-on SEO execution managing keyword research, on-page optimization, and Search Console reporting.</li><li>Solid proficiency in Google Search Console, GA4, Ahrefs/Semrush, Screaming Frog, and HTML/Schema basics.</li><li>Analytical patience and meticulous attention to metadata, canonicals, and clean search formatting.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Intent Keyword Lists \xB7 Title &amp; Meta Optimization \xB7 SEO Writer Briefs \xB7 Weekly GSC Rank Audits</p><h3>What Success Looks Like</h3><p>Success means improving organic click-through rates, resolving crawl/indexation friction promptly, and pushing priority URLs onto Page 1.</p>",
      datePosted: "2026-11-09T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 75e3,
          maxValue: 11e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "On-Page Optimization, Keyword Research, Content Briefs, Meta Tags & GSC Monitoring",
      metaDescription: "Remote SEO Specialist ($75k\u2013$110k/yr) driving keyword research, on-page meta optimization, internal linking and Google Search Console tracking.",
      seoTitleSuffix: "On-Page SEO & Keywords"
    },
    {
      slug: "Email-Marketing-Coordinator",
      title: "Email Marketing Coordinator",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Email-Marketing-Coordinator",
      description: "<p>As Email Marketing Coordinator, you build, test, schedule, and report on targeted email newsletters, weekly job alerts, and lifecycle nurtures reaching global subscribers and candidates.</p><p>You obsess over mobile-responsive rendering, crisp subject-line A/B tests, accurate audience suppression rules, and spam-complaint hygiene so every send lands safely in the primary inbox and drives measurable clicks.</p><h3>Key Responsibilities</h3><ul><li>Build, QA, and deploy scheduled email campaigns, job-alert digests, and segmented nurture broadcasts using ESPs (Resend/Mailchimp/HubSpot/Klaviyo).</li><li>Design clean, responsive HTML/visual email templates verifying desktop, mobile dark-mode, and link/UTM accuracy before every launch.</li><li>Run continuous A/B tests on subject lines, preview text, send timing, and CTA button placement to lift open and click rates.</li><li>Maintain healthy list hygiene, bounce/unsubscribe processing, and weekly campaign performance scorecards.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Marketing, Mass Communication, Communications, Advertising, Public Relations, Business, Media, English or a related discipline is preferred; HND/OND or recognized professional training may be accepted where experience and a strong portfolio demonstrate equivalent capability.</li><li>2+ years coordinating B2B or high-volume subscriber email marketing campaigns.</li><li>Practical knowledge of modern ESP builders, clean HTML/CSS email quirks, UTM tagging, and basic CAN-SPAM / GDPR consent rules.</li><li>Zero-typo QA discipline\u2014double-checking every link, merge tag, and audience segment prior to hitting send.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Responsive Email Templates \xB7 Segmented Digest Sends \xB7 Subject &amp; CTA A/B Tests \xB7 Clean List &amp; Bounce QA</p><h3>What Success Looks Like</h3><p>Success means executing 100% error-free email deployments while lifting qualified click-through rates and keeping bounce/spam rates near zero.</p>",
      datePosted: "2026-10-30T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 75e3,
          maxValue: 11e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Campaign Sends, Audience Segmentation, HTML Templates, A/B Subject Tests & Open/CTR",
      metaDescription: "Remote Email Marketing Coordinator ($75k\u2013$110k/yr) building segmented email campaigns, responsive HTML templates, A/B tests and deliverability QA.",
      seoTitleSuffix: "Email Campaigns & Segmentation"
    },
    {
      slug: "IT-Support-Specialist",
      title: "IT Support Specialist",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/IT-Support-Specialist",
      description: "<p>As IT Support Specialist, you keep remote employees productive and secure worldwide\u2014resolving SaaS/OS/network troubleshooting tickets quickly, provisioning zero-day accounts cleanly, and enforcing MFA and endpoint encryption standards.</p><p>Serving as the friendly, calm technical backbone for distributed staff across macOS, Windows, and Google Workspace/M365, you turn cryptic IT errors into smooth resolutions and clear self-help guides.</p><h3>Key Responsibilities</h3><ul><li>Deliver fast Tier 1 &amp; Tier 2 remote support via helpdesk tickets and screen-share troubleshooting across macOS, Windows, VPN, and browser issues.</li><li>Manage user provisioning, RBAC group permissions, SSO/MFA onboarding, and rapid security offboarding across Google Workspace / M365 and Slack.</li><li>Assist remote hires with endpoint disk encryption (FileVault/BitLocker), password-manager setup, and phishing/malware safety checks.</li><li>Document clear step-by-step IT runbooks and self-service FAQs reducing repeat password, MFA, and access tickets.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND, OND, diploma or recognized professional qualification in a field related to the position is preferred, with equivalent practical experience considered where appropriate.</li><li>2\u20134+ years in remote IT Helpdesk / Desktop Support supporting distributed SaaS environments.</li><li>Hands-on fluency in Google Workspace / Microsoft 365 Admin, Okta/SSO basics, macOS &amp; Windows diagnostics, and networking fundamentals.</li><li>Patient, jargon-free communication helping non-technical colleagues feel supported rather than overwhelmed.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Fast Tier 1/2 Ticket Closure \xB7 SSO &amp; Onboarding Provisioning \xB7 Endpoint Security Checks \xB7 Self-Service IT Runbooks</p><h3>What Success Looks Like</h3><p>Success means sustaining sub-2-hour initial ticket response, seamless new-hire Day-1 access readiness, and 95%+ internal IT CSAT.</p>",
      datePosted: "2026-10-20T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 85e3,
          maxValue: 14e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Helpdesk Tier 1/2 Resolution, Cloud Workspace Admin, Endpoint Security & Onboarding",
      metaDescription: "Remote IT Support Specialist ($85k\u2013$140k/yr) resolving remote hardware/SaaS tickets, Google/Microsoft admin provisioning and endpoint security.",
      seoTitleSuffix: "Helpdesk & Workspace IT"
    },
    {
      slug: "Junior-Developer",
      title: "Junior Developer",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Junior-Developer",
      description: "<p>As Junior Developer, you contribute directly to live web applications and backend services\u2014building responsive UI components in React/TypeScript, wiring clean REST API endpoints, squashing bugs cleanly, and learning enterprise software craft through structured senior mentorship.</p><p>This role offers high-growth remote engineering exposure: you ship real tickets weekly, write solid automated tests, respond thoughtfully to pull-request feedback, and grow steadily toward full-stack autonomy.</p><h3>Key Responsibilities</h3><ul><li>Implement well-scoped frontend views, accessible forms, and Tailwind/CSS layouts cleanly matching Figma specs in React and TypeScript.</li><li>Build and debug straightforward backend routes, database queries, validation schemas, and error-handling improvements in Node.js/Express.</li><li>Write unit/component tests, reproduce reported user bugs reliably, and submit clean, well-documented Git pull requests.</li><li>Participate actively in sprint standups, async code reviews, and technical documentation updates across the engineering pod.</li></ul><h3>Qualifications</h3><ul><li>A minimum of an OND/HND, diploma or bachelor's degree in Computer Science, Software Engineering, Information Technology, Web Development, Graphic Design, Interaction Design or a related technical/design discipline; equivalent professional training may also be considered.</li><li>1\u20132+ years of practical web development experience (commercial, internship, or verifiable deployed full-stack projects).</li><li>Solid working fundamentals in HTML5, CSS/Tailwind, JavaScript/TypeScript, React hooks, Git workflows, and basic SQL/REST APIs.</li><li>Coachable curiosity, clean debugging habits, and proactive async communication when blocked.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> React UI Components \xB7 Tested Bug Resolutions \xB7 Clean Git Pull Requests \xB7 API &amp; Validation Fixes</p><h3>What Success Looks Like</h3><p>Success means shipping scoped sprint tickets reliably, applying PR feedback cleanly without repeat mistakes, and ramping steadily into independent features.</p>",
      datePosted: "2026-10-10T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 85e3,
          maxValue: 14e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "TypeScript/React UI Features, REST Endpoints, Bug Fixes, Unit Tests & PR Reviews",
      metaDescription: "Remote Junior Developer ($85k\u2013$140k/yr) shipping clean React/TypeScript components, REST API endpoints, unit tests and bug fixes alongside senior devs.",
      seoTitleSuffix: "React, TypeScript & API Builds"
    },
    {
      slug: "Web-Designer",
      title: "Web Designer",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Web-Designer",
      description: "<p>As Web Designer, you design clean, trustworthy, high-converting web pages, career portals, micro-sites, and visual UI assets that look sharp on every screen from widescreen monitors to mobile phones.</p><p>Working side-by-side with Marketing, SEO, and Frontend Developers, you turn copy briefs into spacious, accessible Figma layouts, cohesive brand iconography, and CSS-ready component specs.</p><h3>Key Responsibilities</h3><ul><li>Design responsive landing pages, multi-step lead/application layouts, and editorial web templates optimizing clarity and conversion.</li><li>Maintain consistent typography scales, brand color tokens, spacing grids, and mobile-first breakpoints inside shared Figma libraries.</li><li>Produce crisp lightweight web graphics, SVGs, social OpenGraph templates, and icon sets ensuring fast page load speeds.</li><li>Collaborate smoothly with frontend developers during implementation handoffs and responsive visual QA reviews.</li></ul><h3>Qualifications</h3><ul><li>A minimum of an OND/HND, diploma or bachelor's degree in Computer Science, Software Engineering, Information Technology, Web Development, Graphic Design, Interaction Design or a related technical/design discipline; equivalent professional training may also be considered.</li><li>2\u20134+ years designing modern corporate websites, SaaS marketing sites, or conversion-focused responsive web interfaces.</li><li>Strong Figma mastery, solid grasp of HTML/CSS flexbox/grid responsiveness, typography craft, and web accessibility contrast rules.</li><li>Strong portfolio showcasing clean, uncluttered layouts free of visual clutter.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Responsive Figma Layouts \xB7 Conversion Landing Pages \xB7 Web Graphics &amp; SVG Assets \xB7 Frontend Dev QA Handoffs</p><h3>What Success Looks Like</h3><p>Success means elevating mobile and desktop usability cleanly while lifting landing-page engagement and conversion rates.</p>",
      datePosted: "2026-10-15T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 85e3,
          maxValue: 14e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Responsive Landing Pages, Conversion Visual Design, Figma Mockups & CSS Handoff",
      metaDescription: "Remote Web Designer ($85k\u2013$140k/yr) crafting high-converting landing pages, clean Figma UI layouts, accessible typography and web assets.",
      seoTitleSuffix: "Responsive UI & Landing Pages"
    },
    {
      slug: "Digital-Project-Manager",
      title: "Digital Project Manager",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Digital-Project-Manager",
      description: "<p>As Digital Project Manager, you coordinate cross-functional website launches, digital marketing campaigns, content sprints, and technical integrations\u2014keeping designers, developers, copywriters, and external vendors aligned around crisp timelines and clear deliverables.</p><p>You run tidy project boards, chase asset sign-offs gently before due dates slip, guard scope clearly, and ensure every digital launch clears QA cleanly.</p><h3>Key Responsibilities</h3><ul><li>Plan and track multi-step digital campaigns, landing-page builds, and portal enhancements inside Asana, ClickUp, or Jira.</li><li>Run crisp kickoff and standup check-ins clarifying task owners, creative/dev handoff dependencies, and target launch milestones.</li><li>Coordinate stakeholder feedback consolidation, copy/design QA checklists, and timely approval sign-offs prior to go-live.</li><li>Track project hours against budget scope and document quick post-launch retrospectives capturing process improvements.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree, HND, OND, diploma or recognized professional qualification in a field related to the position is preferred, with equivalent practical experience considered where appropriate.</li><li>3+ years managing digital marketing, creative production, or web development projects in an agency or remote in-house team.</li><li>Fluency with PM tools (Asana/Jira/ClickUp/Notion), website QA launch checklists, and diplomatic stakeholder follow-up.</li><li>Organized, calm coordinator who spots missing assets days ahead rather than on launch morning.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Structured Sprint Boards \xB7 Dependency &amp; Handoff Sync \xB7 Pre-Launch QA Checklists \xB7 On-Time Campaign Releases</p><h3>What Success Looks Like</h3><p>Success means shipping digital projects smoothly on schedule with zero last-minute scrambles or missed launch checklists.</p>",
      datePosted: "2026-10-05T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 85e3,
          maxValue: 14e4,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Web/Campaign Schedules, Sprint Boards, Asset Approvals, Vendor Coordination & QA",
      metaDescription: "Remote Digital Project Manager ($85k\u2013$140k/yr) keeping digital web builds, marketing campaigns, creative timelines and client approvals on track.",
      seoTitleSuffix: "Web & Campaign Delivery"
    },
    {
      slug: "Bookkeeper",
      title: "Bookkeeper",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Bookkeeper",
      description: "<p>As Bookkeeper, you maintain pristine day-to-day financial books\u2014recording AP bills, customer receipts, multi-currency bank/credit-card transactions, payroll journals, and monthly balance-sheet reconciliations on time every close cycle.</p><p>Working closely with Accounting Leads and Treasury, you guarantee audit-ready documentation, clean chart-of-accounts coding, and crisp P&amp;L/Balance Sheet packages free of uncategorized suspense balances.</p><h3>Key Responsibilities</h3><ul><li>Execute daily/weekly bookkeeping across QuickBooks Online, Xero, or NetSuite\u2014categorizing bills, expenses, invoices, and Stripe/bank payouts cleanly.</li><li>Complete timely month-end bank, credit-card, clearing-account, and prepaid/accrual reconciliations matching source statements to the penny.</li><li>Process Accounts Payable vendor bills, W-9/tax form collection, payment batch prep, and expense-receipt compliance verification.</li><li>Assist senior finance staff with external CPA year-end tax prep packages, sales/VAT filings, and audit PBC document pulls.</li></ul><h3>Qualifications</h3><ul><li>A minimum of an OND/HND or bachelor's degree in Accounting, Finance, Economics, Business Administration or a related discipline; accounting certifications or professional training are strongly valued.</li><li>3+ years in full-cycle corporate or multi-client remote bookkeeping with strong double-entry accrual accounting grasp.</li><li>Hands-on mastery of QuickBooks Online and/or Xero, Excel reconciliations, and multi-currency AP/AR workflows.</li><li>Methodical precision\u2014checking receipts, coding consistency, and reconciliation balances without cutting corners.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Clean Month-End Closes \xB7 Penny-Exact Bank Recs \xB7 AP Vendor Coding &amp; Bills \xB7 Audit-Ready PBC Files</p><h3>What Success Looks Like</h3><p>Success means closing books reliably by Business Day 5 every month with zero unreconciled balances or missing vendor documentation.</p>",
      datePosted: "2026-11-09T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 8e4,
          maxValue: 135e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Full-Cycle General Ledger, AP/AR Coding, Bank Reconciliations & Monthly Close",
      metaDescription: "Remote Bookkeeper ($80k\u2013$135k/yr) owning daily AP/AR ledger entries, multi-account bank reconciliations, accrual schedules and clean monthly closes.",
      seoTitleSuffix: "Full-Cycle GL & Reconciliations"
    },
    {
      slug: "Payroll-Administrator",
      title: "Payroll Administrator",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Payroll-Administrator",
      description: "<p>As Payroll Administrator, you execute accurate, zero-drama bi-weekly and monthly payroll runs and global contractor invoice settlements across international entities\u2014verifying hours, commissions, statutory tax withholdings, benefits deductions, and PTO balances.</p><p>Employees and contractors depend on timely, error-free paychecks; you protect that trust through rigorous pre-payroll audit checklists, confidential record handling, and prompt payroll-inquiry support.</p><h3>Key Responsibilities</h3><ul><li>Prepare, audit, and submit recurring multi-region payroll runs (ADP, Gusto, Rippling, Deel) incorporating salary changes, bonuses, and commissions.</li><li>Verify statutory tax withholdings, pension/401k/health benefit deductions, garnishments, and paid-time-off accruals ahead of cutoffs.</li><li>Reconcile payroll register summaries against GL journal entries and bank funding debits every pay cycle alongside Accounting.</li><li>Resolve employee/contractor paystub or tax-form (W-2/1099/P60/local statutory) inquiries promptly with high confidentiality.</li></ul><h3>Qualifications</h3><ul><li>A minimum of an OND/HND or bachelor's degree in Accounting, Finance, Economics, Business Administration or a related discipline; accounting certifications or professional training are strongly valued.</li><li>3+ years administering multi-state US and/or international remote/EOR payroll cycles.</li><li>Strong command of modern payroll/HRIS platforms (Gusto, Rippling, ADP, Deel/Remote) and payroll-to-GL reconciliation.</li><li>Zero-error verification habits and utmost discretion with confidential compensation data.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Zero-Error Payroll Runs \xB7 Statutory Tax &amp; Benefit Audits \xB7 Payroll-to-GL Recs \xB7 Prompt Paystub Support</p><h3>What Success Looks Like</h3><p>Success means achieving 100% on-time, error-free global payroll disbursements and seamless statutory tax reconciliations.</p>",
      datePosted: "2026-10-30T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 8e4,
          maxValue: 135e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Multi-Region Bi-Weekly Payroll, Statutory Deductions, Contractor Payouts & Filings",
      metaDescription: "Remote Payroll Administrator ($80k\u2013$135k/yr) executing accurate bi-weekly/monthly payroll, statutory tax withholdings, EOR payouts and reconciliations.",
      seoTitleSuffix: "Global Payroll & Statutory Ops"
    },
    {
      slug: "Accounts-Receivable-Specialist",
      title: "Accounts Receivable Specialist",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Accounts-Receivable-Specialist",
      description: "<p>As Accounts Receivable (AR) Specialist, you keep company cash inflows healthy and predictable\u2014issuing accurate client invoices per contract terms, applying ACH/wire/card payments cleanly, reconciling short-pays, and running courteous, firm aging follow-ups.</p><p>You partner seamlessly with Sales/Account Managers to resolve client PO or billing-portal blockers early, trimming Days Sales Outstanding (DSO) while preserving warm client goodwill.</p><h3>Key Responsibilities</h3><ul><li>Generate and transmit accurate client invoices aligned to SOW milestones, retainer schedules, PO requirements, and billing portals.</li><li>Apply daily incoming bank wires, ACH transfers, and card settlements cleanly against open AR invoices and resolve unapplied cash.</li><li>Manage weekly AR aging queues (30/60/90+ days) via tactful dunning emails, phone outreach, and collaborative Account Manager escalations.</li><li>Track DSO trends, bad-debt reserve flags, and monthly AR subledger-to-GL reconciliations.</li></ul><h3>Qualifications</h3><ul><li>A minimum of an OND/HND or bachelor's degree in Accounting, Finance, Economics, Business Administration or a related discipline; accounting certifications or professional training are strongly valued.</li><li>2\u20134+ years in B2B Accounts Receivable, enterprise billing operations, or SaaS/staffing collections.</li><li>Solid command of QuickBooks/NetSuite/Xero AR modules, Excel aging pivot tables, and professional client billing communication.</li><li>Tactful persistence that collects overdue balances cleanly without damaging commercial relationships.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Accurate Contract Invoicing \xB7 Daily Cash Application \xB7 Tactful Aging Collections \xB7 DSO &amp; AR Subledger Recs</p><h3>What Success Looks Like</h3><p>Success means reducing 60+ day overdue AR balances substantially while maintaining low DSO and smooth client billing interactions.</p>",
      datePosted: "2026-10-20T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 8e4,
          maxValue: 135e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "B2B Client Invoicing, Aging Collections, Cash Application & DSO Reduction",
      metaDescription: "Remote Accounts Receivable Specialist ($80k\u2013$135k/yr) managing B2B client billing, payment matching, polite AR collections and DSO reduction.",
      seoTitleSuffix: "B2B Billing, AR & DSO Control"
    },
    {
      slug: "Financial-Analyst",
      title: "Financial Analyst",
      url: "https://www.zenithglobalinnovation.com.ng/jobs/Financial-Analyst",
      description: "<p>As Financial Analyst, you build clear financial trackers, monthly variance reports, revenue cohort summaries, and cost-center budgets helping leadership understand unit performance and cash runway in real time.</p><p>Supporting Senior FP&amp;A and Operations managers, you clean raw accounting exports, maintain driver-based forecasting tabs, and automate recurring monthly financial KPI visualizations.</p><h3>Key Responsibilities</h3><ul><li>Maintain monthly department budget trackers, vendor spend roll-ups, and actual-vs-forecast variance commentary.</li><li>Build weekly/monthly revenue, margin, and cash-flow dashboards linking CRM bookings and accounting actuals cleanly.</li><li>Support annual budget assembly, headcount cost schedules, and ad-hoc pricing or scenario sensitivity analyses.</li><li>Validate financial data accuracy across spreadsheets and BI tools before leadership review cadences.</li></ul><h3>Qualifications</h3><ul><li>A bachelor's degree in Accounting, Finance, Economics, Business, Mathematics, Statistics or a closely related discipline is normally required; HND/OND plus substantial relevant experience and recognized professional qualifications may be considered for appropriate positions.</li><li>2\u20134+ years in financial analysis, corporate accounting analysis, or commercial/revenue finance.</li><li>Strong Excel/Google Sheets modeling fluency (pivot tables, INDEX/MATCH/XLOOKUP, clean structured tabs) and solid GAAP accounting basics.</li><li>Curious, detail-accurate analyst eager to uncover actionable margin and cash trends.</li></ul><p><strong>Core Focus Areas &amp; Deliverables:</strong> Department Spend Trackers \xB7 Revenue &amp; Margin Reports \xB7 Scenario Forecast Tabs \xB7 Clean Financial KPI Packs</p><h3>What Success Looks Like</h3><p>Success means delivering error-free monthly financial packs on schedule and highlighting cost or margin anomalies early.</p>",
      datePosted: "2026-10-25T08:00:00Z",
      validThrough: "2027-06-30T23:59:59Z",
      employmentType: "FULL_TIME",
      baseSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: {
          "@type": "QuantitativeValue",
          minValue: 8e4,
          maxValue: 135e3,
          unitText: "YEAR"
        }
      },
      applicantLocationRequirements: [
        {
          "@type": "Country",
          name: "United States"
        },
        {
          "@type": "Country",
          name: "United Kingdom"
        },
        {
          "@type": "Country",
          name: "Canada"
        },
        {
          "@type": "Country",
          name: "Singapore"
        },
        {
          "@type": "Country",
          name: "Australia"
        },
        {
          "@type": "Country",
          name: "Germany"
        },
        {
          "@type": "Country",
          name: "Ireland"
        },
        {
          "@type": "Country",
          name: "Netherlands"
        },
        {
          "@type": "Country",
          name: "Nigeria"
        },
        {
          "@type": "Country",
          name: "India"
        }
      ],
      focus: "Budget Tracking, Cash Flow Modeling, Revenue Forecasting & Management Dashboards",
      metaDescription: "Remote Financial Analyst ($80k\u2013$135k/yr) supporting corporate budgeting, cash-flow tracking, revenue modeling and monthly financial reporting.",
      seoTitleSuffix: "Budgeting, Cash Flow & BI"
    }
  ],
  acceptedCountries: [
    {
      "@type": "Country",
      name: "United States"
    },
    {
      "@type": "Country",
      name: "United Kingdom"
    },
    {
      "@type": "Country",
      name: "Canada"
    },
    {
      "@type": "Country",
      name: "Australia"
    },
    {
      "@type": "Country",
      name: "Germany"
    },
    {
      "@type": "Country",
      name: "France"
    },
    {
      "@type": "Country",
      name: "Switzerland"
    },
    {
      "@type": "Country",
      name: "Singapore"
    },
    {
      "@type": "Country",
      name: "United Arab Emirates"
    },
    {
      "@type": "Country",
      name: "Saudi Arabia"
    },
    {
      "@type": "Country",
      name: "Qatar"
    },
    {
      "@type": "Country",
      name: "Kuwait"
    },
    {
      "@type": "Country",
      name: "Bahrain"
    },
    {
      "@type": "Country",
      name: "Oman"
    },
    {
      "@type": "Country",
      name: "Jordan"
    },
    {
      "@type": "Country",
      name: "Japan"
    },
    {
      "@type": "Country",
      name: "Netherlands"
    },
    {
      "@type": "Country",
      name: "Sweden"
    },
    {
      "@type": "Country",
      name: "Norway"
    },
    {
      "@type": "Country",
      name: "Denmark"
    },
    {
      "@type": "Country",
      name: "Finland"
    },
    {
      "@type": "Country",
      name: "Belgium"
    },
    {
      "@type": "Country",
      name: "Austria"
    },
    {
      "@type": "Country",
      name: "New Zealand"
    },
    {
      "@type": "Country",
      name: "Ireland"
    },
    {
      "@type": "Country",
      name: "Luxembourg"
    },
    {
      "@type": "Country",
      name: "Liechtenstein"
    },
    {
      "@type": "Country",
      name: "Monaco"
    },
    {
      "@type": "Country",
      name: "Iceland"
    },
    {
      "@type": "Country",
      name: "Hong Kong"
    },
    {
      "@type": "Country",
      name: "Cayman Islands"
    },
    {
      "@type": "Country",
      name: "Bermuda"
    },
    {
      "@type": "Country",
      name: "Gibraltar"
    },
    {
      "@type": "Country",
      name: "Jersey"
    },
    {
      "@type": "Country",
      name: "Guernsey"
    },
    {
      "@type": "Country",
      name: "Isle of Man"
    },
    {
      "@type": "Country",
      name: "Israel"
    },
    {
      "@type": "Country",
      name: "South Korea"
    },
    {
      "@type": "Country",
      name: "Taiwan"
    },
    {
      "@type": "Country",
      name: "Italy"
    },
    {
      "@type": "Country",
      name: "Spain"
    },
    {
      "@type": "Country",
      name: "Portugal"
    },
    {
      "@type": "Country",
      name: "Malta"
    },
    {
      "@type": "Country",
      name: "Cyprus"
    },
    {
      "@type": "Country",
      name: "Estonia"
    },
    {
      "@type": "Country",
      name: "Czech Republic"
    },
    {
      "@type": "Country",
      name: "Poland"
    },
    {
      "@type": "Country",
      name: "Greece"
    },
    {
      "@type": "Country",
      name: "Hungary"
    },
    {
      "@type": "Country",
      name: "Romania"
    },
    {
      "@type": "Country",
      name: "South Africa"
    },
    {
      "@type": "Country",
      name: "Nigeria"
    },
    {
      "@type": "Country",
      name: "Kenya"
    },
    {
      "@type": "Country",
      name: "Ghana"
    },
    {
      "@type": "Country",
      name: "Egypt"
    },
    {
      "@type": "Country",
      name: "Brazil"
    },
    {
      "@type": "Country",
      name: "Mexico"
    },
    {
      "@type": "Country",
      name: "Argentina"
    },
    {
      "@type": "Country",
      name: "Chile"
    },
    {
      "@type": "Country",
      name: "Colombia"
    },
    {
      "@type": "Country",
      name: "India"
    },
    {
      "@type": "Country",
      name: "Pakistan"
    },
    {
      "@type": "Country",
      name: "Philippines"
    },
    {
      "@type": "Country",
      name: "Malaysia"
    },
    {
      "@type": "Country",
      name: "Indonesia"
    },
    {
      "@type": "Country",
      name: "Thailand"
    },
    {
      "@type": "Country",
      name: "Vietnam"
    },
    {
      "@type": "Country",
      name: "Turkey"
    }
  ]
};

// backend/builtAssets.json
var builtAssets_default = {
  cssHrefs: [
    "/assets/index-DhDnwBjP.css",
    "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
  ],
  jsSrcs: [
    "/assets/index-D1WlCJ7Q.js"
  ]
};

// backend/seoJobs.ts
var allJobs = seoJobsData_default.jobs || [];
var organizationNode = seoJobsData_default.organization || {};
var websiteNode = seoJobsData_default.website || {};
function normalizeSlug(input) {
  return String(input || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function escapeHtml(text) {
  return String(text || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function findSeoJob(rawQuery) {
  if (!rawQuery) return void 0;
  const clean = normalizeSlug(rawQuery);
  if (!clean) return void 0;
  const exact = allJobs.find(
    (j) => normalizeSlug(j.slug) === clean || normalizeSlug(j.title) === clean
  );
  if (exact) return exact;
  const suffixMatches = allJobs.filter((j) => {
    const s = normalizeSlug(j.slug);
    return clean.endsWith(`-${s}`);
  }).sort((a, b) => b.slug.length - a.slug.length);
  if (suffixMatches.length > 0) return suffixMatches[0];
  return allJobs.find((j) => {
    const s = normalizeSlug(j.slug);
    return clean.includes(s) || s.includes(clean);
  });
}
function renderJobDetailHtml(job, options) {
  const canonicalUrl = `https://www.zenithglobalinnovation.com.ng/jobs/${encodeURIComponent(job.slug)}`;
  const minPay = job.baseSalary?.value?.minValue ?? 85e3;
  const maxPay = job.baseSalary?.value?.maxValue ?? 18e4;
  const salaryFormatted = `$${minPay.toLocaleString()}\u2013$${maxPay.toLocaleString()} USD/yr`;
  const empTypeLabel = job.employmentType === "CONTRACTOR" ? "Contract \xB7 100% Remote" : "Full-time \xB7 100% Remote";
  const suffixPart = job.seoTitleSuffix ? ` \xB7 ${job.seoTitleSuffix}` : "";
  const pageTitle = `${job.title} (100% Remote${suffixPart}) \u2013 ${salaryFormatted} | Zenith Global Innovation`;
  const metaDesc = job.metaDescription || `Remote ${job.title} (${salaryFormatted}, ${empTypeLabel}) focused on ${job.focus || "high-impact global delivery"}. Apply directly at Zenith Global Innovation.`;
  const keywordsList = [
    job.title,
    job.seoTitleSuffix,
    `Remote ${job.title}`,
    "Zenith Global Innovation",
    "remote career",
    `remote ${empTypeLabel}`
  ].filter(Boolean).join(", ");
  const jobPostingNode = {
    "@type": "JobPosting",
    "@id": `${canonicalUrl}#jobposting`,
    title: job.title,
    url: canonicalUrl,
    description: job.description,
    datePosted: job.datePosted,
    validThrough: job.validThrough,
    employmentType: job.employmentType,
    hiringOrganization: {
      "@type": "Organization",
      "@id": "https://www.zenithglobalinnovation.com.ng/#organization",
      name: "Zenith Global Innovation",
      sameAs: "https://www.zenithglobalinnovation.com.ng",
      logo: "https://www.zenithglobalinnovation.com.ng/logo.png"
    },
    jobLocationType: "TELECOMMUTE",
    applicantLocationRequirements: seoJobsData_default.acceptedCountries && seoJobsData_default.acceptedCountries.length > 0 ? seoJobsData_default.acceptedCountries : job.applicantLocationRequirements,
    baseSalary: job.baseSalary,
    directApply: true,
    identifier: {
      "@type": "PropertyValue",
      name: "Zenith Global Innovation",
      value: job.slug
    }
  };
  const graphPayload = {
    "@context": "https://schema.org",
    "@graph": [organizationNode, websiteNode, jobPostingNode]
  };
  const assets = builtAssets_default;
  const cssTags = (assets.cssHrefs || []).map((href) => `<link rel="stylesheet" crossorigin href="${escapeHtml(href)}">`).join("\n    ");
  const jsTags = options?.isDev ? `<script type="module" src="/src/main.tsx"></script>` : assets.jsSrcs && assets.jsSrcs.length > 0 ? assets.jsSrcs.map((src) => `<script type="module" crossorigin src="${escapeHtml(src)}"></script>`).join("\n    ") : `<script type="module" src="/src/main.tsx"></script>`;
  const postedDateDisplay = job.datePosted.slice(0, 10);
  return `<!doctype html>
<html lang="en">
  <head>
    <script>
      window.addEventListener('unhandledrejection', function(event) {
        if (event && event.reason) {
          var msg = event.reason.message || (typeof event.reason === 'string' ? event.reason : '');
          if (msg && (msg.indexOf('WebSocket') !== -1 || msg.indexOf('vite:ws') !== -1)) {
            event.preventDefault();
            if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
          }
        }
      });
      window.addEventListener('error', function(event) {
        if (event && event.message && (event.message.indexOf('WebSocket') !== -1 || event.message.indexOf('vite:ws') !== -1)) {
          event.preventDefault();
          if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
        }
      });
    </script>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(metaDesc)}" />
    <meta name="keywords" content="${escapeHtml(keywordsList)}" />
    <meta name="author" content="Zenith Global Innovation" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="theme-color" content="#10243e" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="512x512" href="/favicon.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />

    <!-- OpenGraph Metadata -->
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:site_name" content="Zenith Global Innovation" />
    <meta property="og:title" content="${escapeHtml(pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(metaDesc)}" />
    <meta property="og:image" content="https://www.zenithglobalinnovation.com.ng/og-image.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(job.title)} \u2013 Zenith Global Innovation" />

    <!-- Twitter / X Cards -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(metaDesc)}" />
    <meta name="twitter:image" content="https://www.zenithglobalinnovation.com.ng/og-image.jpg" />

    <!-- Single-Job Google for Jobs JSON-LD Structured Data -->
    <script id="zenith-ssr-job-jsonld" data-job-slug="${escapeHtml(job.slug)}" type="application/ld+json">
    ${JSON.stringify(graphPayload, null, 2)}
    </script>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet">
    ${cssTags}
  </head>
  <body>
    <div id="root">
      <header style="padding: 16px 20px; background: #ffffff; border-bottom: 1px solid #e2e8f0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
        <div style="max-width: 960px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          <a href="https://www.zenithglobalinnovation.com.ng/" style="display: inline-flex; align-items: center; text-decoration: none;">
            <img src="/logo.png" alt="Zenith Global Innovation" style="height: 38px; width: auto; display: block;" />
          </a>
          <a href="https://www.zenithglobalinnovation.com.ng/" style="color: #2563eb; font-weight: 700; font-size: 13px; text-decoration: none;">\u2190 Browse All 81 Open Roles</a>
        </div>
      </header>

      <main style="max-width: 960px; margin: 0 auto; padding: 36px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a;">
        <div style="margin-bottom: 12px; font-size: 12px; font-weight: 700; color: #2563eb; text-transform: uppercase;">
          ${escapeHtml(empTypeLabel)} \xB7 Posted ${escapeHtml(postedDateDisplay)}
        </div>
        <h1 style="font-size: 32px; font-weight: 800; margin: 0 0 8px; color: #0f172a;">
          ${escapeHtml(job.title)}
        </h1>
        ${job.focus ? `<p style="font-size: 16px; font-weight: 500; color: #475569; margin: 0 0 18px; line-height: 1.55;">${escapeHtml(job.focus)}</p>` : ""}
        <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 16px 20px; margin-bottom: 24px;">
          <strong style="color: #1e3a8a; font-size: 18px;">Compensation: ${escapeHtml(salaryFormatted)}</strong>
          <div style="font-size: 13px; color: #334155; margin-top: 4px;">
            100% Remote (Telecommute) \xB7 Direct Application Enabled \xB7 Assessment Response in 3\u20135 Business Days
          </div>
        </div>

        <article style="font-size: 15px; line-height: 1.7; color: #334155;">
          ${job.description}
        </article>

        <section style="margin-top: 32px; padding: 20px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px;">
          <h2 style="font-size: 16px; margin: 0 0 8px; color: #0f172a;">Verified Employer &amp; Global Hubs</h2>
          <p style="margin: 0 0 10px; font-size: 13px; color: #475569;">
            Google Cloud Partner Verified \xB7 Meta Verified Business \xB7 BBB Accredited Business (A+ Rating) \xB7 256-Bit SSL Encrypted Intake
          </p>
          <p style="margin: 0 0 8px; font-size: 12.5px; color: #64748b;">
            Offices: New York (245 West 29th Street, 1350 Avenue of the Americas, 400 Park Avenue South) \xB7 London (82 Great Eastern Street, 152 City Road) \xB7 Singapore (10 Marina Boulevard, 1 Raffles Place) \xB7 Toronto (88 Queen's Quay West, 199 Bay Street)
          </p>
          <p style="margin: 0; font-size: 12.5px; color: #475569;">
            Official Contacts: <a href="mailto:info@zenithglobalinnovation.com.ng" style="color: #2563eb; text-decoration: none;">info@zenithglobalinnovation.com.ng</a> \xB7 <a href="mailto:zenithglobalinnovationhq@protonmail.com" style="color: #2563eb; text-decoration: none;">zenithglobalinnovationhq@protonmail.com</a>
          </p>
        </section>
      </main>
    </div>
    ${jsTags}
  </body>
</html>`;
}

// backend/serverless.ts
var app = express();
app.use(honeypotShield);
app.use(securityHeaders);
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization, x-zenith-admin-token");
  if (req.method === "OPTIONS") {
    res.sendStatus(200);
    return;
  }
  next();
});
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  if (req.originalUrl && (req.url === "/api" || req.url === "/api/index" || req.url === "/api/index.js")) {
    req.url = req.originalUrl;
  }
  next();
});
app.get(["/sitemap.xml", "/api/sitemap.xml"], (_req, res) => {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  try {
    const fs4 = __require("fs");
    const path5 = __require("path");
    const candidates = [
      path5.join(process.cwd(), "dist", "sitemap.xml"),
      path5.join(process.cwd(), "public", "sitemap.xml"),
      path5.join(__dirname, "..", "public", "sitemap.xml"),
      path5.join(__dirname, "..", "dist", "sitemap.xml")
    ];
    for (const p of candidates) {
      if (fs4.existsSync(p)) {
        return res.send(fs4.readFileSync(p, "utf-8"));
      }
    }
  } catch {
  }
  res.sendFile("sitemap.xml", { root: "./public" });
});
app.get(["/robots.txt", "/api/robots.txt"], (_req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.send("User-agent: *\nAllow: /\n\nSitemap: https://www.zenithglobalinnovation.com.ng/sitemap.xml\n");
});
app.get(["/", "/jobs/:slug", "/api/job-page"], (req, res, next) => {
  const rawJob = String(req.params?.slug || req.query?.job || "").trim();
  if (!rawJob) {
    return next();
  }
  const matched = findSeoJob(rawJob);
  if (!matched) {
    return next();
  }
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=300, s-maxage=3600");
  res.status(200).send(renderJobDetailHtml(matched));
});
app.get("/api/ping", (_req, res) => {
  const hasKv = Boolean(process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL);
  const hasResend = Boolean(process.env.RESEND_API_KEY);
  res.json({
    ok: true,
    status: "operational",
    cloudStorage: hasKv ? "Upstash Redis Connected" : "Local Fallback",
    emailEngine: hasResend ? "Resend Active" : "Email Unconfigured",
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  });
});
app.get("/ping", (_req, res) => {
  const hasKv = Boolean(process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL);
  const hasResend = Boolean(process.env.RESEND_API_KEY);
  res.json({
    ok: true,
    status: "operational",
    cloudStorage: hasKv ? "Upstash Redis Connected" : "Local Fallback",
    emailEngine: hasResend ? "Resend Active" : "Email Unconfigured",
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  });
});
app.use("/api", apiRouter);
app.use("/api/index", apiRouter);
app.use("/", apiRouter);
app.use((req, res) => {
  res.status(404).json({
    error: "API endpoint not found",
    method: req.method,
    url: req.url,
    originalUrl: req.originalUrl
  });
});
app.use((err, _req, res, _next) => {
  console.error("[SERVERLESS API ERROR]", err);
  if (!res.headersSent) {
    res.status(500).json({ message: err?.message || "Internal Server Error" });
  }
});
var serverless_default = app;
export {
  serverless_default as default
};
