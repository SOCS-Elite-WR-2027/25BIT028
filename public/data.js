window.SHIELDA_DATA = {
  brand: {
    name: "Shielda",
    tagline: "Stay Aware. Stay Secure. Stay Shielda.",
    welcome: "Welcome to Shielda."
  },
  dailyTips: [
    "Pause before you click. Verify the sender and the link first.",
    "Use a unique password for every important account.",
    "Turn on multi-factor authentication wherever possible.",
    "Never share OTPs, passwords, or banking PINs with anyone.",
    "Avoid sensitive transactions on public Wi-Fi.",
    "Keep your device and apps updated to patch security flaws.",
    "Check app permissions regularly and remove what is unnecessary."
  ],
  myths: [
    { myth: "Only big companies get targeted by cybercriminals.", fact: "Anyone can be targeted. Criminals often prefer easy targets, including individuals and students." },
    { myth: "Incognito mode makes me completely anonymous.", fact: "Incognito only limits local browsing history. Your network, ISP, and websites can still track activity." },
    { myth: "A strong password is enough on its own.", fact: "Strong passwords help, but multi-factor authentication adds a crucial extra layer of protection." },
    { myth: "If a message looks urgent, I should act immediately.", fact: "Urgency is a common scam tactic. Slow down and verify through an official channel." }
  ],
  glossary: [
    { term: "Phishing", def: "A scam where attackers impersonate trusted sources to steal information or money." },
    { term: "MFA", def: "Multi-Factor Authentication: an extra verification step beyond a password." },
    { term: "Malware", def: "Malicious software designed to damage, spy on, or take control of a device." },
    { term: "Ransomware", def: "Malware that locks files or systems and demands payment to restore access." },
    { term: "Social Engineering", def: "Manipulating people into revealing information or taking unsafe actions." },
    { term: "Digital Footprint", def: "The trail of data you leave behind through online activity." },
    { term: "OTP", def: "One-Time Password: a temporary code used for verification. Never share it." }
  ],
  modules: [
    {
      id: "phishing",
      icon: "🎣",
      category: "Threat Awareness",
      title: "Phishing Awareness",
      summary: "Spot fake messages and links before they trick you.",
      definition: "Phishing is a cyberattack where criminals pretend to be trusted people or organizations to steal personal information, money, or access.",
      explanation: "Phishing works by creating urgency or fear. You might receive an email, SMS, or social media message that looks real and asks you to click a link, download a file, or share sensitive details. The link often leads to a fake website designed to capture your credentials or install malware. Phishing can target anyone and often uses familiar logos, names, and language.",
      scenario: "You receive an email saying 'Your bank account will be blocked in 1 hour. Click here to verify.' The link goes to a site that looks like your bank but the address is slightly misspelled.",
      warningSigns: ["Unexpected urgency or threats", "Misspelled sender address or domain", "Generic greetings like 'Dear user'", "Suspicious links or attachments", "Requests for passwords, OTPs, or PINs"],
      dos: ["Verify the sender through official channels", "Hover over links to inspect the real URL", "Report suspicious messages", "Type official website addresses manually"],
      donts: ["Don't click unknown links", "Don't download unexpected attachments", "Don't share OTPs or passwords", "Don't panic and act in haste"],
      prevention: ["Enable spam filters", "Use MFA on accounts", "Keep browser and security tools updated", "Learn to recognize common phishing patterns"],
      ifAffected: ["Do not interact further with the message", "Change compromised passwords immediately", "Enable MFA and review account activity", "Inform your bank/provider if money or credentials are involved", "Report on the National Cyber Crime Reporting Portal (https://cybercrime.gov.in/)"],
      takeaways: ["Phishing relies on trust and urgency.", "Always verify before you click.", "Legitimate services never ask for your password or OTP."]
    },
    {
      id: "passwords",
      icon: "🔐",
      category: "Account Security",
      title: "Password Security",
      summary: "Build strong passwords and protect your accounts.",
      definition: "Password security is the practice of creating and managing strong, unique passwords to prevent unauthorized access to your accounts.",
      explanation: "Passwords are the first line of defense for your digital life. Weak or reused passwords make it easy for attackers to break into multiple accounts through guessing or data breaches. A strong password is long, unique, and hard to predict. Using a password manager and enabling multi-factor authentication greatly reduces risk.",
      scenario: "Someone uses the same password for email and shopping sites. A shopping site is breached, and attackers use the leaked password to access the email account.",
      warningSigns: ["Using short or common passwords", "Reusing the same password everywhere", "Sharing passwords with others", "Storing passwords in plain text notes"],
      dos: ["Use 12+ characters with a mix of types", "Use a unique password per account", "Enable MFA", "Use a reputable password manager"],
      donts: ["Don't use names, birthdays, or '123456'", "Don't reuse passwords", "Don't share passwords over chat", "Don't save passwords on shared devices"],
      prevention: ["Use passphrases (e.g., four random words)", "Turn on MFA for email, banking, and social media", "Change passwords after a suspected breach", "Check for breached accounts periodically"],
      ifAffected: ["Change the password immediately", "Log out of all sessions", "Enable MFA", "Check for unauthorized activity and notify the service provider"],
      takeaways: ["Length and uniqueness matter most.", "MFA stops many attacks even if a password leaks.", "A password manager makes strong habits easy."]
    },
    {
      id: "social-engineering",
      icon: "🎭",
      category: "Threat Awareness",
      title: "Social Engineering",
      summary: "Recognize manipulation tactics used to trick people.",
      definition: "Social engineering is the use of psychological manipulation to trick people into revealing confidential information or performing unsafe actions.",
      explanation: "Instead of hacking computers, social engineers hack human trust. They may impersonate officials, coworkers, or support staff, create a sense of urgency, or exploit helpfulness. Attacks can happen over phone calls, messages, emails, or in person. Awareness and verification are the best defenses.",
      scenario: "You get a call from someone claiming to be 'IT support' asking for your login code to 'fix an issue.' The caller is actually an attacker trying to access your account.",
      warningSigns: ["Unsolicited requests for sensitive info", "Pressure to act quickly", "Requests to bypass normal procedures", "Caller refuses verification", "Too-good-to-be-true offers"],
      dos: ["Verify identity through official numbers", "Hang up and call back using trusted contacts", "Follow organization security procedures", "Report suspicious contacts"],
      donts: ["Don't trust caller ID alone", "Don't share codes or passwords", "Don't let urgency override caution", "Don't grant remote access to strangers"],
      prevention: ["Be skeptical of unexpected requests", "Set a personal verification rule for sensitive actions", "Educate family and friends", "Limit personal info shared publicly"],
      ifAffected: ["Stop communication immediately", "Secure affected accounts", "Inform your organization or bank", "Report the incident to official authorities"],
      takeaways: ["Attackers target emotions like fear and trust.", "Verification breaks the scam.", "Slow down when something feels off."]
    },
    {
      id: "online-scams",
      icon: "🛒",
      category: "Threat Awareness",
      title: "Online Scams",
      summary: "Identify common scams and avoid financial traps.",
      definition: "Online scams are fraudulent schemes carried out over the internet to steal money, personal data, or goods.",
      explanation: "Scammers use fake websites, offers, and identities to appear legitimate. Common forms include shopping scams, fake job offers, lottery/prize scams, and investment fraud. They often promise high rewards with little effort or pressure you into quick payments. Knowing the red flags helps you avoid losses.",
      scenario: "A message promises a high-paying work-from-home job but asks for a 'registration fee' upfront. After payment, the recruiter disappears.",
      warningSigns: ["Upfront payment requests", "Unrealistic returns or prizes", "Poor grammar and suspicious URLs", "Pressure to pay via gift cards or crypto", "No verifiable company details"],
      dos: ["Research sellers and employers", "Use secure payment methods", "Check reviews from trusted sources", "Verify websites and contact details"],
      donts: ["Don't pay to claim a prize", "Don't send money to unknown people", "Don't trust screenshots as proof", "Don't rush into 'limited time' deals"],
      prevention: ["Shop on trusted platforms", "Be wary of unsolicited offers", "Double-check URLs before paying", "Talk to someone you trust before big decisions"],
      ifAffected: ["Contact your bank/payment provider immediately", "Save evidence (screenshots, receipts)", "Report to https://cybercrime.gov.in/ or call 1930 for financial fraud (India)", "Change passwords if accounts were involved"],
      takeaways: ["If it sounds too good to be true, it probably is.", "Never pay upfront for prizes or jobs.", "Act fast to report financial fraud."]
    },
    {
      id: "data-privacy",
      icon: "🛡️",
      category: "Privacy",
      title: "Data Privacy",
      summary: "Control your personal information and digital footprint.",
      definition: "Data privacy is your right and ability to control how your personal information is collected, used, and shared.",
      explanation: "Every app and website you use may collect data about you. Oversharing or ignoring privacy settings can expose your location, contacts, and habits. Managing permissions, limiting what you post, and understanding privacy policies helps protect your identity and reduce misuse of your data.",
      scenario: "A flashlight app asks for access to contacts, microphone, and location. These permissions are unnecessary and could be used to collect personal data.",
      warningSigns: ["Apps requesting excessive permissions", "Public profiles exposing personal details", "Unknown apps tracking location", "Vague or missing privacy policies"],
      dos: ["Review privacy settings regularly", "Share only necessary information", "Use strong privacy controls on social media", "Read permission prompts carefully"],
      donts: ["Don't overshare personal details publicly", "Don't accept all permissions by default", "Don't reuse personal info as security answers publicly", "Don't ignore data breach notices"],
      prevention: ["Limit app permissions to what is needed", "Use separate emails for sign-ups when possible", "Disable location when not required", "Think before posting personal milestones or routines"],
      ifAffected: ["Change passwords and enable MFA", "Revoke suspicious app permissions", "Monitor accounts for misuse", "Report identity misuse to relevant services and authorities"],
      takeaways: ["Your data has value—protect it.", "Share less, control more.", "Permissions should match the app's purpose."]
    },
    {
      id: "malware",
      icon: "🦠",
      category: "Device Safety",
      title: "Malware & Ransomware Awareness",
      summary: "Understand malicious software and how to stay safe.",
      definition: "Malware is malicious software built to harm devices or steal data. Ransomware is a type of malware that locks your files and demands payment.",
      explanation: "Malware can arrive through fake downloads, malicious attachments, compromised websites, or infected USB drives. Once installed, it can spy on you, steal data, or damage your system. Ransomware encrypts files and pressures victims to pay. Safe downloading habits, updates, and backups are key defenses.",
      scenario: "You download a free 'cracked' game from an unknown site. It secretly installs ransomware that locks your photos and documents.",
      warningSigns: ["Unexpected pop-ups or slow performance", "Unknown apps installed", "Files suddenly encrypted or renamed", "Browser homepage changes without consent"],
      dos: ["Download software from official sources", "Keep OS and apps updated", "Use reputable security software", "Back up important files regularly"],
      donts: ["Don't install pirated software", "Don't open unknown attachments", "Don't click suspicious pop-ups", "Don't pay ransom without expert guidance"],
      prevention: ["Enable automatic updates", "Use standard user accounts (not admin) for daily use", "Scan removable drives", "Keep offline backups of important data"],
      ifAffected: ["Disconnect the device from the network", "Run a trusted security scan", "Restore from clean backups if possible", "Report the incident and seek professional help; do not rush to pay"],
      takeaways: ["Updates and backups reduce damage.", "Only download from trusted sources.", "Ransomware thrives on unprepared systems."]
    },
    {
      id: "public-wifi",
      icon: "📶",
      category: "Network Safety",
      title: "Public Wi-Fi Safety",
      summary: "Use public networks without exposing your data.",
      definition: "Public Wi-Fi safety means taking precautions when using open or shared wireless networks to protect your data from interception or misuse.",
      explanation: "Public Wi-Fi in cafes, airports, or hotels can be convenient but risky. Attackers may snoop on traffic, set up fake hotspots, or intercept unprotected data. Avoid sensitive activities like banking on public networks, and use safer alternatives when possible.",
      scenario: "You connect to 'Free_Airport_WiFi' and log into your bank. An attacker on the same network intercepts the session on an unsecured connection.",
      warningSigns: ["Unsecured networks with no password", "Multiple networks with similar names", "Unexpected certificate warnings", "Captive portals asking for excessive info"],
      dos: ["Use mobile data or a trusted hotspot for sensitive tasks", "Verify the official network name with staff", "Use HTTPS websites", "Turn off auto-connect to Wi-Fi"],
      donts: ["Don't access banking on public Wi-Fi", "Don't enter passwords on unsecured sites", "Don't leave file sharing on", "Don't ignore browser security warnings"],
      prevention: ["Use a reputable VPN when needed", "Keep firewall and device updates on", "Forget public networks after use", "Disable auto-join for open networks"],
      ifAffected: ["Disconnect from the network", "Change passwords used during the session", "Monitor accounts for suspicious activity", "Enable MFA on important accounts"],
      takeaways: ["Convenience shouldn't beat caution.", "Avoid sensitive logins on public Wi-Fi.", "Verify the network before connecting."]
    },
    {
      id: "cyberbullying",
      icon: "🤝",
      category: "Digital Wellbeing",
      title: "Cyberbullying & Online Harassment",
      summary: "Recognize, respond to, and report harmful online behavior.",
      definition: "Cyberbullying is the use of digital platforms to harass, threaten, embarrass, or target someone. Online harassment includes repeated harmful behavior intended to intimidate or distress.",
      explanation: "Cyberbullying can happen through messages, comments, posts, or sharing private content without consent. It can affect anyone and may cause emotional distress. Protecting personal information, using platform safety tools, and seeking support are important steps. Responsible digital communication helps create safer online spaces.",
      scenario: "A student receives repeated insulting messages in a group chat and their photo is shared without permission.",
      warningSigns: ["Repeated abusive messages or comments", "Threats or intimidation", "Impersonation or fake profiles", "Sharing private info or images without consent"],
      dos: ["Save evidence (screenshots, URLs)", "Block and report abusive accounts", "Protect your privacy settings", "Talk to a trusted adult, friend, or authority"],
      donts: ["Don't retaliate with abuse", "Don't share personal details publicly", "Don't blame yourself", "Don't engage with trolls"],
      prevention: ["Use strong privacy controls", "Be mindful of what you share", "Review friend/follower lists", "Practice respectful communication online"],
      ifAffected: ["Document and report the behavior on the platform", "Block the abuser and tighten privacy settings", "Seek support from trusted people", "For serious threats, contact local authorities and report via https://cybercrime.gov.in/ (India)"],
      takeaways: ["Harassment is never acceptable.", "Block, report, and document.", "Support and safety come first."]
    }
  ],
  quizzes: {
    phishing: [
      { q: "You get an email saying your account will be closed today unless you click a link. What is the safest first step?", options: ["Click the link quickly", "Reply with your password", "Verify through the official website or app directly", "Forward it to friends"], answer: 2, why: "Urgency is a red flag. Verify using an official channel you trust, not the link in the message." },
      { q: "Which is a common sign of a phishing message?", options: ["A personalized greeting from a known contact you verified", "A misspelled sender domain", "A message with no links or requests", "A normal receipt you expected"], answer: 1, why: "Attackers often use look-alike domains with small spelling changes." },
      { q: "A legitimate company will usually NOT ask you to:", options: ["Read their help page", "Share your OTP or password by message", "Visit their official site", "Contact support through official channels"], answer: 1, why: "OTPs and passwords are confidential and should never be shared." }
    ],
    passwords: [
      { q: "Which password is strongest?", options: ["Rahul123", "password!", "correct-horse-battery-staple-92", "12345678"], answer: 2, why: "Long, unique passphrases are much harder to guess or crack." },
      { q: "What does MFA add?", options: ["A slower internet connection", "An extra verification step beyond the password", "A public profile", "A virus scanner only"], answer: 1, why: "Multi-factor authentication requires another proof of identity." },
      { q: "Is it safe to reuse one strong password everywhere?", options: ["Yes, if it's strong", "No, a breach on one site can expose others", "Only for shopping sites", "Only on weekends"], answer: 1, why: "Password reuse lets attackers try the same password across multiple accounts." }
    ],
    "social-engineering": [
      { q: "Someone calls claiming to be bank support and asks for your OTP. You should:", options: ["Share it to be helpful", "Hang up and contact the bank using an official number", "Post the number online", "Ask them to call back later and share then"], answer: 1, why: "Real support will never ask for your OTP. Verify using official contacts." },
      { q: "Social engineering mainly targets:", options: ["Only computers", "Human trust and emotions", "Only Wi-Fi routers", "Only printers"], answer: 1, why: "It manipulates people rather than exploiting only technical flaws." },
      { q: "A common tactic used by social engineers is:", options: ["Creating urgency or fear", "Giving long security training", "Fixing your software", "Reducing permissions"], answer: 0, why: "Urgency pressures people into making unsafe decisions quickly." }
    ],
    "online-scams": [
      { q: "A job offer asks you to pay a registration fee first. This is likely:", options: ["Normal hiring practice", "A red flag for a scam", "A government rule", "A sign of a high salary"], answer: 1, why: "Legitimate employers do not ask candidates to pay to get hired." },
      { q: "You 'won' a prize you never entered but must pay a fee to claim it. What should you do?", options: ["Pay quickly", "Ignore and report it", "Share your bank details", "Send the message to others"], answer: 1, why: "Prize scams often demand fees to steal money." },
      { q: "Which payment method is a red flag when demanded by a stranger?", options: ["Secure platform checkout", "Gift cards or crypto only", "Bank invoice from a verified merchant", "Cash on delivery from a known store"], answer: 1, why: "Scammers prefer hard-to-reverse payment methods." }
    ],
    "data-privacy": [
      { q: "A simple flashlight app asks for contacts and location. Best action?", options: ["Allow all permissions", "Deny unnecessary permissions or uninstall", "Share more data", "Ignore and continue"], answer: 1, why: "Permissions should match the app's actual purpose." },
      { q: "Your digital footprint is:", options: ["Your shoe size", "The trail of data you leave online", "A type of antivirus", "Your Wi-Fi speed"], answer: 1, why: "It includes posts, searches, and data collected about you." },
      { q: "A good privacy habit is:", options: ["Posting your address publicly", "Reviewing privacy settings regularly", "Using the same password everywhere", "Accepting all cookies blindly"], answer: 1, why: "Regular reviews help you control what you share." }
    ],
    malware: [
      { q: "What is ransomware?", options: ["A backup tool", "Malware that locks files and demands payment", "A browser theme", "A password manager"], answer: 1, why: "Ransomware encrypts or blocks access to data for extortion." },
      { q: "Safest way to download software:", options: ["Random pop-up ads", "Official websites or trusted app stores", "Unknown email attachments", "Pirated sites"], answer: 1, why: "Official sources reduce the risk of bundled malware." },
      { q: "Which habit helps recover from ransomware?", options: ["Ignoring updates", "Keeping regular offline backups", "Disabling security software", "Using the same password"], answer: 1, why: "Clean backups let you restore data without paying." }
    ],
    "public-wifi": [
      { q: "On public Wi-Fi, you should avoid:", options: ["Reading news", "Online banking and sensitive logins", "Checking the weather", "Browsing public info"], answer: 1, why: "Sensitive sessions can be exposed on untrusted networks." },
      { q: "A safe practice on public Wi-Fi is to:", options: ["Turn on auto-connect", "Verify the official network name with staff", "Disable your firewall", "Share files with everyone"], answer: 1, why: "Fake hotspots often use names similar to real ones." },
      { q: "If you used public Wi-Fi for a sensitive login, you should:", options: ["Do nothing", "Change the password and monitor activity", "Post about it publicly", "Disable MFA"], answer: 1, why: "Quick action limits potential damage." }
    ],
    cyberbullying: [
      { q: "If someone harasses you online, a good first step is:", options: ["Respond with insults", "Block, report, and save evidence", "Delete all proof", "Share your passwords"], answer: 1, why: "Documenting and reporting helps platforms and authorities act." },
      { q: "Cyberbullying can include:", options: ["Helpful feedback", "Repeated threats or abusive messages", "Studying online", "Secure passwords"], answer: 1, why: "Harassment involves harmful, targeted behavior." },
      { q: "If you face serious threats online in India, you can:", options: ["Ignore all threats", "Report at cybercrime.gov.in and seek local help", "Send money", "Share your address publicly"], answer: 1, why: "Use official reporting channels and seek support for serious threats." }
    ]
  },
  finalQuiz: [
    { q: "What is the best response to an unexpected OTP message request?", options: ["Share it to verify", "Never share it and report", "Post it online", "Reply with your password"], answer: 1, why: "OTPs are private and should never be shared." },
    { q: "MFA stands for:", options: ["Multi-Factor Authentication", "Main File Access", "Mobile Fast App", "My Free Account"], answer: 0, why: "It adds extra verification beyond a password." },
    { q: "A fake website often has:", options: ["A correct official domain", "Slightly misspelled URL and urgency", "No forms at all", "A verified physical office only"], answer: 1, why: "Look-alike domains are a common scam sign." },
    { q: "Before installing an app, you should:", options: ["Accept all permissions", "Check if permissions match its purpose", "Disable updates", "Share your contacts"], answer: 1, why: "Least-privilege reduces privacy risk." },
    { q: "Public Wi-Fi is safest for:", options: ["Banking", "Entering passwords", "General browsing without sensitive logins", "Sharing confidential files"], answer: 2, why: "Avoid sensitive activities on untrusted networks." },
    { q: "Ransomware typically:", options: ["Speeds up your PC", "Locks files and demands payment", "Improves battery", "Blocks ads only"], answer: 1, why: "It extorts victims by denying access to data." },
    { q: "A social engineer may pretend to be:", options: ["A trusted official or support person", "A random file", "A keyboard", "An antivirus update only"], answer: 0, why: "Impersonation builds false trust." },
    { q: "If you suspect financial cyber fraud in India, you should:", options: ["Wait a week", "Contact your bank and call 1930 promptly", "Delete evidence", "Send more money"], answer: 1, why: "Quick reporting improves chances of limiting loss." },
    { q: "A strong privacy habit is:", options: ["Oversharing location", "Limiting what you post publicly", "Using public passwords", "Ignoring settings"], answer: 1, why: "Less exposure reduces risk." },
    { q: "The safest reaction to urgency in messages is to:", options: ["Act immediately", "Pause and verify independently", "Share credentials", "Click all links"], answer: 1, why: "Verification defeats urgency-based scams." }
  ],
  scenarios: [
    {
      id: "s1",
      title: "Suspicious Bank Message",
      text: "You receive an SMS: 'Your bank account is frozen. Click http://bank-verify-now.example to restore access within 10 minutes.'",
      options: [
        { text: "Click the link and enter your details quickly.", safe: false, explain: "Unsafe. Urgent messages with unknown links are common phishing tactics." },
        { text: "Ignore the link and check your account via the official bank app or website.", safe: true, explain: "Safe. Verify independently using official channels." },
        { text: "Reply with your OTP to confirm identity.", safe: false, explain: "Unsafe. Never share OTPs with anyone." }
      ],
      recommended: "Do not click. Verify through the official app/site or call the bank's official number. Report suspicious messages."
    },
    {
      id: "s2",
      title: "Unexpected OTP Request",
      text: "A caller says they are from customer support and asks for the OTP you just received to 'cancel a suspicious transaction'.",
      options: [
        { text: "Share the OTP so they can cancel it.", safe: false, explain: "Unsafe. OTPs authorize actions; sharing them can enable fraud." },
        { text: "Hang up and call the official support number yourself.", safe: true, explain: "Safe. Verify the issue directly with the official provider." },
        { text: "Read the OTP aloud but not the full card number.", safe: false, explain: "Unsafe. The OTP alone can be enough to compromise your account." }
      ],
      recommended: "Never share OTPs. Contact the provider through official channels and review recent activity."
    },
    {
      id: "s3",
      title: "Suspicious Job Offer",
      text: "You get a DM offering a high-paying remote job. They ask for a small 'training fee' to secure your position.",
      options: [
        { text: "Pay the fee before the offer expires.", safe: false, explain: "Unsafe. Upfront fees are a common job scam sign." },
        { text: "Research the company and verify through official contacts; refuse upfront payments.", safe: true, explain: "Safe. Legitimate employers don't charge candidates to be hired." },
        { text: "Share your ID and bank details to speed things up.", safe: false, explain: "Unsafe. Don't share sensitive data with unverified recruiters." }
      ],
      recommended: "Verify independently, never pay to get a job, and report fraudulent offers."
    },
    {
      id: "s4",
      title: "Fraudulent Shopping Website",
      text: "A site offers a premium phone at 80% off. The URL is odd, there are no real contact details, and it only accepts bank transfer.",
      options: [
        { text: "Buy quickly before it sells out.", safe: false, explain: "Unsafe. Deep discounts and odd payment demands are red flags." },
        { text: "Avoid the site and purchase from a trusted retailer.", safe: true, explain: "Safe. Use reputable platforms and secure payment options." },
        { text: "Send a partial payment to test it.", safe: false, explain: "Unsafe. Any payment to a fraudulent site can be lost." }
      ],
      recommended: "Check the URL, reviews, and payment options. Stick to trusted sellers."
    },
    {
      id: "s5",
      title: "Unknown Attachment",
      text: "You receive an unexpected email from an unknown sender with an attachment named 'Invoice_urgent.zip'.",
      options: [
        { text: "Open it to see what it is.", safe: false, explain: "Unsafe. Unexpected attachments can contain malware." },
        { text: "Delete or report the email without opening the attachment.", safe: true, explain: "Safe. Don't open unknown attachments; verify the sender first if needed." },
        { text: "Forward it to coworkers to ask if they know it.", safe: false, explain: "Unsafe. Forwarding can spread potential malware." }
      ],
      recommended: "Do not open unexpected attachments. Verify via a separate trusted channel and report phishing."
    }
  ],
  checklists: {
    suspicious: ["Check sender address/number carefully", "Look for urgency or threats", "Hover to inspect links before clicking", "Watch for spelling/grammar errors", "Never share OTPs or passwords", "Verify via official website/app"],
    account: ["Use unique strong passwords", "Enable MFA on all key accounts", "Review login activity regularly", "Update recovery email/phone", "Log out of unused devices", "Use a password manager"],
    password: ["At least 12 characters", "Mix of words/numbers/symbols", "No personal info or common words", "Unique per account", "Stored in a password manager", "Changed after any breach"],
    transaction: ["Use trusted websites/apps only", "Check for HTTPS and correct domain", "Avoid public Wi-Fi for payments", "Prefer secure payment methods", "Review statements regularly", "Never pay unknown people upfront"],
    social: ["Set profile to private where possible", "Limit who can see posts", "Review app permissions", "Disable location sharing by default", "Be selective with friend requests", "Think before posting personal info"]
  },
  afterCompromise: {
    account: ["Change your password immediately", "Enable MFA", "Log out of all sessions/devices", "Review recent activity and settings", "Scan your device for malware", "Notify the service provider"],
    financial: ["Contact your bank/payment provider immediately", "Call 1930 (India) to report financial cyber fraud", "Report at https://cybercrime.gov.in/", "Save evidence (messages, receipts, screenshots)", "Change passwords and enable MFA", "Monitor accounts for further suspicious activity"]
  },
  reporting: {
    portal: "https://cybercrime.gov.in/",
    helpline: "1930",
    note: "For financial cyber fraud in India, contact your bank/payment provider immediately and call 1930 as soon as possible. Use the National Cyber Crime Reporting Portal to file a report."
  },
  faqs: [
    { q: "Is Shielda a replacement for professional help?", a: "No. Shielda is an educational awareness platform. For active threats, financial loss, or legal concerns, contact official authorities, your bank, or a qualified professional." },
    { q: "Will Shielda ever ask for my password or OTP?", a: "Never. Shielda is for learning only. Do not enter real passwords, OTPs, banking details, or sensitive personal information here." },
    { q: "What should I do first if I suspect financial fraud in India?", a: "Contact your bank/payment provider immediately and call 1930. Then report the incident at https://cybercrime.gov.in/ and save evidence." },
    { q: "Does guest mode save my progress?", a: "Yes, progress is saved locally on this device. Optional sign-in can be added later to sync across devices." },
    { q: "Are the scenarios real?", a: "No. All scenarios use fictional identities and organizations and are designed for safe learning." }
  ]
};
