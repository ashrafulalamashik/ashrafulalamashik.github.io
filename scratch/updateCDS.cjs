const fs = require('fs');

const path = 'd:/Ashik Protflio/Portfolio/src/config/siteConfig.ts';
let content = fs.readFileSync(path, 'utf8');

const replacement = `{
      "slug": "cds-membership-portal",
      "image": "/assets/screenshots/cds-membership/Homepage.png",
      "category": "CIVIC PORTAL & FIREBASE",
      "title": "CDS Membership Form & Management System",
      "subtitle": "A comprehensive serverless web application for seamless digital membership applications.",
      "problem": "The Citizen Development Society (CDS) needed a modern, digital solution to replace their manual paper-based membership application process. The goal was to build a comprehensive, serverless web application that allows users to seamlessly apply for membership in both English and Bengali, while providing the administrative team with a secure dashboard to review applications, generate official PDF forms, and notify applicants automatically.",
      "solution": "Adopted a Serverless Architecture using Firebase Firestore, Firebase Security Rules, jsPDF with dom-to-image for client-side rendering, and integrated WhatsApp Web API for direct notifications.",
      "results": [
        "80% Reduction in Admin Workload: Automated PDF generation and status tracking eliminated manual data entry.",
        "Cost Efficiency: Utilizing Firebase and client-side rendering kept monthly server costs to near zero.",
        "Enhanced User Experience: Applicants easily track their status and receive instant WhatsApp updates."
      ],
      "featured": true,
      "role": "Lead Full-Stack Developer",
      "status": "Completed (Production)",
      "completionProgress": {
        "backend": 100,
        "frontend": 100
      },
      "techStack": {
        "frontend": [
          "HTML5",
          "CSS3 (Bootstrap 5)",
          "Vanilla JavaScript (ES6+)",
          "jsPDF & dom-to-image"
        ],
        "backend": [
          "Firebase Firestore",
          "Firestore Security Rules",
          "Firebase Transactions"
        ],
        "infrastructure": [
          "GitHub Pages",
          "Firebase Hosting"
        ]
      },
      "summary": "This project showcases the ability to architect cost-effective, serverless solutions, handle complex client-side logic (PDF rendering & localization), and design secure database structures using Firebase.",
      "challenge": {
        "description": "There were several complex challenges including generating high-quality PDFs without a backend, preventing duplicate submissions, generating sequential IDs securely, and managing real-time bilingual language switching.",
        "objectives": [
          "Dynamic Client-Side PDF Generation",
          "Preventing Duplicate Submissions in a serverless environment",
          "Concurrency-Safe Sequential IDs",
          "Bilingual User Experience (Bangla to English)"
        ]
      },
      "architectureAndSecurity": {
        "title": "Serverless Architecture & Security Implementation",
        "points": [
          {
            "title": "Advanced Client-Side PDF Rendering",
            "description": "Leveraged dom-to-image combined with jsPDF. The system maps the applicant's Firestore data to a hidden HTML template. Upon admin approval, the DOM is captured and converted into a high-resolution PDF entirely within the user's browser, saving massive server bandwidth."
          },
          {
            "title": "Robust Data Validation & Duplicate Prevention",
            "description": "Implemented strict Firebase Security Rules alongside a unique phone_index collection. Before a form is submitted, the frontend checks this index. If the number exists, the submission is blocked. The security rules strictly enforce this logic on the backend."
          },
          {
            "title": "Concurrency-Safe Sequential IDs",
            "description": "Utilized Firebase Transactions to solve the race condition of generating member IDs. A transaction securely locks the counter document, increments it, and assigns the new sequential ID ensuring 100% accuracy even with concurrent admin actions."
          }
        ]
      },
      "keyFeatures": [
        {
          "title": "Custom Localization Engine",
          "description": "Built a lightweight, custom JavaScript dictionary (language.js) that crawls the DOM and translates placeholders, labels, and dynamic data between English and Bengali in real-time."
        },
        {
          "title": "Automated WhatsApp Notifications",
          "description": "Integrated the WhatsApp API directly into the Admin Dashboard. With a single click, admins can notify users about their approval status, complete with auto-generated text containing their tracking link and member ID."
        }
      ],
      "outcomes": [
        "100% secure and successful membership submission system.",
        "90% reduction in manual data entry and paperwork time.",
        "Duplicate-free database using Firebase double-submission prevention.",
        "Perfect official PDF copy generation in both Bengali and English languages."
      ],
      "liveUrl": "https://membership.fuminds.com/"
    }`;

const regex = /{\s*"slug":\s*"cds-membership-portal"[\s\S]*?"liveUrl":\s*"https:\/\/membership\.fuminds\.com\/"\n\s*}/;
const newContent = content.replace(regex, replacement);

if (newContent !== content) {
    fs.writeFileSync(path, newContent, 'utf8');
    console.log("Successfully updated cds-membership-portal case study.");
} else {
    console.log("Failed to find or replace the content.");
}
