// ============================================================
// CERTLEY — Policy Templates Module
// policies.js — Standalone reference module
// (Templates are also inlined in app.js for file:// compatibility)
// ============================================================

/**
 * Renders a policy template by substituting company profile variables.
 *
 * Variables:
 *   {{COMPANY_NAME}}   - Company name from profile
 *   {{DOMAIN}}         - Company domain
 *   {{SECURITY_CONTACT}} - Security contact email
 *   {{YEAR}}           - Current year (auto-inserted)
 *
 * @param {string} templateId - One of: security, access_control, incident_response, change_management
 * @param {object} profile    - { companyName, domain, securityEmail }
 * @returns {string} Rendered policy text
 */
function renderPolicyTemplate(templateId, profile = {}) {
  const template = POLICY_TEMPLATES[templateId];
  if (!template) throw new Error(`Unknown template: ${templateId}`);
  const year = new Date().getFullYear();
  return template.content
    .replace(/\{\{COMPANY_NAME\}\}/g, profile.companyName || 'Your Company')
    .replace(/\{\{DOMAIN\}\}/g, profile.domain || 'yourcompany.com')
    .replace(/\{\{SECURITY_CONTACT\}\}/g, profile.securityEmail || 'security@yourcompany.com')
    .replace(/\{\{YEAR\}\}/g, year);
}

const POLICY_TEMPLATES = {

  // ── Security Policy ──────────────────────────────────────────────────────────
  security: {
    id: 'security',
    title: 'Information Security Policy',
    icon: '🔐',
    wordCount: '~420 words',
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

  // ── Access Control Policy ────────────────────────────────────────────────────
  access_control: {
    id: 'access_control',
    title: 'Access Control Policy',
    icon: '🔑',
    wordCount: '~430 words',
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

  // ── Incident Response Plan ───────────────────────────────────────────────────
  incident_response: {
    id: 'incident_response',
    title: 'Incident Response Plan',
    icon: '🚨',
    wordCount: '~440 words',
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

  // ── Change Management Policy ─────────────────────────────────────────────────
  change_management: {
    id: 'change_management',
    title: 'Change Management Policy',
    icon: '⚙️',
    wordCount: '~450 words',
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

// Export for use in other contexts (Node.js, bundlers)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { POLICY_TEMPLATES, renderPolicyTemplate };
}
