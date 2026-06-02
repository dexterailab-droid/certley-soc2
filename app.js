// ============================================================
// CERTLEY — SOC2 Compliance Checklist + Policy Generator
// app.js — All application logic
// ============================================================

// ─── SOC2 CONTROLS DATA (inlined to avoid file:// fetch issues) ───────────────

const SOC2_CONTROLS = [
  {"id":"CC1.1","category":"Common Criteria","title":"Control Environment - Board Oversight","description":"The board of directors demonstrates independence from management and exercises oversight over internal controls.","risk_level":"High"},
  {"id":"CC1.2","category":"Common Criteria","title":"Management Philosophy and Operating Style","description":"Management establishes a tone at the top that promotes ethical values and competent personnel.","risk_level":"High"},
  {"id":"CC1.3","category":"Common Criteria","title":"Organizational Structure","description":"Management establishes organizational structures, reporting lines, and authorities to achieve objectives.","risk_level":"Medium"},
  {"id":"CC1.4","category":"Common Criteria","title":"Commitment to Competence","description":"The organization demonstrates commitment to attract, develop, and retain competent individuals.","risk_level":"Medium"},
  {"id":"CC1.5","category":"Common Criteria","title":"Accountability","description":"The organization holds individuals accountable for internal control responsibilities.","risk_level":"High"},
  {"id":"CC2.1","category":"Common Criteria","title":"Information Quality","description":"The organization obtains or generates relevant, quality information to support internal controls.","risk_level":"Medium"},
  {"id":"CC2.2","category":"Common Criteria","title":"Internal Communication","description":"The organization communicates information internally to support internal control functioning.","risk_level":"Medium"},
  {"id":"CC2.3","category":"Common Criteria","title":"External Communication","description":"The organization communicates with external parties regarding matters affecting internal controls.","risk_level":"Medium"},
  {"id":"CC3.1","category":"Common Criteria","title":"Risk Assessment - Objectives","description":"The organization specifies objectives with sufficient clarity to enable risk identification.","risk_level":"High"},
  {"id":"CC3.2","category":"Common Criteria","title":"Risk Identification","description":"The organization identifies risks to the achievement of objectives and analyzes them.","risk_level":"High"},
  {"id":"CC3.3","category":"Common Criteria","title":"Fraud Risk","description":"The organization considers the potential for fraud in assessing risks.","risk_level":"High"},
  {"id":"CC3.4","category":"Common Criteria","title":"Change Risk","description":"The organization identifies and assesses changes that could significantly impact internal controls.","risk_level":"Medium"},
  {"id":"CC4.1","category":"Common Criteria","title":"Monitoring - Ongoing Evaluations","description":"The organization selects, develops, and performs ongoing evaluations of internal controls.","risk_level":"Medium"},
  {"id":"CC4.2","category":"Common Criteria","title":"Deficiency Communication","description":"The organization evaluates and communicates internal control deficiencies timely.","risk_level":"Medium"},
  {"id":"CC5.1","category":"Common Criteria","title":"Control Activities - Policies","description":"The organization selects and develops control activities to mitigate risks.","risk_level":"High"},
  {"id":"CC5.2","category":"Common Criteria","title":"Technology Controls","description":"The organization selects and develops general controls over technology.","risk_level":"High"},
  {"id":"CC5.3","category":"Common Criteria","title":"Policies Deployment","description":"The organization deploys control activities through policies and procedures.","risk_level":"Medium"},
  {"id":"CC6.1","category":"Common Criteria","title":"Logical Access - Provisioning","description":"Logical access security restricts access to information assets to authorized users.","risk_level":"High"},
  {"id":"CC6.2","category":"Common Criteria","title":"Prior Access Removal","description":"Prior to issuing system credentials, the organization registers and authorizes new users.","risk_level":"High"},
  {"id":"CC6.3","category":"Common Criteria","title":"Access Role Management","description":"The organization removes access to protected information when no longer required.","risk_level":"High"},
  {"id":"CC6.4","category":"Common Criteria","title":"Physical Access Restrictions","description":"Physical access to facilities and protected information assets is restricted.","risk_level":"Medium"},
  {"id":"CC6.5","category":"Common Criteria","title":"Logical Access - Third Parties","description":"Logical access by third parties and service providers is restricted.","risk_level":"High"},
  {"id":"CC6.6","category":"Common Criteria","title":"Malicious Software Prevention","description":"Controls are implemented to prevent or detect and act upon the introduction of malicious software.","risk_level":"High"},
  {"id":"CC6.7","category":"Common Criteria","title":"Data Transmission Controls","description":"The organization restricts the transmission, movement, and removal of information.","risk_level":"High"},
  {"id":"CC6.8","category":"Common Criteria","title":"Vulnerability Management","description":"The organization manages vulnerabilities in system components.","risk_level":"High"},
  {"id":"CC7.1","category":"Common Criteria","title":"Threat Detection","description":"The organization uses detection and monitoring procedures to identify changes to configurations.","risk_level":"High"},
  {"id":"CC7.2","category":"Common Criteria","title":"Security Incident Monitoring","description":"The organization monitors infrastructure and software for anomalies that indicate malicious acts.","risk_level":"High"},
  {"id":"CC7.3","category":"Common Criteria","title":"Incident Evaluation","description":"Detected security events are evaluated to determine whether they could become security incidents.","risk_level":"High"},
  {"id":"CC7.4","category":"Common Criteria","title":"Incident Response","description":"Security incidents are identified and responded to using defined response procedures.","risk_level":"High"},
  {"id":"CC7.5","category":"Common Criteria","title":"Post-Incident Review","description":"After security incidents, root causes are identified and corrective actions are taken.","risk_level":"Medium"},
  {"id":"CC8.1","category":"Common Criteria","title":"Change Management","description":"The organization authorizes, designs, develops/acquires, configures, tests, and deploys infrastructure changes.","risk_level":"High"},
  {"id":"CC9.1","category":"Common Criteria","title":"Risk Mitigation","description":"The organization identifies, selects, and develops risk mitigation activities.","risk_level":"Medium"},
  {"id":"CC9.2","category":"Common Criteria","title":"Vendor Risk Management","description":"The organization assesses and manages risks associated with vendors and business partners.","risk_level":"High"},
  {"id":"A1.1","category":"Availability","title":"Availability Objectives","description":"The organization maintains, monitors, and evaluates current processing capacity.","risk_level":"High"},
  {"id":"A1.2","category":"Availability","title":"Environmental Protections","description":"Environmental protections, software, data backup, and recovery infrastructure are authorized.","risk_level":"High"},
  {"id":"A1.3","category":"Availability","title":"Recovery Testing","description":"Recovery plan procedures supporting system recovery are tested to meet objectives.","risk_level":"High"},
  {"id":"C1.1","category":"Confidentiality","title":"Confidential Information Identification","description":"The organization identifies and maintains confidential information.","risk_level":"High"},
  {"id":"C1.2","category":"Confidentiality","title":"Confidential Information Disposal","description":"The organization disposes of confidential information to meet the entity's objectives.","risk_level":"High"},
  {"id":"PI1.1","category":"Processing Integrity","title":"Processing Completeness","description":"Processing is complete, valid, accurate, timely, and authorized.","risk_level":"High"},
  {"id":"PI1.2","category":"Processing Integrity","title":"System Inputs","description":"Inputs to the system are complete, accurate, and authorized.","risk_level":"Medium"},
  {"id":"PI1.3","category":"Processing Integrity","title":"System Outputs","description":"System outputs are complete, accurate, and distributed to authorized personnel.","risk_level":"Medium"},
  {"id":"PI1.4","category":"Processing Integrity","title":"Processing Error Detection","description":"Errors in processing are identified and corrected in a timely manner.","risk_level":"Medium"},
  {"id":"PI1.5","category":"Processing Integrity","title":"Output Reconciliation","description":"Outputs are reconciled to source data to detect errors.","risk_level":"Medium"},
  {"id":"P1.1","category":"Privacy","title":"Privacy Notice","description":"The organization provides notice to data subjects about collection and use of personal information.","risk_level":"High"},
  {"id":"P2.1","category":"Privacy","title":"Data Subject Choice","description":"The organization communicates choices available to data subjects regarding personal information.","risk_level":"High"},
  {"id":"P3.1","category":"Privacy","title":"Collection Limitation","description":"Personal information is collected consistent with the entity's privacy notice.","risk_level":"High"},
  {"id":"P4.1","category":"Privacy","title":"Data Use Limitation","description":"Personal information is used, retained, and disposed of consistently with stated purpose.","risk_level":"High"},
  {"id":"P5.1","category":"Privacy","title":"Data Access Rights","description":"Data subjects are provided access to their personal information for review and correction.","risk_level":"Medium"},
  {"id":"P6.1","category":"Privacy","title":"Disclosure to Third Parties","description":"Personal information is disclosed to third parties consistent with stated privacy notice.","risk_level":"High"},
  {"id":"P7.1","category":"Privacy","title":"Data Quality","description":"The organization maintains accurate, complete, and relevant personal information.","risk_level":"Medium"},
  {"id":"P8.1","category":"Privacy","title":"Privacy Complaints","description":"The organization addresses privacy complaints and disputes in a timely manner.","risk_level":"Medium"},
  {"id":"SM1.1","category":"Security Monitoring","title":"Logging Infrastructure","description":"Centralized logging captures authentication, authorization, and data access events.","risk_level":"High"},
  {"id":"SM1.2","category":"Security Monitoring","title":"Log Retention","description":"Audit logs are retained for minimum 12 months with 3 months online availability.","risk_level":"High"},
  {"id":"SM1.3","category":"Security Monitoring","title":"Intrusion Detection","description":"IDS/IPS systems monitor network traffic for suspicious patterns.","risk_level":"High"},
  {"id":"SM1.4","category":"Security Monitoring","title":"Security Alerts","description":"Security alerts are routed to responsible personnel with defined SLAs for response.","risk_level":"High"}
];

// ─── POLICY TEMPLATES ─────────────────────────────────────────────────────────

const POLICY_TEMPLATES = {
  security: {
    id: 'security',
    title: 'Information Security Policy',
    icon: '🔐',
    content: `INFORMATION SECURITY POLICY
{{COMPANY_NAME}} | Version 1.0 | Effective {{YEAR}}

1. PURPOSE AND SCOPE
This Information Security Policy establishes the framework for protecting {{COMPANY_NAME}}'s information assets, systems, and data. This policy applies to all employees, contractors, consultants, temporary workers, and other workers at {{COMPANY_NAME}}, including all personnel affiliated with third parties who access company systems. Questions regarding this policy should be directed to {{SECURITY_CONTACT}}.

2. INFORMATION CLASSIFICATION
{{COMPANY_NAME}} classifies information into four categories to ensure appropriate handling:

  Public: Information approved for public disclosure. No special handling required.
  Internal: Information for internal use only. Restricted from external parties without authorization.
  Confidential: Sensitive business information. Access limited to those with a need-to-know. Includes customer data, financial records, and strategic plans.
  Restricted: Highest sensitivity. Includes credentials, cryptographic keys, PII, and regulated data. Requires encryption at all times.

3. ACCESS CONTROLS
Access to {{COMPANY_NAME}} systems and data shall be granted on a least-privilege basis. All access requests must be approved by the employee's manager and the security team. Multi-factor authentication (MFA) is mandatory for all user accounts accessing company systems. Privileged accounts require additional approval and are subject to enhanced monitoring.

4. ENCRYPTION REQUIREMENTS
All data classified as Confidential or Restricted must be encrypted in transit using TLS 1.2 or higher. Data at rest must be encrypted using AES-256 or equivalent. Cryptographic keys must be managed through an approved key management system. SSL certificates must be renewed before expiration and monitored continuously.

5. INCIDENT REPORTING
All security incidents must be reported immediately to {{SECURITY_CONTACT}}. An incident is defined as any event that compromises the confidentiality, integrity, or availability of company information or systems. Employees must not attempt to investigate or remediate incidents independently. {{COMPANY_NAME}} maintains a formal Incident Response Plan that governs response procedures, escalation paths, and breach notification requirements.

6. ACCEPTABLE USE
Company systems and resources must be used for legitimate business purposes. Personal use must not interfere with business operations or security controls. Employees must not install unauthorized software, share credentials, or attempt to bypass security controls. Violations of this policy may result in disciplinary action up to and including termination.

7. REVIEW AND COMPLIANCE
This policy will be reviewed annually by the security team and updated as needed. Compliance with this policy is mandatory. {{COMPANY_NAME}} conducts periodic security assessments to verify compliance. Any exceptions require written approval from the CISO or designated security officer at {{SECURITY_CONTACT}}.

Document Owner: Security Team | {{COMPANY_NAME}} | {{DOMAIN}} | {{YEAR}}`
  },

  access_control: {
    id: 'access_control',
    title: 'Access Control Policy',
    icon: '🔑',
    content: `ACCESS CONTROL POLICY
{{COMPANY_NAME}} | Version 1.0 | Effective {{YEAR}}

1. PURPOSE
This Access Control Policy defines requirements for managing logical access to {{COMPANY_NAME}} systems, applications, and data. The policy ensures that access is granted based on business need, principle of least privilege, and role-based authorization. Security questions: {{SECURITY_CONTACT}}.

2. LEAST PRIVILEGE PRINCIPLE
All users at {{COMPANY_NAME}} are granted the minimum level of access required to perform their job functions. Access rights are reviewed quarterly and adjusted to reflect current job responsibilities. Excessive permissions must be removed within 5 business days of identification.

3. ROLE-BASED ACCESS CONTROL (RBAC)
Access to systems is governed by predefined roles aligned to job functions. Roles are defined, documented, and approved by system owners. Users may not accumulate roles beyond their job requirements. Role definitions are reviewed annually and updated to reflect organizational changes.

4. MULTI-FACTOR AUTHENTICATION (MFA)
MFA is required for all user accounts accessing {{COMPANY_NAME}} systems. This includes: all production systems, administrative consoles, VPN access, cloud provider consoles, and code repositories. Hardware tokens or authenticator apps are acceptable MFA methods. SMS-based MFA is discouraged for privileged accounts.

5. QUARTERLY ACCESS REVIEWS
{{COMPANY_NAME}} conducts formal access reviews every quarter. System owners are responsible for certifying that all user access remains appropriate. Reviewers must confirm or revoke access within the review window. Results are documented and retained for audit purposes. Contact {{SECURITY_CONTACT}} for review coordination.

6. TERMINATION AND OFFBOARDING
Upon employee termination, all access must be revoked within 2 hours for voluntary departures and immediately for involuntary terminations. The IT and HR teams coordinate offboarding. Shared credentials must be rotated immediately upon termination. Contractors and third-party access is reviewed upon contract end.

7. PRIVILEGED ACCOUNT MANAGEMENT
Privileged accounts (administrator, root, service accounts) require separate approval from the security team. Privileged access must use dedicated accounts distinct from standard user accounts. All privileged account activity is logged and reviewed monthly. Shared privileged accounts are prohibited except for documented exceptions approved by {{SECURITY_CONTACT}}.

8. SERVICE ACCOUNT CONTROLS
Service accounts must be created with a documented business justification. Service account passwords must be complex (24+ characters), stored in an approved secrets manager, and rotated annually. Service accounts must not be used for interactive logins.

Document Owner: Security Team | {{COMPANY_NAME}} | {{DOMAIN}} | {{YEAR}}`
  },

  incident_response: {
    id: 'incident_response',
    title: 'Incident Response Plan',
    icon: '🚨',
    content: `INCIDENT RESPONSE PLAN
{{COMPANY_NAME}} | Version 1.0 | Effective {{YEAR}}

1. PURPOSE AND SCOPE
This Incident Response Plan (IRP) defines {{COMPANY_NAME}}'s procedures for detecting, responding to, and recovering from security incidents. This plan applies to all systems, data, and personnel at {{COMPANY_NAME}} and is coordinated by the designated Incident Commander. Primary contact: {{SECURITY_CONTACT}}.

2. SEVERITY LEVELS AND RESPONSE TIMELINES

  P1 — Critical (Response: 1 hour)
  Examples: Active data breach, ransomware, complete service outage, confirmed unauthorized access to customer data. Requires immediate escalation to executive leadership and potential regulatory notification.

  P2 — High (Response: 4 hours)
  Examples: Suspected data breach, significant service degradation, compromise of privileged account. Requires senior security team involvement and customer communication assessment.

  P3 — Medium (Response: 24 hours)
  Examples: Malware detection on endpoint, unauthorized access attempt, policy violation. Requires security team investigation and documentation.

  P4 — Low (Response: 72 hours)
  Examples: Phishing email reported, minor policy violation, informational alerts. Requires logging and trend monitoring.

3. INCIDENT COMMANDER ROLE
The Incident Commander (IC) is responsible for coordinating all incident response activities. The IC has authority to engage any company resource required to respond to an incident. The IC role defaults to the Head of Security and can be delegated as needed. Contact the IC via {{SECURITY_CONTACT}}.

4. INCIDENT RESPONSE PHASES

  Detection and Reporting: Security events are detected via automated monitoring, employee reports, or third-party notification. All incidents are reported to {{SECURITY_CONTACT}} immediately.

  Triage and Classification: The security team assesses severity, impact, and scope within the response SLA. Severity classification determines escalation path.

  Containment: Immediate steps to limit damage. May include isolating systems, revoking credentials, blocking network traffic, or engaging cloud provider support.

  Eradication and Recovery: Remove threat, patch vulnerabilities, restore systems from clean backups, verify integrity before returning to production.

  Post-Incident Review: Mandatory within 5 business days of incident resolution. Root cause analysis documented and corrective actions tracked to completion.

5. BREACH NOTIFICATION
{{COMPANY_NAME}} will notify affected customers within 72 hours of confirming a data breach, in compliance with applicable regulations. Regulatory notifications are coordinated by Legal and the security team. Notification templates are maintained by {{SECURITY_CONTACT}}.

Document Owner: Security Team | {{COMPANY_NAME}} | {{DOMAIN}} | {{YEAR}}`
  },

  change_management: {
    id: 'change_management',
    title: 'Change Management Policy',
    icon: '⚙️',
    content: `CHANGE MANAGEMENT POLICY
{{COMPANY_NAME}} | Version 1.0 | Effective {{YEAR}}

1. PURPOSE
This Change Management Policy governs the process for requesting, approving, testing, implementing, and reviewing changes to {{COMPANY_NAME}}'s production systems, infrastructure, and applications. This policy ensures changes are made in a controlled manner to minimize risk and maintain system stability. Contact {{SECURITY_CONTACT}} for policy questions.

2. CHANGE TYPES

  Standard Changes: Pre-approved, low-risk, routine changes following an established procedure (e.g., applying tested security patches, scaling infrastructure within defined parameters). No CAB review required.

  Normal Changes: Changes requiring full CAB review and approval. Must be submitted at least 48 hours before the planned deployment window. Includes all feature releases, configuration changes, and new integrations.

  Emergency Changes: Urgent changes required to resolve a critical incident or security vulnerability. May bypass standard approval process with post-implementation review. Requires approval from two members of senior leadership or security team. Emergency changes must be documented and reviewed within 24 hours.

3. CHANGE ADVISORY BOARD (CAB)
The Change Advisory Board (CAB) reviews and approves Normal changes. CAB membership includes representatives from Engineering, Security, Operations, and Product. CAB meets weekly to review pending changes. The CAB chair has authority to approve or reject changes. Security-related changes require explicit approval from {{SECURITY_CONTACT}}.

4. TESTING REQUIREMENTS
All Normal and Emergency changes must be tested in a non-production environment before deployment. Testing must include functional verification, security impact assessment, and rollback procedure validation. Test results must be documented and attached to the change request.

5. ROLLBACK PROCEDURES
Every change must include a documented rollback plan before deployment approval is granted. Rollback procedures must be tested where feasible. The deployment team must be prepared to execute rollback within 30 minutes of detecting a critical issue post-deployment.

6. DEPLOYMENT WINDOWS
Standard deployment windows for production changes are Tuesday through Thursday, 10:00 AM — 2:00 PM local time. Changes outside this window require additional approval. No deployments are permitted during blackout periods (end of quarter, major customer events) without executive approval.

7. CONFIGURATION MANAGEMENT
All infrastructure and application configurations are managed as code and stored in version-controlled repositories. Configuration changes follow the same approval workflow as code changes. Configuration drift is detected automatically and alerts are routed to {{SECURITY_CONTACT}} and the Operations team for remediation.

Document Owner: Engineering & Security Team | {{COMPANY_NAME}} | {{DOMAIN}} | {{YEAR}}`
  }
};

// ─── TRANSLATIONS ──────────────────────────────────────────────────────────────

const TRANSLATIONS = {
  en: {
    tagline: 'SOC2 compliance for startups',
    step1: 'Profile',
    step2: 'Assessment',
    step3: 'Report',
    profileTitle: 'Company Profile',
    profileSubtitle: 'Tell us about your organization to personalize your SOC2 assessment.',
    companyName: 'Company Name',
    domain: 'Domain',
    securityEmail: 'Security Contact Email',
    companySize: 'Company Size',
    industry: 'Industry',
    size1: '1–10 employees',
    size2: '11–50 employees',
    size3: '51–200 employees',
    size4: '200+ employees',
    ind1: 'SaaS',
    ind2: 'Fintech',
    ind3: 'Healthcare',
    ind4: 'Other',
    startBtn: 'Start Assessment',
    checklistTitle: 'SOC2 Controls Assessment',
    checklistSubtitle: 'Review and check each control your organization has implemented.',
    filterAll: 'All',
    progressLabel: 'controls complete',
    readinessScore: 'SOC2 Readiness Score',
    riskHigh: 'High',
    riskMed: 'Medium',
    riskLow: 'Low',
    backBtn: 'Back',
    nextBtn: 'Next: View Report',
    reportTitle: 'Compliance Report',
    reportSubtitle: 'Your SOC2 readiness summary and policy documents.',
    scoreLabel: 'SOC2 Readiness Score',
    checkedControls: 'Controls Implemented',
    policiesTitle: 'Policy Templates',
    policiesSubtitle: 'Download audit-ready policy documents tailored to your organization.',
    previewBtn: 'Preview',
    downloadAllBtn: 'Download All Policies (PDF)',
    exportBtn: 'Export Compliance Report (PDF)',
    backToChecklist: 'Back to Checklist',
    paywallTitle: 'Unlock Your SOC2 Report',
    paywallSub: 'One-time payment, yours forever',
    paywallBullet1: 'Full SOC2 compliance report PDF',
    paywallBullet2: 'All 4 policy templates (ready to customize)',
    paywallBullet3: 'Audit-ready documentation package',
    paywallBullet4: 'Lifetime access to updates',
    payBtn: 'Pay $149 — Unlock Now',
    subBtn: '$299/month — Ongoing Compliance',
    demoBtn: 'Skip (Demo Mode)',
    closeBtn: 'Close',
    previewTitle: 'Policy Preview',
    gradeLabel: 'Grade',
    totalControls: 'Total Controls',
    generating: 'Generating PDF...',
    pdfSuccess: 'PDF downloaded successfully!',
    requiredField: 'Please fill in all required fields.',
    companyPlaceholder: 'Acme Corp',
    domainPlaceholder: 'acme.com',
    emailPlaceholder: 'security@acme.com',
  },
  es: {
    tagline: 'Cumplimiento SOC2 para startups',
    step1: 'Perfil',
    step2: 'Evaluación',
    step3: 'Informe',
    profileTitle: 'Perfil de la Empresa',
    profileSubtitle: 'Cuéntanos sobre tu organización para personalizar tu evaluación SOC2.',
    companyName: 'Nombre de la Empresa',
    domain: 'Dominio',
    securityEmail: 'Correo de Contacto de Seguridad',
    companySize: 'Tamaño de la Empresa',
    industry: 'Industria',
    size1: '1–10 empleados',
    size2: '11–50 empleados',
    size3: '51–200 empleados',
    size4: '200+ empleados',
    ind1: 'SaaS',
    ind2: 'Fintech',
    ind3: 'Salud',
    ind4: 'Otro',
    startBtn: 'Iniciar Evaluación',
    checklistTitle: 'Evaluación de Controles SOC2',
    checklistSubtitle: 'Revisa y marca cada control que tu organización ha implementado.',
    filterAll: 'Todos',
    progressLabel: 'controles completados',
    readinessScore: 'Puntuación de Preparación SOC2',
    riskHigh: 'Alto',
    riskMed: 'Medio',
    riskLow: 'Bajo',
    backBtn: 'Atrás',
    nextBtn: 'Siguiente: Ver Informe',
    reportTitle: 'Informe de Cumplimiento',
    reportSubtitle: 'Tu resumen de preparación SOC2 y documentos de políticas.',
    scoreLabel: 'Puntuación de Preparación SOC2',
    checkedControls: 'Controles Implementados',
    policiesTitle: 'Plantillas de Políticas',
    policiesSubtitle: 'Descarga documentos de políticas listos para auditoría adaptados a tu organización.',
    previewBtn: 'Vista Previa',
    downloadAllBtn: 'Descargar Todas las Políticas (PDF)',
    exportBtn: 'Exportar Informe de Cumplimiento (PDF)',
    backToChecklist: 'Volver a la Lista',
    paywallTitle: 'Desbloquea tu Informe SOC2',
    paywallSub: 'Pago único, tuyo para siempre',
    paywallBullet1: 'Informe completo de cumplimiento SOC2 en PDF',
    paywallBullet2: 'Las 4 plantillas de políticas (listas para personalizar)',
    paywallBullet3: 'Paquete de documentación listo para auditoría',
    paywallBullet4: 'Acceso de por vida a actualizaciones',
    payBtn: 'Pagar $149 — Desbloquear Ahora',
    subBtn: '$299/mes — Cumplimiento Continuo',
    demoBtn: 'Omitir (Modo Demo)',
    closeBtn: 'Cerrar',
    previewTitle: 'Vista Previa de Política',
    gradeLabel: 'Calificación',
    totalControls: 'Controles Totales',
    generating: 'Generando PDF...',
    pdfSuccess: '¡PDF descargado con éxito!',
    requiredField: 'Por favor completa todos los campos requeridos.',
    companyPlaceholder: 'Mi Empresa',
    domainPlaceholder: 'miempresa.com',
    emailPlaceholder: 'seguridad@miempresa.com',
  }
};

// ─── APPLICATION STATE ─────────────────────────────────────────────────────────

let appState = {
  currentStep: 1,
  language: 'en',
  profile: {},
  checkedControls: new Set(),
  activeCategory: 'All',
  pdfUnlocked: false,
  activePolicyPreview: null,
};

// ─── LOCALSTORAGE HELPERS ──────────────────────────────────────────────────────

function saveProfile(profile) {
  localStorage.setItem('certley_profile', JSON.stringify(profile));
}

function loadProfile() {
  try {
    return JSON.parse(localStorage.getItem('certley_profile') || '{}');
  } catch { return {}; }
}

function saveProgress(checked) {
  localStorage.setItem('certley_progress', JSON.stringify([...checked]));
}

function loadProgress() {
  try {
    return new Set(JSON.parse(localStorage.getItem('certley_progress') || '[]'));
  } catch { return new Set(); }
}

function saveLanguage(lang) {
  localStorage.setItem('certley_language', lang);
}

function loadLanguage() {
  return localStorage.getItem('certley_language') || 'en';
}

function savePdfUnlocked(val) {
  localStorage.setItem('certley_pdf_unlocked', val ? '1' : '0');
}

function loadPdfUnlocked() {
  return localStorage.getItem('certley_pdf_unlocked') === '1';
}

// ─── TRANSLATION HELPER ────────────────────────────────────────────────────────

function t(key) {
  return TRANSLATIONS[appState.language][key] || TRANSLATIONS.en[key] || key;
}

// ─── SCORE CALCULATION ─────────────────────────────────────────────────────────

function calcScore() {
  const total = SOC2_CONTROLS.length;
  const checked = appState.checkedControls.size;
  return total > 0 ? Math.round((checked / total) * 100) : 0;
}

function getGrade(score) {
  if (score >= 90) return { letter: 'A', color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/30' };
  if (score >= 75) return { letter: 'B', color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/30' };
  if (score >= 60) return { letter: 'C', color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/30' };
  if (score >= 40) return { letter: 'D', color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/30' };
  return { letter: 'F', color: 'text-red-500', bg: 'bg-red-500/10 border-red-500/30' };
}

// ─── POLICY RENDERING ──────────────────────────────────────────────────────────

function renderPolicy(templateId) {
  const template = POLICY_TEMPLATES[templateId];
  if (!template) return '';
  const p = appState.profile;
  const year = new Date().getFullYear();
  return template.content
    .replace(/\{\{COMPANY_NAME\}\}/g, p.companyName || 'Your Company')
    .replace(/\{\{DOMAIN\}\}/g, p.domain || 'yourcompany.com')
    .replace(/\{\{SECURITY_CONTACT\}\}/g, p.securityEmail || 'security@yourcompany.com')
    .replace(/\{\{YEAR\}\}/g, year);
}

// ─── STRIPE / PAYWALL ─────────────────────────────────────────────────────────

function initiateStripeCheckout(amount, type = 'one-time') {
  const pk = 'pk_test_51placeholder';
  console.log('[Certley] Stripe Checkout initiated:', {
    amount,
    type,
    currency: 'usd',
    publicKey: pk,
    description: type === 'monthly' ? 'Certley Ongoing Compliance' : 'Certley SOC2 Report',
    timestamp: new Date().toISOString(),
  });
  // In production, replace with: stripe.redirectToCheckout({ sessionId: '...' })
  showToast(`Stripe checkout would open for $${amount}${type === 'monthly' ? '/mo' : ''} (test mode)`);
}

function demoUnlock() {
  appState.pdfUnlocked = true;
  savePdfUnlocked(true);
  closePaywall();
  showToast('Demo mode: PDF export unlocked!');
  renderStep3();
}

function showPaywall() {
  document.getElementById('paywall-modal').classList.remove('hidden');
}

function closePaywall() {
  document.getElementById('paywall-modal').classList.add('hidden');
}

// ─── PDF GENERATION (jsPDF) ───────────────────────────────────────────────────

function generatePDF() {
  if (!appState.pdfUnlocked) {
    showPaywall();
    return;
  }

  showToast(t('generating'));

  setTimeout(() => {
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      const margin = 20;
      const colW = pageW - margin * 2;
      let y = margin;

      const addPage = () => {
        addFooter();
        doc.addPage();
        y = margin;
      };

      const checkY = (needed = 10) => {
        if (y + needed > pageH - 25) addPage();
      };

      const addFooter = () => {
        doc.setFontSize(8);
        doc.setTextColor(120, 120, 140);
        doc.text('Generated by Certley | certley.io', margin, pageH - 10);
        doc.text(`Page ${doc.internal.getCurrentPageInfo().pageNumber}`, pageW - margin, pageH - 10, { align: 'right' });
      };

      // ── Header ──
      doc.setFillColor(99, 102, 241);
      doc.rect(0, 0, pageW, 18, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(255, 255, 255);
      doc.text('CERTLEY', margin, 12);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.text('SOC2 Compliance Report', margin + 38, 12);
      const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
      doc.text(dateStr, pageW - margin, 12, { align: 'right' });
      y = 28;

      // ── Company Info ──
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 30, 50);
      doc.text(appState.profile.companyName || 'Your Company', margin, y);
      y += 8;
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 100, 120);
      doc.text(`Domain: ${appState.profile.domain || 'N/A'}  |  Industry: ${appState.profile.industry || 'N/A'}  |  Size: ${appState.profile.companySize || 'N/A'}`, margin, y);
      y += 12;

      // ── Score Box ──
      const score = calcScore();
      const grade = getGrade(score);
      const gradeColors = { A: [74, 222, 128], B: [74, 222, 128], C: [250, 204, 21], D: [248, 113, 113], F: [239, 68, 68] };
      const gc = gradeColors[grade.letter];
      doc.setFillColor(245, 245, 255);
      doc.roundedRect(margin, y, colW, 30, 3, 3, 'F');
      doc.setFontSize(28);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(gc[0], gc[1], gc[2]);
      doc.text(`${score}%`, margin + 8, y + 20);
      doc.setFontSize(12);
      doc.setTextColor(30, 30, 50);
      doc.text('SOC2 Readiness Score', margin + 40, y + 12);
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 120);
      doc.text(`Grade: ${grade.letter}  |  ${appState.checkedControls.size} of ${SOC2_CONTROLS.length} controls implemented`, margin + 40, y + 21);
      y += 38;

      // ── Implemented Controls ──
      checkY(15);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 30, 50);
      doc.text('Implemented Controls', margin, y);
      y += 8;

      const categories = [...new Set(SOC2_CONTROLS.map(c => c.category))];
      categories.forEach(cat => {
        const catControls = SOC2_CONTROLS.filter(c => c.category === cat);
        const checkedInCat = catControls.filter(c => appState.checkedControls.has(c.id));
        if (checkedInCat.length === 0) return;

        checkY(12);
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(99, 102, 241);
        doc.text(`${cat} (${checkedInCat.length}/${catControls.length})`, margin, y);
        y += 6;

        checkedInCat.forEach(ctrl => {
          checkY(10);
          doc.setFontSize(9);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(30, 30, 50);
          doc.text(`[${ctrl.id}] ${ctrl.title}`, margin + 4, y);
          y += 5;
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(90, 90, 110);
          const lines = doc.splitTextToSize(ctrl.description, colW - 8);
          lines.forEach(line => {
            checkY(5);
            doc.text(line, margin + 4, y);
            y += 4.5;
          });
          y += 2;
        });
        y += 4;
      });

      // ── Policy Templates ──
      Object.values(POLICY_TEMPLATES).forEach(tmpl => {
        addPage();
        y = 28;
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(99, 102, 241);
        doc.text(tmpl.title, margin, y);
        y += 10;

        const renderedText = renderPolicy(tmpl.id);
        doc.setFontSize(8.5);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(40, 40, 60);
        const lines = doc.splitTextToSize(renderedText, colW);
        lines.forEach(line => {
          checkY(5);
          doc.text(line, margin, y);
          y += 4.5;
        });
      });

      addFooter();

      const companySlug = (appState.profile.companyName || 'company').toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      const today = new Date().toISOString().split('T')[0];
      doc.save(`certley-soc2-report-${companySlug}-${today}.pdf`);
      showToast(t('pdfSuccess'));
    } catch (err) {
      console.error('[Certley] PDF generation error:', err);
      showToast('PDF generation failed. Check console for details.');
    }
  }, 100);
}

// ─── TOAST NOTIFICATION ────────────────────────────────────────────────────────

function showToast(message) {
  const existing = document.getElementById('certley-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'certley-toast';
  toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-6 py-3 rounded-xl shadow-2xl z-50 text-sm font-medium transition-all duration-300 opacity-0';
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove('opacity-0');
    toast.classList.add('opacity-100');
  });

  setTimeout(() => {
    toast.classList.remove('opacity-100');
    toast.classList.add('opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ─── STEP NAVIGATION ──────────────────────────────────────────────────────────

function goToStep(n) {
  if (n === 2 && appState.currentStep === 1) {
    if (!validateProfile()) return;
  }
  appState.currentStep = n;
  renderApp();
}

// ─── PROFILE VALIDATION ────────────────────────────────────────────────────────

function validateProfile() {
  const name = document.getElementById('f-company-name')?.value?.trim();
  const domain = document.getElementById('f-domain')?.value?.trim();
  const email = document.getElementById('f-security-email')?.value?.trim();
  const size = document.getElementById('f-company-size')?.value;
  const industry = document.getElementById('f-industry')?.value;

  if (!name || !domain || !email || !size || !industry) {
    showToast(t('requiredField'));
    return false;
  }

  appState.profile = { companyName: name, domain, securityEmail: email, companySize: size, industry };
  saveProfile(appState.profile);
  return true;
}

// ─── POLICY PREVIEW MODAL ─────────────────────────────────────────────────────

function showPolicyPreview(templateId) {
  appState.activePolicyPreview = templateId;
  const rendered = renderPolicy(templateId);
  const tmpl = POLICY_TEMPLATES[templateId];
  const modal = document.getElementById('policy-preview-modal');
  const title = document.getElementById('policy-preview-title');
  const content = document.getElementById('policy-preview-content');
  title.textContent = tmpl.title;
  content.textContent = rendered;
  modal.classList.remove('hidden');
}

function closePolicyPreview() {
  document.getElementById('policy-preview-modal').classList.add('hidden');
  appState.activePolicyPreview = null;
}

// ─── LANGUAGE TOGGLE ──────────────────────────────────────────────────────────

function toggleLanguage() {
  appState.language = appState.language === 'en' ? 'es' : 'en';
  saveLanguage(appState.language);
  renderApp();
}

// ─── RENDER: STEP INDICATOR ───────────────────────────────────────────────────

function renderStepIndicator() {
  const steps = [
    { n: 1, label: t('step1') },
    { n: 2, label: t('step2') },
    { n: 3, label: t('step3') },
  ];

  return `<div class="flex items-center justify-center gap-0 mb-10 select-none" role="navigation" aria-label="Progress">
    ${steps.map((s, i) => {
      const isActive = appState.currentStep === s.n;
      const isDone = appState.currentStep > s.n;
      const canClick = s.n < appState.currentStep || (s.n === 2 && Object.keys(appState.profile).length > 0);

      const circleClass = isActive
        ? 'w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm ring-4 ring-indigo-500/30'
        : isDone
        ? 'w-9 h-9 rounded-full bg-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-sm'
        : 'w-9 h-9 rounded-full bg-[#18181c] border border-gray-700 flex items-center justify-center text-gray-500 font-bold text-sm';

      const labelClass = isActive ? 'text-white font-semibold' : isDone ? 'text-indigo-400' : 'text-gray-500';
      const connector = i < steps.length - 1
        ? `<div class="w-16 h-px ${isDone ? 'bg-indigo-500/60' : 'bg-gray-700'} mx-2"></div>`
        : '';

      return `
        <button
          onclick="${canClick ? `goToStep(${s.n})` : ''}"
          class="flex items-center ${canClick ? 'cursor-pointer' : 'cursor-default'}"
          aria-current="${isActive ? 'step' : 'false'}"
          aria-label="Step ${s.n}: ${s.label}${isDone ? ' (completed)' : isActive ? ' (current)' : ''}"
        >
          <div class="flex flex-col items-center gap-1.5">
            <div class="${circleClass}">${isDone ? '✓' : s.n}</div>
            <span class="text-xs ${labelClass}">${s.label}</span>
          </div>
        </button>
        ${connector}
      `;
    }).join('')}
  </div>`;
}

// ─── RENDER: STEP 1 — PROFILE ─────────────────────────────────────────────────

function renderStep1() {
  const p = appState.profile;
  return `
    <div class="max-w-lg mx-auto">
      ${renderStepIndicator()}
      <div class="card p-8">
        <h2 class="text-2xl font-bold text-white mb-1">${t('profileTitle')}</h2>
        <p class="text-gray-400 text-sm mb-8">${t('profileSubtitle')}</p>

        <div class="space-y-5">
          <div>
            <label for="f-company-name" class="block text-sm font-medium text-gray-300 mb-1.5">
              ${t('companyName')} <span class="text-indigo-400">*</span>
            </label>
            <input
              id="f-company-name"
              type="text"
              placeholder="${t('companyPlaceholder')}"
              value="${p.companyName || ''}"
              class="input-field w-full"
              aria-required="true"
            />
          </div>

          <div>
            <label for="f-domain" class="block text-sm font-medium text-gray-300 mb-1.5">
              ${t('domain')} <span class="text-indigo-400">*</span>
            </label>
            <input
              id="f-domain"
              type="text"
              placeholder="${t('domainPlaceholder')}"
              value="${p.domain || ''}"
              class="input-field w-full"
              aria-required="true"
            />
          </div>

          <div>
            <label for="f-security-email" class="block text-sm font-medium text-gray-300 mb-1.5">
              ${t('securityEmail')} <span class="text-indigo-400">*</span>
            </label>
            <input
              id="f-security-email"
              type="email"
              placeholder="${t('emailPlaceholder')}"
              value="${p.securityEmail || ''}"
              class="input-field w-full"
              aria-required="true"
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label for="f-company-size" class="block text-sm font-medium text-gray-300 mb-1.5">
                ${t('companySize')} <span class="text-indigo-400">*</span>
              </label>
              <select id="f-company-size" class="input-field w-full" aria-required="true">
                <option value="" disabled ${!p.companySize ? 'selected' : ''}>Select...</option>
                <option value="1-10" ${p.companySize === '1-10' ? 'selected' : ''}>${t('size1')}</option>
                <option value="11-50" ${p.companySize === '11-50' ? 'selected' : ''}>${t('size2')}</option>
                <option value="51-200" ${p.companySize === '51-200' ? 'selected' : ''}>${t('size3')}</option>
                <option value="200+" ${p.companySize === '200+' ? 'selected' : ''}>${t('size4')}</option>
              </select>
            </div>

            <div>
              <label for="f-industry" class="block text-sm font-medium text-gray-300 mb-1.5">
                ${t('industry')} <span class="text-indigo-400">*</span>
              </label>
              <select id="f-industry" class="input-field w-full" aria-required="true">
                <option value="" disabled ${!p.industry ? 'selected' : ''}>Select...</option>
                <option value="SaaS" ${p.industry === 'SaaS' ? 'selected' : ''}>${t('ind1')}</option>
                <option value="Fintech" ${p.industry === 'Fintech' ? 'selected' : ''}>${t('ind2')}</option>
                <option value="Healthcare" ${p.industry === 'Healthcare' ? 'selected' : ''}>${t('ind3')}</option>
                <option value="Other" ${p.industry === 'Other' ? 'selected' : ''}>${t('ind4')}</option>
              </select>
            </div>
          </div>

          <button
            onclick="goToStep(2)"
            class="w-full btn-primary mt-2"
            aria-label="${t('startBtn')}"
          >
            ${t('startBtn')} →
          </button>
        </div>
      </div>
    </div>
  `;
}

// ─── RENDER: STEP 2 — CHECKLIST ───────────────────────────────────────────────

function renderStep2() {
  const score = calcScore();
  const checked = appState.checkedControls.size;
  const total = SOC2_CONTROLS.length;
  const grade = getGrade(score);

  const categories = ['All', ...new Set(SOC2_CONTROLS.map(c => c.category))];
  const filtered = appState.activeCategory === 'All'
    ? SOC2_CONTROLS
    : SOC2_CONTROLS.filter(c => c.category === appState.activeCategory);

  const riskBadge = (level) => {
    const map = {
      High: 'badge-high',
      Medium: 'badge-medium',
      Low: 'badge-low',
    };
    return `<span class="badge ${map[level] || 'badge-low'}" aria-label="Risk level: ${level}">${t(`risk${level.substring(0,3)}`)}</span>`;
  };

  return `
    <div class="max-w-3xl mx-auto">
      ${renderStepIndicator()}

      <!-- Score Bar -->
      <div class="card p-6 mb-6">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div>
            <p class="text-sm text-gray-400 mb-0.5">${t('readinessScore')}</p>
            <div class="flex items-baseline gap-3">
              <span class="text-4xl font-black ${grade.color}" aria-live="polite" aria-label="${score} percent">${score}%</span>
              <span class="text-xl font-bold ${grade.color} border ${grade.bg} px-2 py-0.5 rounded-lg" aria-label="Grade ${grade.letter}">${grade.letter}</span>
            </div>
          </div>
          <div class="text-right">
            <p class="text-sm text-gray-400">${checked} / ${total} ${t('progressLabel')}</p>
          </div>
        </div>
        <div class="w-full bg-gray-800 rounded-full h-3 overflow-hidden" role="progressbar" aria-valuenow="${score}" aria-valuemin="0" aria-valuemax="100" aria-label="SOC2 compliance progress">
          <div
            class="h-3 rounded-full progress-bar transition-all duration-500"
            style="width: ${score}%"
          ></div>
        </div>
      </div>

      <!-- Category Filters -->
      <div class="flex gap-2 flex-wrap mb-4" role="tablist" aria-label="Filter controls by category">
        ${categories.map(cat => {
          const isActive = appState.activeCategory === cat;
          const label = cat === 'All' ? t('filterAll') : cat;
          const catCount = cat === 'All' ? total : SOC2_CONTROLS.filter(c => c.category === cat).length;
          return `<button
            onclick="setCategory('${cat}')"
            class="px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${isActive ? 'bg-indigo-600 text-white' : 'bg-[#18181c] border border-gray-700 text-gray-400 hover:border-indigo-500/50 hover:text-gray-200'}"
            role="tab"
            aria-selected="${isActive}"
            aria-label="Filter: ${label} (${catCount} controls)"
          >${label} <span class="opacity-60">${catCount}</span></button>`;
        }).join('')}
      </div>

      <!-- Controls List -->
      <div class="space-y-3 mb-8" role="list" aria-label="SOC2 controls">
        ${filtered.map(ctrl => {
          const isChecked = appState.checkedControls.has(ctrl.id);
          return `
            <div class="card p-4 flex gap-4 items-start cursor-pointer group hover:border-indigo-500/40 transition-all ${isChecked ? 'border-indigo-500/30 bg-indigo-500/5' : ''}" onclick="toggleControl('${ctrl.id}')" role="listitem">
              <div class="pt-0.5 flex-shrink-0">
                <div class="w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${isChecked ? 'bg-indigo-600 border-indigo-600' : 'border-gray-600 group-hover:border-indigo-500/60'}"
                  role="checkbox"
                  aria-checked="${isChecked}"
                  aria-label="Mark ${ctrl.id} as implemented"
                  tabindex="0"
                  onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleControl('${ctrl.id}')}"
                >
                  ${isChecked ? '<svg class="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>' : ''}
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex flex-wrap items-center gap-2 mb-1">
                  <span class="text-xs font-mono text-indigo-400 font-medium">${ctrl.id}</span>
                  ${riskBadge(ctrl.risk_level)}
                </div>
                <p class="text-sm font-semibold text-gray-200 mb-0.5">${ctrl.title}</p>
                <p class="text-xs text-gray-500 leading-relaxed">${ctrl.description}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Navigation -->
      <div class="flex justify-between items-center">
        <button onclick="goToStep(1)" class="btn-secondary" aria-label="${t('backBtn')}">← ${t('backBtn')}</button>
        <button onclick="goToStep(3)" class="btn-primary" aria-label="${t('nextBtn')}">${t('nextBtn')} →</button>
      </div>
    </div>
  `;
}

// ─── RENDER: STEP 3 — REPORT ──────────────────────────────────────────────────

function renderStep3() {
  const score = calcScore();
  const grade = getGrade(score);
  const checked = appState.checkedControls.size;
  const total = SOC2_CONTROLS.length;
  const p = appState.profile;

  const scoreBarColor = score >= 75 ? '#4ade80' : score >= 60 ? '#facc15' : '#f87171';

  return `
    <div class="max-w-3xl mx-auto">
      ${renderStepIndicator()}

      <h2 class="text-2xl font-bold text-white mb-1">${t('reportTitle')}</h2>
      <p class="text-gray-400 text-sm mb-8">${t('reportSubtitle')}</p>

      <!-- Score Summary -->
      <div class="card p-6 mb-6">
        <div class="flex flex-col sm:flex-row gap-6 items-center">
          <div class="relative flex-shrink-0">
            <svg class="w-32 h-32 -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#1f2937" stroke-width="10"/>
              <circle
                cx="60" cy="60" r="50" fill="none"
                stroke="${scoreBarColor}"
                stroke-width="10"
                stroke-linecap="round"
                stroke-dasharray="${2 * Math.PI * 50}"
                stroke-dashoffset="${2 * Math.PI * 50 * (1 - score / 100)}"
                style="transition: stroke-dashoffset 1s ease"
              />
            </svg>
            <div class="absolute inset-0 flex flex-col items-center justify-center">
              <span class="text-3xl font-black ${grade.color}">${score}%</span>
              <span class="text-lg font-bold ${grade.color}">${grade.letter}</span>
            </div>
          </div>
          <div class="flex-1">
            <p class="text-xs text-gray-500 uppercase tracking-wider mb-1">${t('scoreLabel')}</p>
            <p class="text-gray-200 text-sm mb-4">${p.companyName || 'Your Company'} — ${p.industry || ''} | ${p.companySize || ''}</p>
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-[#101014] rounded-xl p-4 text-center">
                <p class="text-2xl font-bold text-white">${checked}</p>
                <p class="text-xs text-gray-400">${t('checkedControls')}</p>
              </div>
              <div class="bg-[#101014] rounded-xl p-4 text-center">
                <p class="text-2xl font-bold text-gray-400">${total - checked}</p>
                <p class="text-xs text-gray-400">Remaining</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Category Breakdown -->
      <div class="card p-6 mb-6">
        <h3 class="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Category Breakdown</h3>
        <div class="space-y-3">
          ${[...new Set(SOC2_CONTROLS.map(c => c.category))].map(cat => {
            const catControls = SOC2_CONTROLS.filter(c => c.category === cat);
            const catChecked = catControls.filter(c => appState.checkedControls.has(c.id)).length;
            const pct = Math.round((catChecked / catControls.length) * 100);
            const barColor = pct >= 75 ? 'bg-green-500' : pct >= 40 ? 'bg-yellow-500' : 'bg-red-500';
            return `
              <div>
                <div class="flex justify-between text-xs mb-1">
                  <span class="text-gray-300">${cat}</span>
                  <span class="text-gray-500">${catChecked}/${catControls.length}</span>
                </div>
                <div class="w-full bg-gray-800 rounded-full h-1.5" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                  <div class="h-1.5 rounded-full ${barColor} transition-all duration-500" style="width:${pct}%"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Policy Templates -->
      <div class="card p-6 mb-6">
        <h3 class="text-lg font-bold text-white mb-1">${t('policiesTitle')}</h3>
        <p class="text-sm text-gray-400 mb-5">${t('policiesSubtitle')}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${Object.values(POLICY_TEMPLATES).map(tmpl => `
            <div class="bg-[#101014] rounded-xl p-4 border border-gray-800 hover:border-indigo-500/30 transition-all">
              <div class="flex items-start gap-3">
                <span class="text-2xl flex-shrink-0" aria-hidden="true">${tmpl.icon}</span>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-semibold text-gray-200 mb-1">${tmpl.title}</p>
                  <button
                    onclick="showPolicyPreview('${tmpl.id}')"
                    class="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                    aria-label="Preview ${tmpl.title}"
                  >${t('previewBtn')}</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Actions -->
      <div class="flex flex-col sm:flex-row gap-3 mb-8">
        <button
          onclick="generatePDF()"
          class="flex-1 btn-primary flex items-center justify-center gap-2"
          aria-label="${t('exportBtn')}"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
          ${t('exportBtn')}
          ${!appState.pdfUnlocked ? '<span class="text-xs bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 px-2 py-0.5 rounded-full ml-1">$149</span>' : '<span class="text-xs bg-green-500/20 text-green-300 border border-green-500/30 px-2 py-0.5 rounded-full ml-1">Unlocked</span>'}
        </button>
        <button onclick="goToStep(2)" class="flex-1 btn-secondary" aria-label="${t('backToChecklist')}">← ${t('backToChecklist')}</button>
      </div>
    </div>
  `;
}

// ─── TOGGLE CONTROL ───────────────────────────────────────────────────────────

function toggleControl(id) {
  if (appState.checkedControls.has(id)) {
    appState.checkedControls.delete(id);
  } else {
    appState.checkedControls.add(id);
  }
  saveProgress(appState.checkedControls);
  renderApp();
}

function setCategory(cat) {
  appState.activeCategory = cat;
  renderApp();
}

// ─── MAIN RENDER ──────────────────────────────────────────────────────────────

function renderApp() {
  const lang = appState.language;
  const mainEl = document.getElementById('app-main');
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.textContent = lang === 'en' ? 'EN | ES' : 'ES | EN';

  let html = '';
  if (appState.currentStep === 1) html = renderStep1();
  else if (appState.currentStep === 2) html = renderStep2();
  else html = renderStep3();

  mainEl.innerHTML = html;

  // Restore focus management for accessibility
  const firstFocusable = mainEl.querySelector('input, button, select, [tabindex="0"]');
  if (firstFocusable && document.activeElement === document.body) {
    // Don't steal focus on category change etc — only on step change
  }
}

// ─── INIT ─────────────────────────────────────────────────────────────────────

function init() {
  // Restore persisted state
  appState.language = loadLanguage();
  appState.profile = loadProfile();
  appState.checkedControls = loadProgress();
  appState.pdfUnlocked = loadPdfUnlocked();

  // Restore step based on available data
  if (Object.keys(appState.profile).length > 0) {
    appState.currentStep = 1; // Always start at profile for review, user can navigate
  }

  // Initial render
  renderApp();

  // Close modals on backdrop click
  document.getElementById('paywall-modal').addEventListener('click', function(e) {
    if (e.target === this) closePaywall();
  });
  document.getElementById('policy-preview-modal').addEventListener('click', function(e) {
    if (e.target === this) closePolicyPreview();
  });

  // Keyboard accessibility: close modals on Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closePaywall();
      closePolicyPreview();
    }
  });
}

// Start app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
