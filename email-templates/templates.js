// EMAIL TEMPLATES
// Add a new template by copying one object inside EMAIL_TEMPLATES.
// Placeholders: {name}, {email}, {number}, {country}, {details}
window.EMAIL_TEMPLATES = {
  urgent: {
    name: "Urgent Hack",
    description: "For an account that is genuinely compromised or stolen.",
    subject: "URGENT: My WhatsApp Account Is Compromised",
    body: `From: {email}
To: support@whatsapp.com, accessibility@support.whatsapp.com

Hello WhatsApp Support Team,

I am contacting you because my WhatsApp account may have been compromised. I am concerned about unauthorized access to my private conversations and personal information.

My WhatsApp number is: {number}

Please help me secure the account and guide me through the official verification and recovery process. I can provide any information required to confirm ownership.

Additional details:
{details}

Thank you,
{name}`
  },
  business: {
    name: "Business Account",
    description: "For business accounts affecting work and customer communication.",
    subject: "Request for Review: WhatsApp Business Account",
    body: `From: {email}
To: support@whatsapp.com, accessibility@support.whatsapp.com

Dear WhatsApp Support,

My WhatsApp account connected to {number} is currently unavailable. I use this account for business communication, customer service and order coordination.

Please review the account status and let me know the reason for the restriction and the steps required to restore access, if eligible.

Additional details:
{details}

Thank you,
{name}`
  },
  family: {
    name: "Family Account",
    description: "For an account important to family communication.",
    subject: "Request for Review: Family WhatsApp Account",
    body: `From: {email}
To: support@whatsapp.com, accessibility@support.whatsapp.com

Dear WhatsApp Support,

My WhatsApp account ({number}) is unavailable, and it is an important way for me to stay in touch with my family.

Please review my account and advise whether access can be restored. I am happy to complete any required verification.

Additional details:
{details}

Thank you,
{name}`
  },
  legal: {
    name: "Formal Appeal",
    description: "A formal and respectful request for an account review.",
    subject: "Formal Appeal: Request to Review WhatsApp Account Restriction",
    body: `From: {email}
To: support@whatsapp.com, accessibility@support.whatsapp.com

FORMAL APPEAL

WhatsApp number: {number}

I am requesting a review of the restriction placed on my WhatsApp account. I believe this may have happened in error and would appreciate clarification of the reason.

Please review the account and provide the appropriate steps for appeal or verification.

Additional details:
{details}

Regards,
{name}`
  },
  emotional: {
    name: "Personal Appeal",
    description: "A personal, polite appeal explaining the impact of losing access.",
    subject: "Personal Appeal: Please Review My WhatsApp Account",
    body: `From: {email}
To: support@whatsapp.com, accessibility@support.whatsapp.com

Dear WhatsApp Team,

I am writing to request a review of my WhatsApp account, {number}. This account contains important conversations and helps me stay connected with people who matter to me.

I understand the importance of WhatsApp's rules. If I have made a mistake, please let me know so I can address it.

Additional details:
{details}

Thank you for your time and understanding,
{name}`
  },
  technical: {
    name: "Technical Issue",
    description: "For login, verification or technical account problems.",
    subject: "Technical Support Request: WhatsApp Account Issue",
    body: `From: {email}
To: support@whatsapp.com, accessibility@support.whatsapp.com

Hello WhatsApp Support,

I am experiencing a technical issue with my WhatsApp account: {number}.

Issue details:
{details}

Please advise how I can resolve this problem and complete any required verification.

Thank you,
{name}`
  },
  threat: {
    name: "Security Concern",
    description: "For suspected unauthorized access or account security concerns.",
    subject: "Security Concern: Please Help Secure My WhatsApp Account",
    body: `From: {email}
To: support@whatsapp.com, accessibility@support.whatsapp.com

SECURITY SUPPORT REQUEST

I am concerned that my WhatsApp account ({number}) may be at risk.

Please guide me through the official steps to secure the account, check for unauthorized access and recover access if necessary.

Additional details:
{details}

Sincerely,
{name}`
  },
  mistake: {
    name: "Mistaken Ban",
    description: "For users who believe their account was restricted by mistake.",
    subject: "Appeal Request: Please Review My WhatsApp Account",
    body: `From: {email}
To: support@whatsapp.com, accessibility@support.whatsapp.com

Hello WhatsApp Support,

I believe my WhatsApp account, {number}, may have been restricted by mistake. I respectfully request a review of the account.

Please let me know if further information or verification is required.

Additional details:
{details}

Thank you,
{name}`
  },
  russian: {
    name: "Russian Appeal",
    description: "Russian-language appeal template.",
    subject: "Пожалуйста, проверьте блокировку моего аккаунта WhatsApp",
    body: `От: {email}
Кому: support@whatsapp.com, accessibility@support.whatsapp.com

Здравствуйте, команда поддержки WhatsApp!

Прошу проверить статус моего аккаунта WhatsApp: {number}. Я считаю, что ограничение могло быть применено по ошибке.

Пожалуйста, сообщите причину ограничения и необходимые шаги для подтверждения владения аккаунтом и восстановления доступа, если это возможно.

Дополнительная информация:
{details}

Спасибо за помощь.
{name}`
  }
};
