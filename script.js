/* ==========================================================================
   Computer Fundamentals MCQ Examination — Client Application (script.js)
   ========================================================================== */

(function () {
  "use strict";

  /* ==================== 1. CONFIGURATION ==================== */
  const APP_CONFIG = {
    // Paste your deployed Google Apps Script Web App URL here:
    APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzOd6Jwz9LNCZBky1500Gy-uzlvYu0AvoT0-JTeN59fS541VuLWFGAci7YtwqfSxZUBwg/exec",

    // Examination Rules & Scoring
    PASS_THRESHOLD: 60, // Minimum percentage required to pass
    EXAM_MODES: {
      30: { minutes: 30, questions: 30, label: "30 Minutes" },
      60: { minutes: 60, questions: 60, label: "1 Hour (60 Minutes)" }
    },
    TEST_TYPES: ["Live Exam", "Test Exam", "Class Test"],
    SESSIONS: ["Morning", "Afternoon", "Evening"],


    // Integrity Policies (Configurable)
    DISQUALIFY_ON_TAB_SWITCH: true,
    DISQUALIFY_ON_FULLSCREEN_EXIT: true,
    FULLSCREEN_GRACE_MS: 500,      // Prevents false violations during initial fullscreen animation

    // Media Paths
    IMAGE_FOLDER: "images/",
    WINNER_VIDEO_PATH: "assets/winner.mp4",

    // Fail Animation (plays when score is strictly below FAIL_ANIMATION_THRESHOLD)
    FAIL_ANIMATION_THRESHOLD: 60,
    FAIL_VIDEO_PATH: "assets/slow.mp4",

    // GSAP Animation Controls ("none", "subtle", "normal")
    ANIMATION_INTENSITY: "normal"
  };

  /* ==================== 2. QUESTION BANK (105 QUESTIONS) ==================== */
  // Categories:
  // - Computer Fundamentals
  // - Windows
  // - Internet & Web Browsing
  // - Google Workspace
  // - Microsoft Office
  // - Visual Identification (18 Image-Based Questions)
  const QUESTION_BANK = [
    // ---------- A. INTERNET & WEB BROWSING ----------
    {
      id: 1,
      type: "text",
      category: "Internet & Web Browsing",
      question: "What is a URL?",
      options: [
        "The unique web address used to locate a specific webpage or resource on the internet",
        "A software program used to design and code websites offline",
        "A security protocol that encrypts files stored on a local hard drive",
        "A hardware device that connects a computer to a wireless router"
      ],
      correctAnswer: "The unique web address used to locate a specific webpage or resource on the internet",
      explanation: "A URL (Uniform Resource Locator) is the complete address—such as https://example.com—that tells your browser where to find a resource on the web."
    },
    {
      id: 2,
      type: "text",
      category: "Internet & Web Browsing",
      question: "What is a web browser?",
      options: [
        "A software application used to access, retrieve, and view websites on the internet",
        "An online database that indexes webpages and ranks search results",
        "An operating system utility that manages local folders and hard drives",
        "A network cable that transfers data between a modem and a computer"
      ],
      correctAnswer: "A software application used to access, retrieve, and view websites on the internet",
      explanation: "Web browsers such as Google Chrome, Microsoft Edge, Firefox, and Safari display websites and let you interact with web pages."
    },
    {
      id: 3,
      type: "text",
      category: "Internet & Web Browsing",
      question: "What is a search engine?",
      options: [
        "A web-based service that indexes internet content and helps users find information using keywords",
        "A desktop application required to open PDF and Word documents",
        "A computer component that increases processor speed during browsing",
        "A private email client used to send messages within an office network"
      ],
      correctAnswer: "A web-based service that indexes internet content and helps users find information using keywords",
      explanation: "Search engines like Google Search and Bing index webpages so you can find information quickly by typing search keywords."
    },
    {
      id: 4,
      type: "text",
      category: "Internet & Web Browsing",
      question: "What is the full form of URL?",
      options: [
        "Uniform Resource Locator",
        "Universal Reference Link",
        "Unified Routing Language",
        "User Resource Library"
      ],
      correctAnswer: "Uniform Resource Locator",
      explanation: "URL stands for Uniform Resource Locator."
    },
    {
      id: 5,
      type: "text",
      category: "Internet & Web Browsing",
      question: "What is the internet?",
      options: [
        "A global network of interconnected computers that share information and communicate",
        "A single large computer located in one building that stores all files",
        "A word processing program installed on Windows computers",
        "A type of printer cable used to connect office devices"
      ],
      correctAnswer: "A global network of interconnected computers that share information and communicate",
      explanation: "The internet connects millions of computers and networks worldwide so people can browse websites, send emails, and share data."
    },
    {
      id: 6,
      type: "text",
      category: "Internet & Web Browsing",
      question: "What is a website?",
      options: [
        "A collection of related webpages hosted under a single domain name on the internet",
        "A physical folder saved inside the Windows Documents directory",
        "A computer monitor that displays high-definition graphics",
        "An antivirus program that scans downloaded files"
      ],
      correctAnswer: "A collection of related webpages hosted under a single domain name on the internet",
      explanation: "A website consists of one or more connected webpages accessible through a shared domain address."
    },
    {
      id: 7,
      type: "text",
      category: "Internet & Web Browsing",
      question: "What does 'downloading' a file mean?",
      options: [
        "Copying a file from the internet or a remote server onto your own device",
        "Sending a file from your computer to a website or cloud drive",
        "Deleting a temporary file from the Recycle Bin permanently",
        "Printing a document directly from a web browser"
      ],
      correctAnswer: "Copying a file from the internet or a remote server onto your own device",
      explanation: "Downloading transfers data from a remote server on the internet to your local computer, tablet, or phone."
    },
    {
      id: 8,
      type: "text",
      category: "Internet & Web Browsing",
      question: "What does 'uploading' a file mean?",
      options: [
        "Sending a file from your local device to a website, server, or cloud storage",
        "Saving a webpage image to your local Downloads folder",
        "Restarting your Wi-Fi router to refresh the connection",
        "Closing all open tabs in a web browser"
      ],
      correctAnswer: "Sending a file from your local device to a website, server, or cloud storage",
      explanation: "Uploading transfers files from your device up to a remote server, such as attaching a resume to an email or adding a file to Google Drive."
    },
    {
      id: 9,
      type: "text",
      category: "Internet & Web Browsing",
      question: "What is the purpose of a browser tab?",
      options: [
        "To keep multiple webpages open inside a single browser window and switch between them easily",
        "To increase the internet download speed of a computer",
        "To permanently save passwords on the Windows desktop",
        "To convert Word files into PowerPoint slides"
      ],
      correctAnswer: "To keep multiple webpages open inside a single browser window and switch between them easily",
      explanation: "Browser tabs allow you to view and switch between several websites without opening separate browser windows."
    },
    {
      id: 10,
      type: "text",
      category: "Internet & Web Browsing",
      question: "What is a bookmark (or favorite) in a web browser?",
      options: [
        "A saved shortcut to a webpage so you can revisit it quickly later",
        "A warning message shown when a website fails to load",
        "A tool used to clear your browsing history automatically",
        "A physical label attached to a computer keyboard"
      ],
      correctAnswer: "A saved shortcut to a webpage so you can revisit it quickly later",
      explanation: "Bookmarks store the URL of useful webpages inside your browser for one-click access later."
    },
    {
      id: 11,
      type: "text",
      category: "Internet & Web Browsing",
      question: "Which keyboard shortcut opens a new tab in most Windows web browsers?",
      options: [
        "Ctrl + T",
        "Ctrl + W",
        "Ctrl + P",
        "Ctrl + B"
      ],
      correctAnswer: "Ctrl + T",
      explanation: "Ctrl + T opens a new tab, while Ctrl + W closes the current tab."
    },
    {
      id: 12,
      type: "text",
      category: "Internet & Web Browsing",
      question: "Which keyboard shortcut reloads (refreshes) the current webpage in a browser?",
      options: [
        "F5 or Ctrl + R",
        "F2 or Ctrl + E",
        "Alt + F4",
        "Ctrl + D"
      ],
      correctAnswer: "F5 or Ctrl + R",
      explanation: "Pressing F5 or Ctrl + R refreshes the active webpage."
    },
    {
      id: 13,
      type: "text",
      category: "Internet & Web Browsing",
      question: "What does the padlock icon or 'https://' in a browser address bar indicate?",
      options: [
        "The connection between your browser and the website is encrypted for safer data transfer",
        "The website is completely free of all advertisements",
        "The webpage is saved offline on your hard drive",
        "Your computer's keyboard is currently locked"
      ],
      correctAnswer: "The connection between your browser and the website is encrypted for safer data transfer",
      explanation: "HTTPS encrypts data exchanged between your browser and the website, helping protect passwords and personal details."
    },
    {
      id: 14,
      type: "text",
      category: "Internet & Web Browsing",
      question: "Which of the following is the safest practice when creating an online password?",
      options: [
        "Use a strong, unique combination of letters, numbers, and symbols",
        "Use '123456' so it is easy to remember on every website",
        "Use your first name and share it with classmates",
        "Use the exact same short password for every account"
      ],
      correctAnswer: "Use a strong, unique combination of letters, numbers, and symbols",
      explanation: "Strong, unique passwords make it much harder for unauthorized users to access your accounts."
    },
    {
      id: 15,
      type: "text",
      category: "Internet & Web Browsing",
      question: "What should you do if you receive a suspicious email asking for your password or bank PIN?",
      options: [
        "Do not click any links or share your details; mark it as spam or delete it",
        "Reply immediately with your password to verify your account",
        "Forward the email to all of your contacts",
        "Download and open every attachment to check if it is real"
      ],
      correctAnswer: "Do not click any links or share your details; mark it as spam or delete it",
      explanation: "Emails demanding passwords or PINs are common phishing attempts. Legitimate organizations never ask for your password by email."
    },

    // ---------- B. GOOGLE WORKSPACE ----------
    {
      id: 16,
      type: "text",
      category: "Google Workspace",
      question: "What is Gmail?",
      options: [
        "Google's web-based email service for sending, receiving, and managing electronic mail",
        "Google's cloud spreadsheet program for performing financial calculations",
        "Microsoft's desktop application for creating business presentations",
        "A web browser developed by Google for mobile and desktop devices"
      ],
      correctAnswer: "Google's web-based email service for sending, receiving, and managing electronic mail",
      explanation: "Gmail is Google's email service, integrated with Google Workspace."
    },
    {
      id: 17,
      type: "text",
      category: "Google Workspace",
      question: "Why do you use Gmail?",
      options: [
        "To send, receive, organize, and store electronic messages and file attachments online",
        "To edit high-resolution videos and render 3D animations locally",
        "To install operating system drivers and manage computer hardware",
        "To compile programming source code into executable desktop apps"
      ],
      correctAnswer: "To send, receive, organize, and store electronic messages and file attachments online",
      explanation: "Gmail is used for digital communication, exchanging attachments, and organizing messages with labels and search."
    },
    {
      id: 18,
      type: "text",
      category: "Google Workspace",
      question: "Why do you use a Google Account?",
      options: [
        "To sign in and access Google services such as Gmail, Drive, Docs, and YouTube with a single account",
        "To activate a Windows operating system license on a desktop computer",
        "To directly edit local system registry settings on a laptop",
        "To replace your internet service provider and connect without Wi-Fi"
      ],
      correctAnswer: "To sign in and access Google services such as Gmail, Drive, Docs, and YouTube with a single account",
      explanation: "One Google Account gives unified access to Gmail, Google Drive, Docs, Sheets, Slides, Calendar, and YouTube."
    },
    {
      id: 19,
      type: "text",
      category: "Google Workspace",
      question: "Which one of the following is a Google-associated application?",
      options: [
        "Google Drive",
        "Microsoft OneDrive",
        "Apple Keynote",
        "Adobe Photoshop"
      ],
      correctAnswer: "Google Drive",
      explanation: "Google Drive is Google's cloud storage and file-sharing service."
    },
    {
      id: 20,
      type: "text",
      category: "Google Workspace",
      question: "What is the Google alternative to MS Word?",
      options: [
        "Google Docs",
        "Google Sheets",
        "Google Slides",
        "Google Keep"
      ],
      correctAnswer: "Google Docs",
      explanation: "Google Docs is Google's online word processor, equivalent to Microsoft Word."
    },
    {
      id: 21,
      type: "text",
      category: "Google Workspace",
      question: "What is the Google alternative to MS Excel?",
      options: [
        "Google Sheets",
        "Google Docs",
        "Google Forms",
        "Google Tables"
      ],
      correctAnswer: "Google Sheets",
      explanation: "Google Sheets is Google's web-based spreadsheet tool, equivalent to Microsoft Excel."
    },
    {
      id: 22,
      type: "text",
      category: "Google Workspace",
      question: "What is the Google alternative to MS PowerPoint?",
      options: [
        "Google Slides",
        "Google Docs",
        "Google Sheets",
        "Google Meet"
      ],
      correctAnswer: "Google Slides",
      explanation: "Google Slides is Google's presentation software, equivalent to Microsoft PowerPoint."
    },
    {
      id: 23,
      type: "text",
      category: "Google Workspace",
      question: "What is Google Drive primarily used for?",
      options: [
        "Storing, organizing, backing up, and sharing files in the cloud",
        "Formatting a computer's physical hard disk drive",
        "Playing offline PC video games without an internet connection",
        "Writing BIOS firmware for desktop motherboards"
      ],
      correctAnswer: "Storing, organizing, backing up, and sharing files in the cloud",
      explanation: "Google Drive lets you store files securely online and access or share them from any internet-connected device."
    },
    {
      id: 24,
      type: "text",
      category: "Google Workspace",
      question: "In Google Docs, how are your changes saved while you are connected to the internet?",
      options: [
        "Automatically saved to Google Drive every few seconds",
        "Only saved if you print the document first",
        "Saved only when you restart your computer",
        "Only saved after emailing the document to yourself"
      ],
      correctAnswer: "Automatically saved to Google Drive every few seconds",
      explanation: "Google Docs, Sheets, and Slides save edits automatically to Google Drive in real time."
    },
    {
      id: 25,
      type: "text",
      category: "Google Workspace",
      question: "When sharing a file in Google Drive, which permission allows someone to read the file without making changes?",
      options: [
        "Viewer",
        "Editor",
        "Owner",
        "Administrator"
      ],
      correctAnswer: "Viewer",
      explanation: "Viewer permission lets recipients open and read the file without editing or deleting its contents."
    },
    {
      id: 26,
      type: "text",
      category: "Google Workspace",
      question: "In Gmail, what does the 'CC' field stand for when composing an email?",
      options: [
        "Carbon Copy — sends a visible copy of the email to additional recipients",
        "Closed Chat — sends a private message that deletes after 10 seconds",
        "Cloud Control — uploads attachments directly to Google Sheets",
        "Central Code — encrypts the subject line automatically"
      ],
      correctAnswer: "Carbon Copy — sends a visible copy of the email to additional recipients",
      explanation: "CC (Carbon Copy) sends a copy of the email to other recipients whose email addresses remain visible to everyone on the thread."
    },
    {
      id: 27,
      type: "text",
      category: "Google Workspace",
      question: "In Gmail, what is the purpose of the 'BCC' field?",
      options: [
        "To send copies of an email without revealing those recipients' email addresses to others",
        "To block incoming messages from a specific sender",
        "To bold and center the text inside the email body",
        "To attach large video files automatically"
      ],
      correctAnswer: "To send copies of an email without revealing those recipients' email addresses to others",
      explanation: "BCC (Blind Carbon Copy) hides the listed email addresses from all other recipients."
    },
    {
      id: 28,
      type: "text",
      category: "Google Workspace",
      question: "Which Google Workspace app is commonly used to create online surveys, registration forms, and quizzes?",
      options: [
        "Google Forms",
        "Google Calendar",
        "Google Translate",
        "Google Maps"
      ],
      correctAnswer: "Google Forms",
      explanation: "Google Forms lets you build surveys and quizzes and collect responses automatically in Google Sheets."
    },

    // ---------- C. MICROSOFT OFFICE ----------
    {
      id: 29,
      type: "text",
      category: "Microsoft Office",
      question: "How do you freeze the top row in MS Excel?",
      options: [
        "Go to the View tab, click Freeze Panes, and select Freeze Top Row",
        "Go to the Insert tab, click Lock Header, and select Top Row",
        "Go to the Home tab, click Format Cells, and choose Pin Row",
        "Go to the Data tab, click Filter, and select Hold First Row"
      ],
      correctAnswer: "Go to the View tab, click Freeze Panes, and select Freeze Top Row",
      explanation: "View → Freeze Panes → Freeze Top Row keeps Row 1 visible while you scroll down."
    },
    {
      id: 30,
      type: "text",
      category: "Microsoft Office",
      question: "What is the default file extension for Microsoft Word?",
      options: [
        ".docx",
        ".xlsx",
        ".pptx",
        ".txt"
      ],
      correctAnswer: ".docx",
      explanation: "Modern Microsoft Word documents are saved with the .docx file extension."
    },
    {
      id: 31,
      type: "text",
      category: "Microsoft Office",
      question: "What is the default file extension for MS Excel?",
      options: [
        ".xlsx",
        ".docx",
        ".pptx",
        ".csvx"
      ],
      correctAnswer: ".xlsx",
      explanation: "Microsoft Excel workbooks use the .xlsx file extension by default."
    },
    {
      id: 32,
      type: "text",
      category: "Microsoft Office",
      question: "What is the default file extension for MS PowerPoint?",
      options: [
        ".pptx",
        ".docx",
        ".xlsx",
        ".ppsd"
      ],
      correctAnswer: ".pptx",
      explanation: "Microsoft PowerPoint presentations use the .pptx file extension by default."
    },
    {
      id: 33,
      type: "text",
      category: "Microsoft Office",
      question: "What is the full form of PDF?",
      options: [
        "Portable Document Format",
        "Personal Data File",
        "Printed Document Form",
        "Public Digital Format"
      ],
      correctAnswer: "Portable Document Format",
      explanation: "PDF stands for Portable Document Format, preserving layout consistently across devices."
    },
    {
      id: 34,
      type: "text",
      category: "Microsoft Office",
      question: "How do you copy selected text in MS Word?",
      options: [
        "Press Ctrl + C",
        "Press Ctrl + X",
        "Press Ctrl + V",
        "Press Ctrl + P"
      ],
      correctAnswer: "Press Ctrl + C",
      explanation: "Ctrl + C copies the selected item to the clipboard."
    },
    {
      id: 35,
      type: "text",
      category: "Microsoft Office",
      question: "How do you cut selected text in MS Word?",
      options: [
        "Press Ctrl + X",
        "Press Ctrl + C",
        "Press Ctrl + Z",
        "Press Ctrl + K"
      ],
      correctAnswer: "Press Ctrl + X",
      explanation: "Ctrl + X removes the selected text and places it on the clipboard."
    },
    {
      id: 36,
      type: "text",
      category: "Microsoft Office",
      question: "How do you paste copied or cut content in an MS application or anywhere on a Windows computer?",
      options: [
        "Press Ctrl + V",
        "Press Ctrl + P",
        "Press Ctrl + C",
        "Press Ctrl + B"
      ],
      correctAnswer: "Press Ctrl + V",
      explanation: "Ctrl + V pastes the content currently stored on the clipboard."
    },
    {
      id: 37,
      type: "text",
      category: "Microsoft Office",
      question: "How do you save a file in an MS application such as MS Word?",
      options: [
        "Press Ctrl + S",
        "Press Ctrl + F",
        "Press Ctrl + W",
        "Press Ctrl + A"
      ],
      correctAnswer: "Press Ctrl + S",
      explanation: "Ctrl + S saves the current document."
    },
    {
      id: 38,
      type: "text",
      category: "Microsoft Office",
      question: "Which function is used to sum a row of data in MS Excel?",
      options: [
        "SUM (for example, =SUM(A1:E1))",
        "ADD (for example, =ADD(A1:E1))",
        "TOTAL (for example, =TOTAL(A1:E1))",
        "COUNT (for example, =COUNT(A1:E1))"
      ],
      correctAnswer: "SUM (for example, =SUM(A1:E1))",
      explanation: "The SUM function adds all numeric values in the specified range."
    },
    {
      id: 39,
      type: "text",
      category: "Microsoft Office",
      question: "Which function calculates the average of a row of data in MS Excel?",
      options: [
        "AVERAGE (for example, =AVERAGE(A1:E1))",
        "MEAN (for example, =MEAN(A1:E1))",
        "AVG (for example, =AVG(A1:E1))",
        "MEDIAN (for example, =MEDIAN(A1:E1))"
      ],
      correctAnswer: "AVERAGE (for example, =AVERAGE(A1:E1))",
      explanation: "Excel uses =AVERAGE(range) to calculate the arithmetic mean."
    },
    {
      id: 40,
      type: "text",
      category: "Microsoft Office",
      question: "How do you duplicate a selected PowerPoint slide using a keyboard shortcut?",
      options: [
        "Press Ctrl + D",
        "Press Ctrl + M",
        "Press Ctrl + Shift + S",
        "Press Alt + D"
      ],
      correctAnswer: "Press Ctrl + D",
      explanation: "Ctrl + D duplicates the selected slide, while Ctrl + M inserts a new blank slide."
    },
    {
      id: 41,
      type: "text",
      category: "Microsoft Office",
      question: "Which shortcut quickly aligns text or a paragraph to the center in MS Word?",
      options: [
        "Ctrl + E",
        "Ctrl + C",
        "Ctrl + M",
        "Ctrl + L"
      ],
      correctAnswer: "Ctrl + E",
      explanation: "Ctrl + E applies center alignment in MS Word."
    },
    {
      id: 42,
      type: "text",
      category: "Microsoft Office",
      question: "Which shortcut selects the entire column you are currently working in within MS Excel?",
      options: [
        "Ctrl + Space",
        "Shift + Space",
        "Alt + Space",
        "Ctrl + Shift + C"
      ],
      correctAnswer: "Ctrl + Space",
      explanation: "Ctrl + Space selects the entire active column; Shift + Space selects the entire active row."
    },
    {
      id: 43,
      type: "text",
      category: "Microsoft Office",
      question: "Which key starts a slide show from the very beginning in MS PowerPoint?",
      options: [
        "F5",
        "F2",
        "F7",
        "F12"
      ],
      correctAnswer: "F5",
      explanation: "F5 launches the PowerPoint slideshow from Slide 1."
    },
    {
      id: 44,
      type: "text",
      category: "Microsoft Office",
      question: "How do you select an entire word by clicking with a mouse?",
      options: [
        "Double-click on the word",
        "Single-click on the word",
        "Triple-click on the word",
        "Right-click on the word"
      ],
      correctAnswer: "Double-click on the word",
      explanation: "Double-clicking selects a single word; triple-clicking selects the entire paragraph."
    },
    {
      id: 45,
      type: "text",
      category: "Microsoft Office",
      question: "Which tab do you select to add visual effects between individual slides in MS PowerPoint?",
      options: [
        "Transitions",
        "Animations",
        "Design",
        "Slide Show"
      ],
      correctAnswer: "Transitions",
      explanation: "Transitions control visual effects between slides, whereas Animations apply to elements within a slide."
    },
    {
      id: 46,
      type: "text",
      category: "Microsoft Office",
      question: "Which view in MS Word shows how your document will look when printed?",
      options: [
        "Print Layout",
        "Web Layout",
        "Draft",
        "Outline"
      ],
      correctAnswer: "Print Layout",
      explanation: "Print Layout previews margins, headers, footers, and page breaks as they will appear on paper."
    },
    {
      id: 47,
      type: "text",
      category: "Microsoft Office",
      question: "Which shortcut combination selects all the text in a document at once?",
      options: [
        "Ctrl + A",
        "Ctrl + S",
        "Ctrl + Shift + E",
        "Alt + A"
      ],
      correctAnswer: "Ctrl + A",
      explanation: "Ctrl + A selects all content in the active document or window."
    },
    {
      id: 48,
      type: "text",
      category: "Microsoft Office",
      question: "How do you change the page orientation from Portrait to Landscape in MS Word?",
      options: [
        "Go to the Layout tab, click Orientation, and select Landscape",
        "Go to the View tab, click Page Zoom, and select Horizontal",
        "Go to the Insert tab, click Page Setup, and select Wide",
        "Go to the Design tab, click Page Borders, and select Landscape"
      ],
      correctAnswer: "Go to the Layout tab, click Orientation, and select Landscape",
      explanation: "Page orientation is controlled under Layout → Orientation."
    },
    {
      id: 49,
      type: "text",
      category: "Microsoft Office",
      question: "Which ribbon tab in MS Word lets you add a header or footer to the document?",
      options: [
        "Insert",
        "Home",
        "References",
        "Review"
      ],
      correctAnswer: "Insert",
      explanation: "Header, Footer, and Page Number tools are located on the Insert tab."
    },
    {
      id: 50,
      type: "text",
      category: "Microsoft Office",
      question: "Which Excel feature combines multiple adjacent cells into one larger cell?",
      options: [
        "Merge & Center",
        "Wrap Text",
        "Freeze Panes",
        "Conditional Formatting"
      ],
      correctAnswer: "Merge & Center",
      explanation: "Merge & Center merges adjacent cells and centers the text. Note that merging is not always needed to combine data—formulas or Center Across Selection are often safer for sorting."
    },
    {
      id: 51,
      type: "text",
      category: "Microsoft Office",
      question: "Which keyboard shortcut makes selected text bold?",
      options: [
        "Ctrl + B",
        "Ctrl + I",
        "Ctrl + U",
        "Ctrl + D"
      ],
      correctAnswer: "Ctrl + B",
      explanation: "Ctrl + B toggles bold formatting on selected text."
    },
    {
      id: 52,
      type: "text",
      category: "Microsoft Office",
      question: "Which tab do you select to insert an image or picture into your PowerPoint presentation?",
      options: [
        "Insert",
        "Home",
        "Design",
        "View"
      ],
      correctAnswer: "Insert",
      explanation: "Pictures, shapes, icons, and charts are added through the Insert tab."
    },
    {
      id: 53,
      type: "text",
      category: "Microsoft Office",
      question: "Which feature automatically detects and corrects common typos as you type in MS Word?",
      options: [
        "AutoCorrect",
        "Track Changes",
        "Mail Merge",
        "Format Painter"
      ],
      correctAnswer: "AutoCorrect",
      explanation: "AutoCorrect fixes common typing errors and capitalization automatically while you type."
    },
    {
      id: 54,
      type: "text",
      category: "Microsoft Office",
      question: "Which function returns the maximum (highest) number from a row of data in MS Excel?",
      options: [
        "MAX",
        "HIGH",
        "TOP",
        "UPPER"
      ],
      correctAnswer: "MAX",
      explanation: "=MAX(A1:E1) returns the highest numeric value in the range."
    },
    {
      id: 55,
      type: "text",
      category: "Microsoft Office",
      question: "Which function returns the minimum (lowest) number from a row of data in MS Excel?",
      options: [
        "MIN",
        "LOW",
        "SMALLEST",
        "BOTTOM"
      ],
      correctAnswer: "MIN",
      explanation: "=MIN(A1:E1) returns the lowest numeric value in the range."
    },
    {
      id: 56,
      type: "text",
      category: "Microsoft Office",
      question: "Which ribbon tab in MS Word contains the options to add a numbered or bulleted list?",
      options: [
        "Home",
        "Insert",
        "Layout",
        "References"
      ],
      correctAnswer: "Home",
      explanation: "Bulleted and numbered list controls are in the Paragraph group on the Home tab."
    },
    {
      id: 57,
      type: "text",
      category: "Microsoft Office",
      question: "Which feature allows you to add space between two paragraphs in MS Word?",
      options: [
        "Paragraph Spacing (found in Paragraph formatting under the Home or Layout tab)",
        "Character Kerning (found in Font Effects)",
        "Page Margins (found under the Review tab)",
        "Column Breaks (found under the Insert tab)"
      ],
      correctAnswer: "Paragraph Spacing (found in Paragraph formatting under the Home or Layout tab)",
      explanation: "Paragraph Spacing (Before/After) controls spacing between paragraphs."
    },
    {
      id: 58,
      type: "text",
      category: "Microsoft Office",
      question: "Which shortcut opens the Find and Replace dialog box in MS Word?",
      options: [
        "Ctrl + H",
        "Ctrl + F",
        "Ctrl + R",
        "Ctrl + G"
      ],
      correctAnswer: "Ctrl + H",
      explanation: "Ctrl + H opens Find and Replace directly on the Replace tab."
    },
    {
      id: 59,
      type: "text",
      category: "Microsoft Office",
      question: "Which shortcut combination adds a line break within a single cell in MS Excel (Windows)?",
      options: [
        "Alt + Enter",
        "Ctrl + Enter",
        "Shift + Enter",
        "Tab + Enter"
      ],
      correctAnswer: "Alt + Enter",
      explanation: "Pressing Alt + Enter starts a new line inside the active Excel cell."
    },
    {
      id: 60,
      type: "text",
      category: "Microsoft Office",
      question: "Every formula in MS Excel must begin with which symbol?",
      options: [
        "An equals sign (=)",
        "A hash symbol (#)",
        "An exclamation mark (!)",
        "A dollar sign ($)"
      ],
      correctAnswer: "An equals sign (=)",
      explanation: "Excel formulas always start with '=' so Excel knows to evaluate an expression instead of plain text."
    },
    {
      id: 61,
      type: "text",
      category: "Microsoft Office",
      question: "Which keyboard shortcut makes selected text italicized in MS Word?",
      options: [
        "Ctrl + I",
        "Ctrl + U",
        "Ctrl + B",
        "Ctrl + T"
      ],
      correctAnswer: "Ctrl + I",
      explanation: "Ctrl + I toggles italic formatting on selected text."
    },
    {
      id: 62,
      type: "text",
      category: "Microsoft Office",
      question: "Which keyboard shortcut underlines selected text in MS Word?",
      options: [
        "Ctrl + U",
        "Ctrl + L",
        "Ctrl + I",
        "Ctrl + K"
      ],
      correctAnswer: "Ctrl + U",
      explanation: "Ctrl + U toggles underline formatting on selected text."
    },
    {
      id: 63,
      type: "text",
      category: "Microsoft Office",
      question: "In MS Excel, what is the intersection of a column and a row called?",
      options: [
        "A cell",
        "A slide",
        "A paragraph",
        "A bookmark"
      ],
      correctAnswer: "A cell",
      explanation: "Each individual box in an Excel worksheet is called a cell (for example, B4)."
    },
    {
      id: 64,
      type: "text",
      category: "Microsoft Office",
      question: "Which MS Excel function counts how many cells in a range contain numbers?",
      options: [
        "COUNT",
        "SUM",
        "AVERAGE",
        "TEXT"
      ],
      correctAnswer: "COUNT",
      explanation: "The COUNT function counts only cells that contain numeric values."
    },
    {
      id: 65,
      type: "text",
      category: "Microsoft Office",
      question: "Which keyboard shortcut opens the Print window in Microsoft Office applications?",
      options: [
        "Ctrl + P",
        "Ctrl + O",
        "Ctrl + N",
        "Ctrl + W"
      ],
      correctAnswer: "Ctrl + P",
      explanation: "Ctrl + P opens the Print preview and print settings screen."
    },

    // ---------- D. WINDOWS OPERATING SYSTEM ----------
    {
      id: 66,
      type: "text",
      category: "Windows",
      question: "How do you create a folder using a mouse in Windows?",
      options: [
        "Right-click an empty space, hover over New, and click Folder",
        "Double-click an empty space on the desktop and press Enter",
        "Left-click the Recycle Bin and select Add Directory",
        "Right-click the Taskbar, select Properties, and click Create Folder"
      ],
      correctAnswer: "Right-click an empty space, hover over New, and click Folder",
      explanation: "Right-clicking an empty area in File Explorer or on the desktop and choosing New → Folder creates a new folder."
    },
    {
      id: 67,
      type: "text",
      category: "Windows",
      question: "What is the Windows keyboard shortcut for creating a new folder automatically?",
      options: [
        "Ctrl + Shift + N",
        "Ctrl + Alt + F",
        "Ctrl + N",
        "Alt + Shift + D"
      ],
      correctAnswer: "Ctrl + Shift + N",
      explanation: "Ctrl + Shift + N creates a new folder in Windows File Explorer or on the desktop."
    },
    {
      id: 68,
      type: "text",
      category: "Windows",
      question: "How do you rename a selected file or folder in Windows?",
      options: [
        "Press F2, or right-click the item and select Rename",
        "Press F5, or right-click the item and select Refresh",
        "Press Ctrl + R, or double-click the file icon quickly",
        "Press Alt + F4, or right-click the item and select Properties"
      ],
      correctAnswer: "Press F2, or right-click the item and select Rename",
      explanation: "Pressing F2 or selecting Rename from the right-click menu lets you rename a file or folder."
    },
    {
      id: 69,
      type: "text",
      category: "Windows",
      question: "Where do normally deleted files go first in Windows?",
      options: [
        "The Recycle Bin",
        "The Control Panel",
        "The Taskbar",
        "The Downloads folder"
      ],
      correctAnswer: "The Recycle Bin",
      explanation: "Deleted files from your internal drive are temporarily stored in the Recycle Bin so you can restore them if needed."
    },
    {
      id: 70,
      type: "text",
      category: "Windows",
      question: "Which keyboard shortcut undoes your last action in Windows and most Office apps?",
      options: [
        "Ctrl + Z",
        "Ctrl + Y",
        "Ctrl + X",
        "Ctrl + Q"
      ],
      correctAnswer: "Ctrl + Z",
      explanation: "Ctrl + Z undoes the most recent action, while Ctrl + Y redoes it."
    },
    {
      id: 71,
      type: "text",
      category: "Windows",
      question: "Which built-in Windows application is used to browse, organize, and manage files and folders?",
      options: [
        "File Explorer",
        "Notepad",
        "Paint",
        "Calculator"
      ],
      correctAnswer: "File Explorer",
      explanation: "File Explorer (opened with Windows Key + E) lets you navigate drives, folders, and files."
    },
    {
      id: 72,
      type: "text",
      category: "Windows",
      question: "What is the horizontal bar typically located at the bottom of the Windows screen that shows the Start button, open apps, and the clock?",
      options: [
        "The Taskbar",
        "The Ribbon",
        "The Formula Bar",
        "The Address Bar"
      ],
      correctAnswer: "The Taskbar",
      explanation: "The Windows Taskbar gives quick access to the Start menu, pinned/open apps, and the system tray clock."
    },
    {
      id: 73,
      type: "text",
      category: "Windows",
      question: "Which keyboard shortcut opens File Explorer directly in Windows?",
      options: [
        "Windows Key + E",
        "Windows Key + L",
        "Windows Key + R",
        "Windows Key + P"
      ],
      correctAnswer: "Windows Key + E",
      explanation: "Windows Key + E opens File Explorer immediately."
    },
    {
      id: 74,
      type: "text",
      category: "Windows",
      question: "Which keyboard shortcut locks your Windows computer screen immediately?",
      options: [
        "Windows Key + L",
        "Windows Key + D",
        "Ctrl + L",
        "Alt + L"
      ],
      correctAnswer: "Windows Key + L",
      explanation: "Pressing Windows Key + L locks your PC so a password or PIN is required to return."
    },
    {
      id: 75,
      type: "text",
      category: "Windows",
      question: "Which keyboard shortcut lets you quickly switch between open application windows in Windows?",
      options: [
        "Alt + Tab",
        "Ctrl + Tab",
        "Shift + Tab",
        "Ctrl + Esc"
      ],
      correctAnswer: "Alt + Tab",
      explanation: "Holding Alt and pressing Tab cycles through all open application windows."
    },
    {
      id: 76,
      type: "text",
      category: "Windows",
      question: "Which keyboard shortcut closes the currently active application window in Windows?",
      options: [
        "Alt + F4",
        "Ctrl + F4",
        "F5",
        "Windows Key + D"
      ],
      correctAnswer: "Alt + F4",
      explanation: "Alt + F4 closes the active desktop window or application."
    },

    // ---------- E. COMPUTER FUNDAMENTALS ----------
    {
      id: 77,
      type: "text",
      category: "Computer Fundamentals",
      question: "What is a computer?",
      options: [
        "An electronic device that accepts input, processes data according to instructions, stores it, and produces output",
        "A mechanical typewriter that prints text directly onto paper without electricity",
        "A wireless network cable used only to stream television channels",
        "A battery pack designed solely to charge mobile phones"
      ],
      correctAnswer: "An electronic device that accepts input, processes data according to instructions, stores it, and produces output",
      explanation: "A computer follows the Input → Process → Output (and Storage) cycle to perform tasks accurately and rapidly."
    },
    {
      id: 78,
      type: "text",
      category: "Computer Fundamentals",
      question: "What is computer hardware?",
      options: [
        "The physical, touchable components of a computer system such as the monitor, keyboard, and CPU",
        "The digital programs and apps installed on a computer",
        "The documents and photos saved inside Google Drive",
        "The internet browser tabs open on your screen"
      ],
      correctAnswer: "The physical, touchable components of a computer system such as the monitor, keyboard, and CPU",
      explanation: "Hardware refers to physical parts you can see and touch; software refers to instructions and programs."
    },
    {
      id: 79,
      type: "text",
      category: "Computer Fundamentals",
      question: "What is computer software?",
      options: [
        "A set of programs, apps, and instructions that tell computer hardware what tasks to perform",
        "The metal casing that protects a desktop computer",
        "The power cable that plugs a computer into a wall socket",
        "The cooling fan attached to a laptop processor"
      ],
      correctAnswer: "A set of programs, apps, and instructions that tell computer hardware what tasks to perform",
      explanation: "Software includes operating systems (like Windows) and applications (like Word or Chrome) that run on hardware."
    },
    {
      id: 80,
      type: "text",
      category: "Computer Fundamentals",
      question: "Which of the following is an example of an INPUT device?",
      options: [
        "Keyboard",
        "Monitor",
        "Printer",
        "Speaker"
      ],
      correctAnswer: "Keyboard",
      explanation: "A keyboard sends data into the computer, making it an input device. Monitors, printers, and speakers are output devices."
    },
    {
      id: 81,
      type: "text",
      category: "Computer Fundamentals",
      question: "Which of the following is an example of an OUTPUT device?",
      options: [
        "Monitor",
        "Mouse",
        "Microphone",
        "Barcode scanner"
      ],
      correctAnswer: "Monitor",
      explanation: "A monitor displays visual output from the computer to the user."
    },
    {
      id: 82,
      type: "text",
      category: "Computer Fundamentals",
      question: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Utility",
        "Central Power Unit",
        "Control Program Usage"
      ],
      correctAnswer: "Central Processing Unit",
      explanation: "The CPU (Central Processing Unit) is often called the brain of the computer because it executes instructions and calculations."
    },
    {
      id: 83,
      type: "text",
      category: "Computer Fundamentals",
      question: "What is the primary role of RAM (Random Access Memory) in a computer?",
      options: [
        "Temporarily holds active programs and data while the computer is running for fast access",
        "Permanently stores files even after the computer is turned off",
        "Prints documents onto physical paper",
        "Connects the computer to a Wi-Fi router"
      ],
      correctAnswer: "Temporarily holds active programs and data while the computer is running for fast access",
      explanation: "RAM is temporary (volatile) working memory; its contents clear when the computer shuts down."
    },
    {
      id: 84,
      type: "text",
      category: "Computer Fundamentals",
      question: "Which of the following is a permanent storage device used to keep files even when power is turned off?",
      options: [
        "SSD (Solid State Drive)",
        "RAM (Random Access Memory)",
        "Mouse pointer",
        "CPU heatsink"
      ],
      correctAnswer: "SSD (Solid State Drive)",
      explanation: "SSDs, HDDs, and USB flash drives provide non-volatile storage that retains files without power."
    },
    {
      id: 85,
      type: "text",
      category: "Computer Fundamentals",
      question: "What is an Operating System (OS)?",
      options: [
        "Core system software that manages computer hardware, files, and lets other applications run",
        "A web search engine used to look up definitions",
        "A type of USB flash drive used for storing photos",
        "A keyboard shortcut used to bold text"
      ],
      correctAnswer: "Core system software that manages computer hardware, files, and lets other applications run",
      explanation: "Windows, macOS, Linux, Android, and iOS are operating systems that coordinate hardware and software."
    },
    {
      id: 86,
      type: "text",
      category: "Computer Fundamentals",
      question: "Which unit of digital storage is the largest?",
      options: [
        "Gigabyte (GB)",
        "Megabyte (MB)",
        "Kilobyte (KB)",
        "Byte (B)"
      ],
      correctAnswer: "Gigabyte (GB)",
      explanation: "From smallest to largest: Byte < Kilobyte (KB) < Megabyte (MB) < Gigabyte (GB) < Terabyte (TB)."
    },
    {
      id: 87,
      type: "text",
      category: "Computer Fundamentals",
      question: "Which device allows you to capture your voice as audio input into a computer?",
      options: [
        "Microphone",
        "Headphones",
        "Projector",
        "Printer"
      ],
      correctAnswer: "Microphone",
      explanation: "A microphone converts sound waves into digital audio input for the computer."
    },

    // ---------- F. VISUAL IDENTIFICATION — IMAGE-BASED QUESTIONS (18 QUESTIONS) ----------
    {
      id: 88,
      type: "image",
      category: "Visual Identification",
      question: "Which web browser is represented by this logo?",
      image: "images/chrome.png",
      caption: "Identify the web browser logo shown above.",
      options: [
        "Google Chrome",
        "Microsoft Edge",
        "Mozilla Firefox",
        "Opera"
      ],
      correctAnswer: "Google Chrome",
      explanation: "Google Chrome is a widely used web browser developed by Google, recognized by its red, yellow, green, and blue circular icon."
    },
    {
      id: 89,
      type: "image",
      category: "Visual Identification",
      question: "Which web browser is represented by this logo?",
      image: "images/edge.png",
      caption: "Identify the web browser logo shown above.",
      options: [
        "Microsoft Edge",
        "Google Chrome",
        "Mozilla Firefox",
        "Safari"
      ],
      correctAnswer: "Microsoft Edge",
      explanation: "Microsoft Edge is the default web browser built into Windows 10 and Windows 11."
    },
    {
      id: 90,
      type: "image",
      category: "Visual Identification",
      question: "Which web browser is represented by this logo?",
      image: "images/firefox.png",
      caption: "Identify the web browser logo shown above.",
      options: [
        "Mozilla Firefox",
        "Google Chrome",
        "Opera",
        "Microsoft Edge"
      ],
      correctAnswer: "Mozilla Firefox",
      explanation: "Mozilla Firefox is an open-source web browser known for its orange fox wrapped around a globe icon."
    },
    {
      id: 91,
      type: "image",
      category: "Visual Identification",
      question: "Which web browser is represented by this logo?",
      image: "images/opera.png",
      caption: "Identify the web browser logo shown above.",
      options: [
        "Opera",
        "Safari",
        "Microsoft Edge",
        "Mozilla Firefox"
      ],
      correctAnswer: "Opera",
      explanation: "Opera is a web browser identified by its bold red 'O' icon."
    },
    {
      id: 92,
      type: "image",
      category: "Visual Identification",
      question: "Which Microsoft Office application is represented by this icon?",
      image: "images/word.png",
      caption: "Identify the desktop application shown above.",
      options: [
        "Microsoft Word",
        "Microsoft Excel",
        "Microsoft PowerPoint",
        "Google Docs"
      ],
      correctAnswer: "Microsoft Word",
      explanation: "Microsoft Word uses a blue 'W' icon and is used for creating and editing text documents (.docx)."
    },
    {
      id: 93,
      type: "image",
      category: "Visual Identification",
      question: "Which Microsoft Office application is represented by this icon?",
      image: "images/excel.png",
      caption: "Identify the desktop application shown above.",
      options: [
        "Microsoft Excel",
        "Microsoft Word",
        "Microsoft PowerPoint",
        "Google Sheets"
      ],
      correctAnswer: "Microsoft Excel",
      explanation: "Microsoft Excel uses a green 'X' icon and is used for spreadsheets, tables, and formulas (.xlsx)."
    },
    {
      id: 94,
      type: "image",
      category: "Visual Identification",
      question: "Which Microsoft Office application is represented by this icon?",
      image: "images/powerpoint.png",
      caption: "Identify the desktop application shown above.",
      options: [
        "Microsoft PowerPoint",
        "Microsoft Word",
        "Microsoft Excel",
        "Microsoft Outlook"
      ],
      correctAnswer: "Microsoft PowerPoint",
      explanation: "Microsoft PowerPoint uses an orange-red 'P' icon and is used to create slide presentations (.pptx)."
    },
    {
      id: 95,
      type: "image",
      category: "Visual Identification",
      question: "Which email service is represented by this icon?",
      image: "images/gmail.png",
      caption: "Identify the Google service shown above.",
      options: [
        "Gmail",
        "Google Drive",
        "Microsoft Outlook",
        "Google Docs"
      ],
      correctAnswer: "Gmail",
      explanation: "Gmail is recognized by its colorful 'M' envelope icon and is Google's email service."
    },
    {
      id: 96,
      type: "image",
      category: "Visual Identification",
      question: "Which cloud storage service is represented by this icon?",
      image: "images/drive.png",
      caption: "Identify the cloud service shown above.",
      options: [
        "Google Drive",
        "Microsoft OneDrive",
        "Gmail",
        "Google Photos"
      ],
      correctAnswer: "Google Drive",
      explanation: "Google Drive is identified by its colorful triangle icon and stores files in the cloud."
    },
    {
      id: 97,
      type: "image",
      category: "Visual Identification",
      question: "Which operating system is represented by this logo?",
      image: "images/windows.png",
      caption: "Identify the operating system logo shown above.",
      options: [
        "Microsoft Windows",
        "macOS",
        "Android",
        "Ubuntu Linux"
      ],
      correctAnswer: "Microsoft Windows",
      explanation: "Microsoft Windows is represented by the four-pane window emblem."
    },
    {
      id: 98,
      type: "image",
      category: "Visual Identification",
      question: "Which Google Workspace application is represented by this icon?",
      image: "images/google-docs.png",
      caption: "Identify the Google Workspace app shown above.",
      options: [
        "Google Docs",
        "Google Sheets",
        "Google Slides",
        "Google Forms"
      ],
      correctAnswer: "Google Docs",
      explanation: "Google Docs uses a blue document page icon for online word processing."
    },
    {
      id: 99,
      type: "image",
      category: "Visual Identification",
      question: "Which Google Workspace application is represented by this icon?",
      image: "images/google-sheets.png",
      caption: "Identify the Google Workspace app shown above.",
      options: [
        "Google Sheets",
        "Google Docs",
        "Google Drive",
        "Microsoft Excel"
      ],
      correctAnswer: "Google Sheets",
      explanation: "Google Sheets uses a green grid icon for online spreadsheets."
    },
    {
      id: 100,
      type: "image",
      category: "Visual Identification",
      question: "Which Google Workspace application is represented by this icon?",
      image: "images/google-slides.png",
      caption: "Identify the Google Workspace app shown above.",
      options: [
        "Google Slides",
        "Google Docs",
        "Google Forms",
        "Microsoft PowerPoint"
      ],
      correctAnswer: "Google Slides",
      explanation: "Google Slides uses a yellow-orange presentation icon for creating slides online."
    },
    {
      id: 101,
      type: "image",
      category: "Visual Identification",
      question: "Which file format is represented by this icon?",
      image: "images/pdf.png",
      caption: "Identify the file type icon shown above.",
      options: [
        "PDF (Portable Document Format)",
        "MP3 Audio File",
        "Excel Spreadsheet (.xlsx)",
        "Compressed ZIP Archive"
      ],
      correctAnswer: "PDF (Portable Document Format)",
      explanation: "PDF files are commonly marked with a red PDF document badge and preserve formatting across devices."
    },
    {
      id: 102,
      type: "image",
      category: "Visual Identification",
      question: "Which Windows desktop utility is represented by this icon?",
      image: "images/recycle-bin.png",
      caption: "Identify the Windows system icon shown above.",
      options: [
        "Recycle Bin",
        "File Explorer",
        "Control Panel",
        "Task Manager"
      ],
      correctAnswer: "Recycle Bin",
      explanation: "The Recycle Bin temporarily holds deleted files and folders until you restore them or empty the bin."
    },
    {
      id: 103,
      type: "image",
      category: "Visual Identification",
      question: "What does this standard Windows icon represent?",
      image: "images/folder.png",
      caption: "Identify the file management icon shown above.",
      options: [
        "A Folder (Directory) used to organize files",
        "A Web Browser shortcut",
        "A System Settings shortcut",
        "A Printer queue"
      ],
      correctAnswer: "A Folder (Directory) used to organize files",
      explanation: "The yellow folder icon represents a directory that groups related files and subfolders together."
    },
    {
      id: 104,
      type: "image",
      category: "Visual Identification",
      question: "Which type of portable storage device is shown in this image?",
      image: "images/usb-drive.png",
      caption: "Identify the hardware storage device shown above.",
      options: [
        "USB Flash Drive (Pen Drive)",
        "RAM Memory Stick",
        "Graphics Card (GPU)",
        "Power Supply Unit"
      ],
      correctAnswer: "USB Flash Drive (Pen Drive)",
      explanation: "A USB flash drive plugs into a USB port to store and transfer files between computers."
    },
    {
      id: 105,
      type: "image",
      category: "Visual Identification",
      question: "Which standard formatting icon in MS Word is shown in this image?",
      image: "images/save-icon.png",
      caption: "Identify the toolbar command represented by this icon.",
      options: [
        "Save (Ctrl + S)",
        "Print (Ctrl + P)",
        "Copy (Ctrl + C)",
        "Undo (Ctrl + Z)"
      ],
      correctAnswer: "Save (Ctrl + S)",
      explanation: "The floppy disk icon is the universal Save button in Microsoft Office and many other applications."
    }
  ];

  /* ==================== 3. APPLICATION STATE ==================== */
  const OPTION_LETTERS = ["A", "B", "C", "D"];

  const state = {
    // Registration & Setup
    studentName: "",
    examDateIso: "",
    examDayName: "",
    examDateFormatted: "",
    session: "",
    testType: "",
    selectedMinutes: 30,
    selectedQuestionCount: 30,

    // Active Exam Session
    attemptId: "",
    active: false,
    isStarting: false,
    fullscreenArmed: false,
    terminated: false,
    disqualificationReason: "",
    autoSubmitted: false,
    sessionQuestions: [],
    answers: {}, // { [questionIndex]: selectedOptionIndex }
    currentIndex: 0,
    startTimeMs: 0,
    endTimeMs: 0,
    timeTakenSeconds: 0,
    timerInterval: null,

    // Inactivity & Integrity Tracking
    tabSwitchCount: 0,
    fullscreenExitCount: 0,
   

    // Submission & Backend Results
    submissionInProgress: false,
    submittedToBackend: false,
    lastPayload: null,
    backendResult: null,
    victoryPlayedForAttempt: "",
    failVideoPlayedForAttempt: "",

    // Navigation & Filters
    activeScreen: "setup",
    previousScreenBeforeLeaderboard: "setup",
    activeReviewFilter: "all",
    leaderboardCache: [],
    leaderboardFilters: {
      testType: "ALL",
      duration: "ALL",
      session: "ALL"
    },

    // Confetti animation handle
    confettiFrameId: null
  };

  /* ==================== 4. DOM REFERENCES ==================== */
  const screens = {
    setup: document.getElementById("setup-screen"),
    exam: document.getElementById("exam-screen"),
    results: document.getElementById("results-screen"),
    review: document.getElementById("review-screen"),
    leaderboard: document.getElementById("leaderboard-screen")
  };

  const el = {
    // Setup
    openLeaderboardBtn: document.getElementById("open-leaderboard-btn"),
    setupBankTotal: document.getElementById("setup-bank-total"),
    setupSelectedCount: document.getElementById("setup-selected-count"),
    setupPassThreshold: document.getElementById("setup-pass-threshold"),
    regForm: document.getElementById("registration-form"),
    studentNameInput: document.getElementById("student-name"),
    studentNameError: document.getElementById("student-name-error"),
    examDayDisplay: document.getElementById("exam-day-display"),
    examDateIsoInput: document.getElementById("exam-date-iso"),
    examDayNameInput: document.getElementById("exam-day-name"),
    sessionSelect: document.getElementById("exam-session"),
    sessionError: document.getElementById("exam-session-error"),
    typeSelect: document.getElementById("exam-type"),
    typeError: document.getElementById("exam-type-error"),
    durationBtns: document.querySelectorAll(".duration-option"),
    summaryType: document.getElementById("summary-type"),
    summarySession: document.getElementById("summary-session"),
    summaryDuration: document.getElementById("summary-duration"),
    summaryQuestions: document.getElementById("summary-questions"),
    setupFormHint: document.getElementById("setup-form-hint"),
    startBtn: document.getElementById("start-exam-btn"),
    previewLbLabel: document.getElementById("preview-leaderboard-label"),
    refreshPreviewLbBtn: document.getElementById("refresh-preview-lb-btn"),
    previewLbBody: document.getElementById("preview-leaderboard-body"),
    previewViewAllBtn: document.getElementById("preview-view-all-btn"),

    // Exam
    examTypeBadge: document.getElementById("exam-type-badge"),
    examStudentMeta: document.getElementById("exam-student-meta"),
    progressLabel: document.getElementById("progress-label"),
    progressPercent: document.getElementById("progress-percent"),
    progressFill: document.getElementById("progress-fill"),
    
    timerDisplay: document.getElementById("timer-display"),
    submitBtn: document.getElementById("submit-exam-btn"),
    fsWarningBanner: document.getElementById("fullscreen-warning-banner"),
    fsWarningText: document.getElementById("fullscreen-warning-text"),
    retryFsBtn: document.getElementById("retry-fullscreen-btn"),
    questionPanel: document.getElementById("question-panel"),
    questionCounter: document.getElementById("question-counter"),
    questionCategoryBadge: document.getElementById("question-category-badge"),
    questionStatusBadge: document.getElementById("question-status-badge"),
    questionBody: document.getElementById("question-body"),
    questionMediaWrap: document.getElementById("question-media-wrap"),
    questionImage: document.getElementById("question-image"),
    questionImageFallback: document.getElementById("question-image-fallback"),
    questionImageFallbackText: document.getElementById("question-image-fallback-text"),
    questionImageCaption: document.getElementById("question-image-caption"),
    questionText: document.getElementById("question-text"),
    optionsContainer: document.getElementById("options-container"),
    prevBtn: document.getElementById("prev-btn"),
    nextBtn: document.getElementById("next-btn"),
    navDurationTag: document.getElementById("nav-duration-tag"),
    navAnswered: document.getElementById("nav-answered-count"),
    navRemaining: document.getElementById("nav-remaining-count"),
    navGrid: document.getElementById("nav-grid"),

    // Results
    resultsCard: document.getElementById("results-card"),
    syncStatusBar: document.getElementById("sync-status-bar"),
    syncSpinner: document.getElementById("sync-spinner"),
    syncStatusText: document.getElementById("sync-status-text"),
    retrySyncBtn: document.getElementById("retry-sync-btn"),
    terminationBanner: document.getElementById("termination-banner"),
    terminationTitle: document.getElementById("termination-title"),
    terminationReasonText: document.getElementById("termination-reason-text"),
    achievementBanner: document.getElementById("achievement-banner"),
    achievementTitle: document.getElementById("achievement-title"),
    achievementSub: document.getElementById("achievement-sub"),
    scoreRingCircle: document.getElementById("score-ring-circle"),
    resultPercent: document.getElementById("result-percent"),
    resultStatusBadge: document.getElementById("result-status-badge"),
    resultHeadline: document.getElementById("result-headline"),
    resultSubtext: document.getElementById("result-subtext"),
    resultMetaPills: document.getElementById("result-meta-pills"),
    metricScore: document.getElementById("metric-score"),
    metricCorrect: document.getElementById("metric-correct"),
    metricIncorrect: document.getElementById("metric-incorrect"),
    metricUnanswered: document.getElementById("metric-unanswered"),
    metricTime: document.getElementById("metric-time"),
    studentRankBadge: document.getElementById("student-rank-badge"),
    personalBestValue: document.getElementById("personal-best-value"),
    studentAttemptCount: document.getElementById("student-attempt-count"),
    topScorerCategory: document.getElementById("top-scorer-category"),
    topScorerName: document.getElementById("top-scorer-name"),
    topScorerScore: document.getElementById("top-scorer-score"),
    topScorerDate: document.getElementById("top-scorer-date"),
    retakeBtn: document.getElementById("retake-exam-btn"),
    resultsLeaderboardBtn: document.getElementById("results-leaderboard-btn"),
    reviewBtn: document.getElementById("review-answers-btn"),

    // Review
    reviewSubtitle: document.getElementById("review-subtitle"),
    backToResultsBtn: document.getElementById("back-to-results-btn"),
    reviewFilters: document.getElementById("review-filters"),
    reviewList: document.getElementById("review-list"),

    // Leaderboard
    refreshLbBtn: document.getElementById("refresh-leaderboard-btn"),
    lbBackBtn: document.getElementById("leaderboard-back-btn"),
    lbTypeFilters: document.getElementById("lb-type-filters"),
    lbDurationFilter: document.getElementById("lb-duration-filter"),
    lbSessionFilter: document.getElementById("lb-session-filter"),
    lbPodium: document.getElementById("leaderboard-podium"),
    podium1: document.getElementById("podium-1"),
    podium2: document.getElementById("podium-2"),
    podium3: document.getElementById("podium-3"),
    lbStatus: document.getElementById("leaderboard-status"),
    lbTableWrap: document.getElementById("leaderboard-table-wrap"),
    lbTbody: document.getElementById("leaderboard-tbody"),

    // Victory Overlay
    victoryOverlay: document.getElementById("victory-overlay"),
    victoryCanvas: document.getElementById("victory-confetti-canvas"),
    victoryCard: document.getElementById("victory-card"),
    closeVictoryBtn: document.getElementById("close-victory-btn"),
    victoryHeadline: document.getElementById("victory-headline"),
    victoryWinnerName: document.getElementById("victory-winner-name"),
    victoryWinnerScore: document.getElementById("victory-winner-score"),
    victoryWinnerCategory: document.getElementById("victory-winner-category"),
    victoryVideo: document.getElementById("victory-video"),
    victoryVideoFallback: document.getElementById("victory-video-fallback"),

    // Fail Animation Overlay
    failOverlay: document.getElementById("fail-overlay"),
    failCard: document.getElementById("fail-card"),
    closeFailBtn: document.getElementById("close-fail-btn"),
    failStudentName: document.getElementById("fail-student-name"),
    failStudentScore: document.getElementById("fail-student-score"),
    failVideo: document.getElementById("fail-video"),

    // Modal
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalBox: document.getElementById("modal-box"),
    modalTitle: document.getElementById("modal-title"),
    modalText: document.getElementById("modal-text"),
    modalActions: document.getElementById("modal-actions")
  };

  /* ==================== 5. GSAP ANIMATION HELPERS ==================== */
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function canAnimate() {
    return (
      typeof window.gsap !== "undefined" &&
      APP_CONFIG.ANIMATION_INTENSITY !== "none" &&
      !prefersReducedMotion()
    );
  }

  function animScale() {
    return APP_CONFIG.ANIMATION_INTENSITY === "subtle" ? 0.6 : 1;
  }

  const anim = {
    setupEntrance() {
      if (!canAnimate()) return;
      const d = 0.45 * animScale();
      window.gsap.fromTo(
        ".portal-bar, .setup-card, .preview-card",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: d, stagger: 0.08 * animScale(), ease: "power2.out", clearProps: "transform" }
      );
    },
    questionTransition() {
      if (!canAnimate()) return;
      window.gsap.fromTo(
        el.questionBody,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.22 * animScale(), ease: "power2.out", clearProps: "transform" }
      );
    },
    modalIn(target) {
      if (!canAnimate() || !target) return;
      window.gsap.fromTo(
        target,
        { opacity: 0, scale: 0.96, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.24 * animScale(), ease: "power2.out", clearProps: "transform" }
      );
    },
    resultsReveal(targetPercent) {
      if (!canAnimate()) {
        el.resultPercent.textContent = `${targetPercent}%`;
        return;
      }
      window.gsap.fromTo(
        el.resultsCard,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.4 * animScale(), ease: "power2.out", clearProps: "transform" }
      );
      const counter = { val: 0 };
      window.gsap.to(counter, {
        val: targetPercent,
        duration: 0.75 * animScale(),
        ease: "power2.out",
        onUpdate: () => {
          el.resultPercent.textContent = `${Math.round(counter.val)}%`;
        }
      });
    },
    leaderboardEntrance() {
      if (!canAnimate()) return;
      window.gsap.fromTo(
        ".podium-card, .leaderboard-table-card",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.35 * animScale(), stagger: 0.06 * animScale(), ease: "power2.out", clearProps: "transform" }
      );
    }
  };

  /* ==================== 6. UTILITIES & RANDOMIZATION ==================== */
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function generateAttemptId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return "ATT-" + window.crypto.randomUUID().slice(0, 12).toUpperCase();
    }
    return (
      "ATT-" +
      Date.now().toString(36).toUpperCase() +
      "-" +
      Math.random().toString(36).slice(2, 8).toUpperCase()
    );
  }

  function formatTimeMMSS(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isBackendConfigured() {
    return (
      typeof APP_CONFIG.APPS_SCRIPT_URL === "string" &&
      APP_CONFIG.APPS_SCRIPT_URL.startsWith("https://script.google.com/")
    );
  }

  function showScreen(name) {
    state.activeScreen = name;
    Object.keys(screens).forEach((key) => {
      screens[key].classList.toggle("hidden", key !== name);
    });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openModal(title, text, actions) {
    el.modalTitle.textContent = title;
    el.modalText.textContent = text;
    el.modalActions.innerHTML = "";
    actions.forEach((act) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn " + (act.variant || "btn-secondary");
      btn.textContent = act.label;
      btn.addEventListener("click", () => {
        closeModal();
        if (act.onClick) act.onClick();
      });
      el.modalActions.appendChild(btn);
    });
    el.modalBackdrop.classList.remove("hidden");
    anim.modalIn(el.modalBox);
  }

  function closeModal() {
    el.modalBackdrop.classList.add("hidden");
  }

  function buildRandomizedExamSet(count) {
    const safeCount = Math.min(count, QUESTION_BANK.length);
    const selectedPool = shuffleArray(QUESTION_BANK).slice(0, safeCount);

    return selectedPool.map((item) => {
      const optionObjects = item.options.map((text) => ({
        text,
        isCorrect: text === item.correctAnswer
      }));

      return {
        id: item.id,
        type: item.type || "text",
        category: item.category || "Computer Fundamentals",
        question: item.question,
        image: item.image || null,
        caption: item.caption || "",
        explanation: item.explanation || "",
        options: shuffleArray(optionObjects)
      };
    });
  }

  /* ==================== 7. DATE, DAY & REGISTRATION LOGIC ==================== */
  function populateCurrentDateAndDay() {
    const now = new Date();
    const dayName = now.toLocaleDateString("en-US", { weekday: "long" });
    const fullFormatted = now.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const isoDate = `${year}-${month}-${day}`;

    state.examDateIso = isoDate;
    state.examDayName = dayName;
    state.examDateFormatted = fullFormatted;

    el.examDayDisplay.textContent = fullFormatted;
    el.examDateIsoInput.value = isoDate;
    el.examDayNameInput.value = dayName;
  }

  function normalizeDisplayName(raw) {
    return raw.trim().replace(/\s+/g, " ");
  }

  function validateRegistration(showErrors = false) {
    const cleanName = normalizeDisplayName(el.studentNameInput.value);
    const nameValid = cleanName.length >= 2 && /[a-zA-Z]/.test(cleanName);
    const sessionValid = APP_CONFIG.SESSIONS.includes(el.sessionSelect.value);
    const typeValid = APP_CONFIG.TEST_TYPES.includes(el.typeSelect.value);

    if (showErrors) {
      el.studentNameInput.classList.toggle("invalid", !nameValid);
      el.studentNameError.classList.toggle("hidden", nameValid);

      el.sessionSelect.classList.toggle("invalid", !sessionValid);
      el.sessionError.classList.toggle("hidden", sessionValid);

      el.typeSelect.classList.toggle("invalid", !typeValid);
      el.typeError.classList.toggle("hidden", typeValid);
    } else {
      if (nameValid) {
        el.studentNameInput.classList.remove("invalid");
        el.studentNameError.classList.add("hidden");
      }
      if (sessionValid) {
        el.sessionSelect.classList.remove("invalid");
        el.sessionError.classList.add("hidden");
      }
      if (typeValid) {
        el.typeSelect.classList.remove("invalid");
        el.typeError.classList.add("hidden");
      }
    }

    const allValid = nameValid && sessionValid && typeValid;
    el.startBtn.disabled = !allValid;
    el.setupFormHint.textContent = allValid
      ? "Ready! Clicking Start will enter fullscreen and begin your countdown."
      : "Complete all required fields above to enable the examination.";

    // Live configuration summary
    el.summaryType.textContent = typeValid ? el.typeSelect.value : "Not selected";
    el.summarySession.textContent = sessionValid ? el.sessionSelect.value : "Not selected";
    el.summaryDuration.textContent = APP_CONFIG.EXAM_MODES[state.selectedMinutes].label;
    el.summaryQuestions.textContent = `${state.selectedQuestionCount} MCQs`;
    el.setupSelectedCount.textContent = `${state.selectedQuestionCount} Questions`;

    return allValid;
  }

  /* ==================== 8. FULLSCREEN & INTEGRITY MONITORING ==================== */
  function getFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function requestAppFullscreen() {
    const docEl = document.documentElement;
    if (docEl.requestFullscreen) {
      return docEl.requestFullscreen();
    }
    if (docEl.webkitRequestFullscreen) {
      return Promise.resolve(docEl.webkitRequestFullscreen());
    }
    return Promise.reject(new Error("Fullscreen API unavailable"));
  }

  function exitAppFullscreen() {
    if (!getFullscreenElement()) return;
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    } else if (document.webkitExitFullscreen) {
      try {
        document.webkitExitFullscreen();
      } catch (_) {}
    }
  }

  function handleFullscreenChange() {
    if (!state.active) return;

    if (getFullscreenElement()) {
      state.fullscreenArmed = true;
      el.fsWarningBanner.classList.add("hidden");
    } else if (state.fullscreenArmed) {
      state.fullscreenExitCount++;
      if (APP_CONFIG.DISQUALIFY_ON_FULLSCREEN_EXIT) {
        disqualifyExam(
          "Fullscreen Exit",
          "You exited fullscreen mode before completing the examination. Your examination has been disqualified."
        );
      } else {
        el.fsWarningText.textContent =
          "You exited fullscreen mode. Please re-enable fullscreen to continue.";
        el.fsWarningBanner.classList.remove("hidden");
      }
    }
  }

  function handleVisibilityChange() {
    if (!state.active || state.isStarting) return;
    if (document.visibilityState === "hidden") {
      state.tabSwitchCount++;
      if (APP_CONFIG.DISQUALIFY_ON_TAB_SWITCH) {
        disqualifyExam(
          "Tab Switch / Window Left",
          "You switched tabs or minimized the examination window. Your examination has been disqualified."
        );
      }
    }
  }

 

  /* ==================== 10. EXAM LIFECYCLE ==================== */
  function startExam(e) {
    if (e) e.preventDefault();
    if (!validateRegistration(true)) return;

    // Lock candidate info
    state.studentName = normalizeDisplayName(el.studentNameInput.value);
    state.session = el.sessionSelect.value;
    state.testType = el.typeSelect.value;
    populateCurrentDateAndDay();

    // Reset session state
    state.attemptId = generateAttemptId();
    state.sessionQuestions = buildRandomizedExamSet(state.selectedQuestionCount);
    state.answers = {};
    state.currentIndex = 0;
    state.terminated = false;
    state.disqualificationReason = "";
    state.autoSubmitted = false;
    state.fullscreenArmed = false;
    state.isStarting = true;
    state.active = true;
    state.tabSwitchCount = 0;
    state.fullscreenExitCount = 0;
    state.submittedToBackend = false;
    state.submissionInProgress = false;
    state.backendResult = null;

    const durationSeconds = state.selectedMinutes * 60;
    state.startTimeMs = Date.now();
    state.endTimeMs = state.startTimeMs + durationSeconds * 1000;
    state.timeTakenSeconds = 0;

    // Update Exam Topbar metadata
    el.examTypeBadge.textContent = state.testType;
    el.examStudentMeta.textContent = `${state.studentName} • ${state.session} Session`;
    el.navDurationTag.textContent = `${state.selectedMinutes} Min`;
    el.fsWarningBanner.classList.add("hidden");

    // Request Fullscreen directly from click gesture
    requestAppFullscreen()
      .then(() => {
        if (state.active && getFullscreenElement()) {
          state.fullscreenArmed = true;
        }
      })
      .catch(() => {
        if (state.active) {
          state.fullscreenArmed = false;
          el.fsWarningText.textContent =
"Fullscreen mode was unavailable or declined by your browser. Tab-switching monitoring remains active.";
          el.fsWarningBanner.classList.remove("hidden");
        }
      });

    setTimeout(() => {
      state.isStarting = false;
    }, APP_CONFIG.FULLSCREEN_GRACE_MS);

    showScreen("exam");
    renderNavigator();
    renderCurrentQuestion(false);
    updateProgressUI();
    startTimer();

  }

  function startTimer() {
    clearInterval(state.timerInterval);
    updateTimerDisplay();
    state.timerInterval = setInterval(updateTimerDisplay, 250);
  }

  function updateTimerDisplay() {
    if (!state.active) return;
    const remainingMs = state.endTimeMs - Date.now();
    const remainingSec = Math.max(0, Math.ceil(remainingMs / 1000));

    el.timerDisplay.textContent = formatTimeMMSS(remainingSec);
    el.timerDisplay.classList.remove("warning", "critical");
    if (remainingSec <= 60) {
      el.timerDisplay.classList.add("critical");
    } else if (remainingSec <= 300) {
      el.timerDisplay.classList.add("warning");
    }

    if (remainingSec <= 0) {
      finishExam({ autoSubmitted: true });
    }
  }

  function disqualifyExam(shortCode, fullReason) {
    if (!state.active) return;
    state.active = false;
    state.terminated = true;
    state.disqualificationReason = `${shortCode}: ${fullReason}`;
    clearInterval(state.timerInterval);
    closeModal();

    const maxSec = state.selectedMinutes * 60;
    const elapsed = Math.round((Date.now() - state.startTimeMs) / 1000);
    state.timeTakenSeconds = Math.min(maxSec, Math.max(1, elapsed));

    exitAppFullscreen();
    finalizeAndSubmitResults();
  }

  function finishExam({ autoSubmitted = false } = {}) {
    if (!state.active) return;
    state.active = false;
    state.autoSubmitted = autoSubmitted;
    clearInterval(state.timerInterval);
    closeModal();

    const maxSec = state.selectedMinutes * 60;
    const elapsed = autoSubmitted ? maxSec : Math.round((Date.now() - state.startTimeMs) / 1000);
    state.timeTakenSeconds = Math.min(maxSec, Math.max(1, elapsed));

    exitAppFullscreen();
    finalizeAndSubmitResults();
  }

  /* ==================== 11. QUESTION RENDERING & NAVIGATION ==================== */
  function getAnsweredCount() {
    return Object.keys(state.answers).length;
  }

  function getFirstUnansweredIndex() {
    for (let i = 0; i < state.sessionQuestions.length; i++) {
      if (state.answers[i] === undefined) return i;
    }
    return -1;
  }

  function renderQuestionMedia(q) {
    if (q.type !== "image" || !q.image) {
      el.questionMediaWrap.classList.add("hidden");
      el.questionImage.removeAttribute("src");
      return;
    }

    el.questionMediaWrap.classList.remove("hidden");
    el.questionImage.classList.remove("hidden");
    el.questionImageFallback.classList.add("hidden");

    el.questionImage.onerror = () => {
      el.questionImage.classList.add("hidden");
      el.questionImageFallback.classList.remove("hidden");
      el.questionImageFallbackText.textContent = `Missing asset: ${q.image}`;
    };

    el.questionImage.onload = () => {
      el.questionImage.classList.remove("hidden");
      el.questionImageFallback.classList.add("hidden");
    };

    el.questionImage.src = q.image;
    el.questionImage.alt = q.caption || "Examination question visual";

    if (q.caption) {
      el.questionImageCaption.textContent = q.caption;
      el.questionImageCaption.classList.remove("hidden");
    } else {
      el.questionImageCaption.classList.add("hidden");
    }
  }

  function renderCurrentQuestion(withAnim = true) {
    const total = state.sessionQuestions.length;
    const idx = state.currentIndex;
    const q = state.sessionQuestions[idx];
    const selectedOpt = state.answers[idx];

    el.questionCounter.textContent = `Question ${idx + 1} of ${total}`;
    el.questionCategoryBadge.textContent = q.category;
    el.questionText.textContent = q.question;

    if (selectedOpt !== undefined) {
      el.questionStatusBadge.textContent = "Answered";
      el.questionStatusBadge.className = "badge badge-accent";
    } else {
      el.questionStatusBadge.textContent = "Unanswered";
      el.questionStatusBadge.className = "badge badge-neutral";
    }

    renderQuestionMedia(q);

    el.optionsContainer.innerHTML = "";
    q.options.forEach((opt, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn" + (selectedOpt === optIdx ? " selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", selectedOpt === optIdx ? "true" : "false");

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = OPTION_LETTERS[optIdx];

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.textContent = opt.text;

      btn.appendChild(keySpan);
      btn.appendChild(textSpan);
      btn.addEventListener("click", () => selectOption(optIdx));
      el.optionsContainer.appendChild(btn);
    });

    el.prevBtn.disabled = idx === 0;
    el.nextBtn.disabled = idx === total - 1;
    updateNavigatorHighlight();

    if (withAnim) anim.questionTransition();
  }

  function selectOption(optIdx) {
  if (!state.active) return;
  state.answers[state.currentIndex] = optIdx;
  renderCurrentQuestion(false);
  updateProgressUI();
}

  function renderNavigator() {
    el.navGrid.innerHTML = "";
    state.sessionQuestions.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-cell";
      btn.textContent = String(idx + 1);
      btn.setAttribute("aria-label", `Go to question ${idx + 1}`);
     btn.addEventListener("click", () => {
  if (!state.active) return;
  state.currentIndex = idx;
  renderCurrentQuestion(true);
});
      el.navGrid.appendChild(btn);
    });
  }

  function updateNavigatorHighlight() {
    const cells = el.navGrid.children;
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      const isCurrent = i === state.currentIndex;
      const isAnswered = state.answers[i] !== undefined;
      cell.classList.toggle("current", isCurrent);
      cell.classList.toggle("answered", isAnswered && !isCurrent);
    }
  }

  function updateProgressUI() {
    const total = state.sessionQuestions.length;
    const answered = getAnsweredCount();
    const pct = Math.round((answered / total) * 100);

    el.progressLabel.textContent = `${answered} of ${total} Answered`;
    el.progressPercent.textContent = `${pct}%`;
    el.progressFill.style.width = `${pct}%`;

    el.navAnswered.textContent = String(answered);
    el.navRemaining.textContent = String(total - answered);
  }

  function handleSubmitClick() {
if (!state.active) return;  
  const total = state.sessionQuestions.length;
    const answered = getAnsweredCount();
    const remaining = total - answered;

    if (remaining > 0) {
      openModal(
        "Incomplete Examination",
        `You still have ${remaining} unanswered question${remaining === 1 ? "" : "s"}. All ${total} questions must be completed before submitting.`,
        [
          { label: "Close", variant: "btn-secondary" },
          {
            label: "Jump to Unanswered",
            variant: "btn-primary",
            onClick: () => {
              const idx = getFirstUnansweredIndex();
              if (idx !== -1) {
                state.currentIndex = idx;
                renderCurrentQuestion(true);
              }
            }
          }
        ]
      );
      return;
    }

    openModal(
      "Submit Examination?",
      `You have answered all ${total} questions. Once submitted, your answers are locked and sent to the central results database.`,
      [
        { label: "Review Questions", variant: "btn-secondary" },
        {
          label: "Confirm & Submit",
          variant: "btn-primary",
          onClick: () => finishExam({ autoSubmitted: false })
        }
      ]
    );
  }

  /* ==================== 12. SCORING, RESULTS & BACKEND SUBMISSION ==================== */
  function computeResults() {
    const total = state.sessionQuestions.length;
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;

    state.sessionQuestions.forEach((q, idx) => {
      const selected = state.answers[idx];
      if (selected === undefined) {
        unanswered++;
      } else if (q.options[selected].isCorrect) {
        correct++;
      } else {
        incorrect++;
      }
    });

    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    const passed = !state.terminated && percentage >= APP_CONFIG.PASS_THRESHOLD;
    const status = state.terminated ? "DISQUALIFIED" : passed ? "PASS" : "FAIL";

    return { total, correct, incorrect, unanswered, score: correct, percentage, passed, status };
  }

  function setSyncBar(mode, message, showRetry = false) {
    el.syncStatusBar.className = "sync-bar sync-" + mode;
    el.syncStatusText.textContent = message;
    el.syncSpinner.classList.toggle("hidden", mode !== "pending");
    el.retrySyncBtn.classList.toggle("hidden", !showRetry);
  }

  function finalizeAndSubmitResults() {
    const res = computeResults();
    renderResultsBase(res);
    showScreen("results");
    anim.resultsReveal(res.percentage);

    // Trigger slow.mp4 if the final percentage is strictly below 60%
    if (res.percentage < APP_CONFIG.FAIL_ANIMATION_THRESHOLD) {
      if (state.failVideoPlayedForAttempt !== state.attemptId) {
        state.failVideoPlayedForAttempt = state.attemptId;
        triggerFailAnimation(res);
      }
    }

    const payload = {
      action: "submitExam",
      attemptId: state.attemptId,
      studentName: state.studentName,
      examDate: state.examDateIso,
      day: state.examDayName,
      session: state.session,
      testType: state.testType,
      duration: state.selectedMinutes,
      totalQuestions: res.total,
      correctAnswers: res.correct,
      incorrectAnswers: res.incorrect,
      unansweredQuestions: res.unanswered,
      score: res.score,
      percentage: res.percentage,
      timeTaken: formatTimeMMSS(state.timeTakenSeconds),
      timeTakenSeconds: state.timeTakenSeconds,
      status: res.status,
      disqualificationReason: state.disqualificationReason || "",
      tabSwitchCount: state.tabSwitchCount,
      fullscreenExitCount: state.fullscreenExitCount
    };

    state.lastPayload = payload;
    submitResultToBackend(payload);
  }

  function renderResultsBase(res) {
    // Termination banner
    if (state.terminated) {
      el.terminationBanner.classList.remove("hidden");
      el.terminationTitle.textContent = "EXAMINATION DISQUALIFIED";
      el.terminationReasonText.textContent = state.disqualificationReason;
    } else {
      el.terminationBanner.classList.add("hidden");
    }

    // Hide achievement banner until backend confirms personal best / new leader
    el.achievementBanner.classList.add("hidden");
    el.achievementBanner.classList.remove("is-leader");

    // Score ring
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (res.percentage / 100) * circumference;
    el.scoreRingCircle.style.strokeDasharray = `${circumference}`;
    el.scoreRingCircle.style.strokeDashoffset = `${circumference}`;
    el.scoreRingCircle.classList.remove("pass", "fail");
    el.scoreRingCircle.classList.add(res.passed ? "pass" : "fail");
    requestAnimationFrame(() => {
      el.scoreRingCircle.style.strokeDashoffset = `${offset}`;
    });

    // Status badge & copy
    if (state.terminated) {
      el.resultStatusBadge.textContent = "FAILED / DISQUALIFIED";
      el.resultStatusBadge.className = "badge badge-danger";
      el.resultHeadline.textContent = "Examination Disqualified";
      el.resultSubtext.textContent =
        "This attempt was terminated due to an integrity rule violation and logged to the database.";
    } else if (res.passed) {
      el.resultStatusBadge.textContent = "PASS";
      el.resultStatusBadge.className = "badge badge-success";
      el.resultHeadline.textContent = `Well Done, ${state.studentName}`;
      el.resultSubtext.textContent = state.autoSubmitted
        ? `Time expired and your exam was auto-submitted. You passed with ${res.percentage}%.`
        : `You achieved ${res.percentage}%, exceeding the ${APP_CONFIG.PASS_THRESHOLD}% passing threshold.`;
    } else {
      el.resultStatusBadge.textContent = "FAIL";
      el.resultStatusBadge.className = "badge badge-danger";
      el.resultHeadline.textContent = "Below Passing Threshold";
      el.resultSubtext.textContent = state.autoSubmitted
        ? `Time expired and your exam was auto-submitted. A score of ${APP_CONFIG.PASS_THRESHOLD}% is required to pass.`
        : `You scored ${res.percentage}%. Review the answer explanations below to improve on your next attempt.`;
    }

    // Metadata pills
    el.resultMetaPills.innerHTML = [
      state.studentName,
      state.testType,
      `${state.selectedMinutes} Min`,
      `${state.session} Session`,
      state.examDateFormatted
    ]
      .map((val) => `<span class="meta-pill">${escapeHtml(val)}</span>`)
      .join("");

    // Core metrics
    el.metricScore.textContent = `${res.score} / ${res.total}`;
    el.metricCorrect.textContent = String(res.correct);
    el.metricIncorrect.textContent = String(res.incorrect);
    el.metricUnanswered.textContent = String(res.unanswered);
    el.metricTime.textContent = formatTimeMMSS(state.timeTakenSeconds);

    // Standing defaults before backend responds
    el.studentRankBadge.textContent = "Rank —";
    el.personalBestValue.textContent = "Syncing...";
    el.studentAttemptCount.textContent = "Syncing...";

    el.topScorerCategory.textContent = `${state.testType} • ${state.selectedMinutes} Min`;
    el.topScorerName.textContent = "Loading category leader...";
    el.topScorerScore.textContent = "—";
    el.topScorerDate.textContent = "";
  }

  async function submitResultToBackend(payload) {
    if (state.submissionInProgress || state.submittedToBackend) return;

    if (!isBackendConfigured()) {
      setSyncBar(
        "error",
        "Google Sheets backend URL is not configured yet. Results are displayed locally only.",
        false
      );
      el.personalBestValue.textContent = `${payload.score}/${payload.totalQuestions} (${payload.percentage}%)`;
      el.studentAttemptCount.textContent = "Local";
      el.topScorerName.textContent = "Connect Google Sheets to view";
      el.topScorerScore.textContent = "—";
      return;
    }

    state.submissionInProgress = true;
    setSyncBar("pending", "Saving examination record to Google Sheets...", false);

    try {
      // Using text/plain avoids CORS preflight OPTIONS requests on Google Apps Script Web Apps
      const response = await fetch(APP_CONFIG.APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      if (!data || !data.success) {
        throw new Error(data?.error || "Backend rejected submission.");
      }

      state.submittedToBackend = true;
      state.backendResult = data;
      setSyncBar("success", `Attempt ${payload.attemptId} saved to Google Sheets.`, false);
      applyBackendResultToUI(data);
    } catch (err) {
      console.error("Submission error:", err);
      setSyncBar(
        "error",
        "Could not reach Google Sheets. Check your internet connection or Web App URL and retry.",
        true
      );
      el.topScorerName.textContent = "Unavailable offline";
    } finally {
      state.submissionInProgress = false;
    }
  }

  function applyBackendResultToUI(data) {
    // Student Standing
    if (data.studentStats) {
      el.personalBestValue.textContent = `${data.studentStats.highestScore} (${data.studentStats.highestPercentage}%)`;
      el.studentAttemptCount.textContent = `#${data.attemptNumber} (${state.testType})`;
    }

    if (data.categoryRank) {
      el.studentRankBadge.textContent = `Rank #${data.categoryRank}`;
      el.studentRankBadge.className =
        data.categoryRank === 1 ? "badge badge-gold" : "badge badge-accent";
    }

    // Current Category Top Scorer
    if (data.topScorer) {
      el.topScorerName.textContent = data.topScorer.studentName;
      el.topScorerScore.textContent = `${data.topScorer.bestScore}/${data.topScorer.totalQuestions} (${data.topScorer.percentage}%)`;
      el.topScorerDate.textContent = data.topScorer.dateAchieved
        ? `Achieved ${data.topScorer.dateAchieved}`
        : "";
    } else {
      el.topScorerName.textContent = "No qualifying scores yet";
      el.topScorerScore.textContent = "—";
    }

    // Achievement Banner (New Leader vs Personal Best)
    if (!state.terminated && data.isNewCategoryLeader) {
      el.achievementBanner.classList.remove("hidden");
      el.achievementBanner.classList.add("is-leader");
      el.achievementTitle.textContent = "New #1 Leaderboard Leader!";
      el.achievementSub.textContent = `You now hold the highest score in ${state.testType} (${state.selectedMinutes} Min)!`;

      // Trigger victory celebration video ONCE per unique attempt
      if (state.victoryPlayedForAttempt !== state.attemptId) {
        state.victoryPlayedForAttempt = state.attemptId;
        triggerVictoryCelebration();
      }
    } else if (!state.terminated && data.isNewPersonalBest) {
      el.achievementBanner.classList.remove("hidden");
      el.achievementBanner.classList.remove("is-leader");
      el.achievementTitle.textContent = "New Personal Best Recorded!";
      el.achievementSub.textContent =
        "Your new personal record has been highlighted in green in Google Sheets.";
    }
  }

  /* ==================== 13. VICTORY CELEBRATION (winner.mp4 + CONFETTI) ==================== */
  function triggerVictoryCelebration() {
    closeFailAnimation(); // Ensures slow.mp4 and winner.mp4 never overlap

    const res = computeResults();
    el.victoryWinnerName.textContent = state.studentName;
    el.victoryWinnerScore.textContent = `${res.score}/${res.total} (${res.percentage}%)`;
    el.victoryWinnerCategory.textContent = `${state.testType} • ${state.selectedMinutes} Min`;

    el.victoryVideo.classList.remove("hidden");
    el.victoryVideoFallback.classList.add("hidden");
    el.victoryVideo.src = APP_CONFIG.WINNER_VIDEO_PATH;
    el.victoryVideo.currentTime = 0;

    el.victoryVideo.onerror = () => {
      el.victoryVideo.classList.add("hidden");
      el.victoryVideoFallback.classList.remove("hidden");
    };

    el.victoryOverlay.classList.remove("hidden");
    anim.modalIn(el.victoryCard);

    if (!prefersReducedMotion()) {
      startConfetti();
    }

    const playPromise = el.victoryVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        el.victoryVideo.muted = true;
        el.victoryVideo.play().catch(() => {});
      });
    }
  }

  function closeVictoryCelebration() {
    el.victoryOverlay.classList.add("hidden");
    try {
      el.victoryVideo.pause();
      el.victoryVideo.currentTime = 0;
    } catch (_) {}
    stopConfetti();
  }

  /* ==================== 13B. FAIL ANIMATION (slow.mp4) ==================== */
  function triggerFailAnimation(res) {
    if (!el.failOverlay || !el.failVideo) return;

    el.failStudentName.textContent = state.studentName;
    el.failStudentScore.textContent = `${res.score}/${res.total} (${res.percentage}%)`;

    el.failVideo.src = APP_CONFIG.FAIL_VIDEO_PATH;
    el.failVideo.currentTime = 0;
    el.failVideo.muted = false;

    // Graceful fallback: if slow.mp4 is missing or cannot play, close overlay silently
    el.failVideo.onerror = () => {
      closeFailAnimation();
    };

    el.failOverlay.classList.remove("hidden");
    anim.modalIn(el.failCard);

    const playPromise = el.failVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // If browser blocks autoplay with sound, retry muted so the animation still plays
        el.failVideo.muted = true;
        el.failVideo.play().catch(() => {});
      });
    }
  }

  function closeFailAnimation() {
    if (!el.failOverlay || !el.failVideo) return;
    el.failOverlay.classList.add("hidden");
    try {
      el.failVideo.pause();
      el.failVideo.currentTime = 0;
    } catch (_) {}
  }

  function startConfetti() {
    stopConfetti();
    const canvas = el.victoryCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#3b82f6", "#22c55e", "#eab308", "#f4f7fc", "#60a5fa"];
    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 2.2,
      vy: 2.2 + Math.random() * 3.2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.14,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.y > canvas.height + 20) {
          p.y = -15;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      state.confettiFrameId = requestAnimationFrame(draw);
    }

    state.confettiFrameId = requestAnimationFrame(draw);
  }

  function stopConfetti() {
    if (state.confettiFrameId) {
      cancelAnimationFrame(state.confettiFrameId);
      state.confettiFrameId = null;
    }
    const ctx = el.victoryCanvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, el.victoryCanvas.width, el.victoryCanvas.height);
    }
  }

  /* ==================== 14. ANSWER REVIEW ==================== */
  function renderReview(filter = "all") {
    state.activeReviewFilter = filter;
    const res = computeResults();
    const counts = {
      all: res.total,
      correct: res.correct,
      incorrect: res.incorrect,
      unanswered: res.unanswered
    };

    el.reviewFilters.querySelectorAll(".filter-btn").forEach((btn) => {
      const f = btn.dataset.filter;
      btn.classList.toggle("active", f === filter);
      const label = f.charAt(0).toUpperCase() + f.slice(1);
      btn.textContent = `${label} (${counts[f]})`;
    });

    el.reviewList.innerHTML = "";
    let shown = 0;

    state.sessionQuestions.forEach((q, idx) => {
      const selected = state.answers[idx];
      const isUnanswered = selected === undefined;
      const isCorrect = !isUnanswered && q.options[selected].isCorrect;
      const status = isUnanswered ? "unanswered" : isCorrect ? "correct" : "incorrect";

      if (filter !== "all" && filter !== status) return;
      shown++;

      const card = document.createElement("article");
      card.className = "review-card";

      const head = document.createElement("div");
      head.className = "review-card-head";

      const headLeft = document.createElement("div");
      headLeft.className = "review-card-head-left";
      headLeft.innerHTML = `<span class="review-q-num">Question ${idx + 1} of ${state.sessionQuestions.length}</span>
        <span class="badge badge-neutral">${escapeHtml(q.category)}</span>`;

      const statusBadge = document.createElement("span");
      if (status === "correct") {
        statusBadge.className = "badge badge-success";
        statusBadge.textContent = "Correct";
      } else if (status === "incorrect") {
        statusBadge.className = "badge badge-danger";
        statusBadge.textContent = "Incorrect";
      } else {
        statusBadge.className = "badge badge-warning";
        statusBadge.textContent = "Unanswered";
      }

      head.appendChild(headLeft);
      head.appendChild(statusBadge);
      card.appendChild(head);

      // Show image in review if image-based question
      if (q.type === "image" && q.image) {
        const mediaWrap = document.createElement("div");
        mediaWrap.className = "review-media-wrap";
        const img = document.createElement("img");
        img.className = "review-image";
        img.src = q.image;
        img.alt = q.caption || "Question image";
        img.onerror = () => mediaWrap.classList.add("hidden");
        mediaWrap.appendChild(img);
        card.appendChild(mediaWrap);
      }

      const qTitle = document.createElement("h3");
      qTitle.className = "review-q-text";
      qTitle.textContent = q.question;
      card.appendChild(qTitle);

      const optsWrap = document.createElement("div");
      optsWrap.className = "review-options";

      q.options.forEach((opt, optIdx) => {
        const row = document.createElement("div");
        row.className = "review-opt";
        const isUserPick = selected === optIdx;
        let tagText = "";

        if (opt.isCorrect) {
          row.classList.add("is-correct");
          tagText = isUserPick ? "Your Answer • Correct" : "Correct Answer";
        } else if (isUserPick) {
          row.classList.add("is-wrong");
          tagText = "Your Answer";
        }

        const left = document.createElement("div");
        left.className = "review-opt-left";
        left.innerHTML = `<span class="review-opt-letter">${OPTION_LETTERS[optIdx]}.</span><span>${escapeHtml(opt.text)}</span>`;
        row.appendChild(left);

        if (tagText) {
          const tag = document.createElement("span");
          tag.className = "review-opt-tag";
          tag.textContent = tagText;
          row.appendChild(tag);
        }
        optsWrap.appendChild(row);
      });

      card.appendChild(optsWrap);

      if (q.explanation) {
        const exp = document.createElement("div");
        exp.className = "review-explanation";
        exp.innerHTML = `<strong>Explanation:</strong> ${escapeHtml(q.explanation)}`;
        card.appendChild(exp);
      }

      el.reviewList.appendChild(card);
    });

    if (shown === 0) {
      el.reviewList.innerHTML = `<div class="review-card" style="text-align:center;color:var(--text-secondary);">No questions match the "${escapeHtml(filter)}" filter.</div>`;
    }
  }

  /* ==================== 15. LEADERBOARD (GOOGLE SHEETS INTEGRATION) ==================== */
  async function fetchLeaderboardFromBackend(filters = {}) {
    if (!isBackendConfigured()) {
      return { configured: false, rows: [] };
    }

    const params = new URLSearchParams({
      action: "getLeaderboard",
      testType: filters.testType || "ALL",
      duration: filters.duration || "ALL",
      session: filters.session || "ALL"
    });

    const res = await fetch(`${APP_CONFIG.APPS_SCRIPT_URL}?${params.toString()}`, {
      method: "GET"
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data || !data.success) throw new Error(data?.error || "Failed to load leaderboard");
    return { configured: true, rows: data.leaderboard || [] };
  }

  async function loadSetupPreviewLeaderboard() {
    el.previewLbBody.innerHTML = `<div class="preview-lb-state">Loading rankings...</div>`;
    const filterType = el.typeSelect.value || "ALL";
    el.previewLbLabel.textContent = filterType === "ALL" ? "All Examinations" : filterType;

    try {
      const result = await fetchLeaderboardFromBackend({ testType: filterType });
      if (!result.configured) {
        el.previewLbBody.innerHTML = `<div class="preview-lb-state">Connect your Google Apps Script Web App URL in <code>script.js</code> to display live rankings.</div>`;
        return;
      }

      const top5 = result.rows.slice(0, 5);
      if (top5.length === 0) {
        el.previewLbBody.innerHTML = `<div class="preview-lb-state">No records yet for this category. Be the first to set a score!</div>`;
        return;
      }

      el.previewLbBody.innerHTML = top5
        .map((row, i) => {
          const rank = i + 1;
          const rankClass = rank <= 3 ? `rank-${rank}` : "";
          return `
            <div class="preview-lb-row">
              <span class="preview-lb-rank ${rankClass}">#${rank}</span>
              <div class="preview-lb-info">
                <div class="preview-lb-name">${escapeHtml(row.studentName)}</div>
                <div class="preview-lb-meta">${escapeHtml(row.testType)} &bull; ${escapeHtml(row.duration)} Min</div>
              </div>
              <span class="preview-lb-score">${escapeHtml(row.percentage)}%</span>
            </div>
          `;
        })
        .join("");
    } catch (err) {
      console.error("Preview leaderboard error:", err);
      el.previewLbBody.innerHTML = `<div class="preview-lb-state">Unable to load rankings right now.</div>`;
    }
  }

  async function loadFullLeaderboard() {
    el.lbStatus.classList.remove("hidden");
    el.lbStatus.textContent = "Loading leaderboard from Google Sheets...";
    el.lbTableWrap.classList.add("hidden");
    el.lbPodium.classList.add("hidden");

    try {
      const result = await fetchLeaderboardFromBackend(state.leaderboardFilters);
      if (!result.configured) {
        el.lbStatus.innerHTML =
          "Leaderboard requires your Google Apps Script Web App URL in <code>script.js</code>.";
        return;
      }

      const rows = result.rows;
      state.leaderboardCache = rows;

      if (rows.length === 0) {
        el.lbStatus.textContent = "No qualifying examination records found for the selected filters.";
        return;
      }

      el.lbStatus.classList.add("hidden");
      el.lbTableWrap.classList.remove("hidden");

      renderLeaderboardPodium(rows);
      renderLeaderboardTable(rows);
      anim.leaderboardEntrance();
    } catch (err) {
      console.error("Leaderboard error:", err);
      el.lbStatus.textContent = "Failed to load leaderboard. Please check your connection and try again.";
    }
  }

  function renderLeaderboardPodium(rows) {
    if (rows.length === 0) {
      el.lbPodium.classList.add("hidden");
      return;
    }

    const fillSlot = (target, row, label) => {
      if (!row) {
        target.classList.add("hidden");
        return;
      }
      target.classList.remove("hidden");
      target.innerHTML = `
        <span class="podium-rank-badge">${label}</span>
        <div class="podium-name">${escapeHtml(row.studentName)}</div>
        <div class="podium-score">${escapeHtml(row.percentage)}%</div>
        <div class="podium-meta">${escapeHtml(row.bestScore)}/${escapeHtml(row.totalQuestions)} &bull; ${escapeHtml(row.testType)} (${escapeHtml(row.duration)}m)</div>
        <div class="podium-meta">${escapeHtml(row.dateAchieved)}</div>
      `;
    };

    fillSlot(el.podium1, rows[0], "1st Place");
    fillSlot(el.podium2, rows[1], "2nd Place");
    fillSlot(el.podium3, rows[2], "3rd Place");
    el.lbPodium.classList.remove("hidden");
  }

  function renderLeaderboardTable(rows) {
    const currentStudentKey = normalizeDisplayName(state.studentName).toLowerCase();
    el.lbTbody.innerHTML = rows
      .map((row, idx) => {
        const rank = idx + 1;
        const rankClass = rank <= 3 ? `rank-${rank}` : "";
        const isCurrentStudent =
          currentStudentKey &&
          normalizeDisplayName(row.studentName).toLowerCase() === currentStudentKey;

        return `
          <tr class="${isCurrentStudent ? "lb-row-highlight" : ""}">
            <td><span class="rank-badge ${rankClass}">#${rank}</span></td>
            <td><strong>${escapeHtml(row.studentName)}</strong></td>
            <td>${escapeHtml(row.bestScore)} / ${escapeHtml(row.totalQuestions)}</td>
            <td><strong>${escapeHtml(row.percentage)}%</strong></td>
            <td>${escapeHtml(row.testType)}</td>
            <td>${escapeHtml(row.duration)} Min</td>
            <td>${escapeHtml(row.dateAchieved)}</td>
          </tr>
        `;
      })
      .join("");
  }

  function openLeaderboardScreen(fromScreen) {
    state.previousScreenBeforeLeaderboard = fromScreen || "setup";
    showScreen("leaderboard");
    loadFullLeaderboard();
  }

 /* ==================== 16. EVENT LISTENERS & INITIALIZATION ==================== */
  function bindEvents() {
    // Registration & Setup
    el.studentNameInput.addEventListener("input", () => validateRegistration(false));
    el.sessionSelect.addEventListener("change", () => validateRegistration(false));
    el.typeSelect.addEventListener("change", () => {
      validateRegistration(false);
      loadSetupPreviewLeaderboard();
    });

    el.durationBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mins = Number(btn.dataset.minutes);
        const qCount = Number(btn.dataset.questions);
        state.selectedMinutes = mins;
        state.selectedQuestionCount = qCount;

        el.durationBtns.forEach((b) => {
          const isSel = b === btn;
          b.classList.toggle("selected", isSel);
          b.setAttribute("aria-checked", isSel ? "true" : "false");
        });
        validateRegistration(false);
      });
    });

    el.regForm.addEventListener("submit", startExam);

    // Leaderboard Open/Close/Refresh
    el.openLeaderboardBtn.addEventListener("click", () => openLeaderboardScreen("setup"));
    el.previewViewAllBtn.addEventListener("click", () => openLeaderboardScreen("setup"));
    el.refreshPreviewLbBtn.addEventListener("click", loadSetupPreviewLeaderboard);
    el.resultsLeaderboardBtn.addEventListener("click", () => openLeaderboardScreen("results"));
    el.refreshLbBtn.addEventListener("click", loadFullLeaderboard);
    el.lbBackBtn.addEventListener("click", () => {
      showScreen(state.previousScreenBeforeLeaderboard || "setup");
    });

    // Leaderboard Filters
    el.lbTypeFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      state.leaderboardFilters.testType = btn.dataset.type;
      el.lbTypeFilters.querySelectorAll(".filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      loadFullLeaderboard();
    });

    el.lbDurationFilter.addEventListener("change", () => {
      state.leaderboardFilters.duration = el.lbDurationFilter.value;
      loadFullLeaderboard();
    });

    el.lbSessionFilter.addEventListener("change", () => {
      state.leaderboardFilters.session = el.lbSessionFilter.value;
      loadFullLeaderboard();
    });

    // Exam Controls
    el.retryFsBtn.addEventListener("click", () => {
      requestAppFullscreen()
        .then(() => {
          if (state.active && getFullscreenElement()) {
            state.fullscreenArmed = true;
            el.fsWarningBanner.classList.add("hidden");
          }
        })
        .catch(() => {});
    });

    el.prevBtn.addEventListener("click", () => {
      if (!state.active || state.currentIndex <= 0) return;
      state.currentIndex--;
      renderCurrentQuestion(true);
    });

    el.nextBtn.addEventListener("click", () => {
      if (!state.active || state.currentIndex >= state.sessionQuestions.length - 1) {
        return;
      }
      state.currentIndex++;
      renderCurrentQuestion(true);
    });

    el.submitBtn.addEventListener("click", handleSubmitClick);

    // Results & Review Controls
    el.retrySyncBtn.addEventListener("click", () => {
      if (state.lastPayload) submitResultToBackend(state.lastPayload);
    });

    el.reviewBtn.addEventListener("click", () => {
      renderReview("all");
      showScreen("review");
    });

    el.backToResultsBtn.addEventListener("click", () => showScreen("results"));

    el.retakeBtn.addEventListener("click", () => {
      populateCurrentDateAndDay();
      validateRegistration(false);
      showScreen("setup");
      loadSetupPreviewLeaderboard();
    });

    el.reviewFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      renderReview(btn.dataset.filter);
    });

    el.closeVictoryBtn.addEventListener("click", closeVictoryCelebration);
    el.closeFailBtn.addEventListener("click", closeFailAnimation);

    // Integrity Listeners
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Keyboard Shortcuts during Active Exam
    document.addEventListener("keydown", (e) => {
      if (!state.active || !el.modalBackdrop.classList.contains("hidden")) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "ArrowLeft" && state.currentIndex > 0) {
        state.currentIndex--;
        renderCurrentQuestion(true);
      } else if (e.key === "ArrowRight" && state.currentIndex < state.sessionQuestions.length - 1) {
        state.currentIndex++;
        renderCurrentQuestion(true);
      } else {
        const optIdx = OPTION_LETTERS.indexOf(e.key.toUpperCase());
        if (optIdx !== -1) selectOption(optIdx);
      }
    });
  }

  function init() {
    el.setupBankTotal.textContent = `${QUESTION_BANK.length} Questions`;
    el.setupPassThreshold.textContent = `${APP_CONFIG.PASS_THRESHOLD}% Required`;
    populateCurrentDateAndDay();
    validateRegistration(false);
    bindEvents();
    anim.setupEntrance();
    loadSetupPreviewLeaderboard();
  }

  document.addEventListener("DOMContentLoaded", init);
})();