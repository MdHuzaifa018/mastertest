# MasterTest Backend REST API Contract

> **Base URL**: `/api` (proxied in Vite dev server via `frontend/vite.config.js` to `http://localhost:5000`, or configured via `VITE_API_BASE_URL` in production).
> **Content Type**: `application/json; charset=utf-8`

All exam paper sets, question banks, answer keys, score evaluation, waitlist signups, and contact inquiries are owned and served by the backend so zero test questions or answer keys are embedded in the frontend bundle.

---

## Standard Error Format

Non-2xx responses should return JSON with an informative `message` and machine-readable `code`:

```json
{
  "code": "EXAM_NOT_FOUND",
  "message": "No exam found for slug 'unknown-exam'.",
  "details": null
}
```

Common HTTP status codes:
- `400 Bad Request` — Validation error (`VALIDATION_ERROR`)
- `404 Not Found` — Unknown exam slug or paper set (`EXAM_NOT_FOUND`, `SET_NOT_FOUND`)
- `423 Locked` — Paper set is locked / not yet activated (`SET_LOCKED`)
- `500 Internal Server Error` — Unexpected server error (`INTERNAL_ERROR`)

---

## 1. List Paper Sets for an Exam

- **Method & Path**: `GET /api/exams/:slug/sets`
- **Path Parameters**:
  - `slug` (`string`, required): Exam route slug (e.g., `bihar-daroga`, `ssccgl`, `class-10-math`).
- **Success Response (`200 OK`)**:

```json
{
  "slug": "bihar-daroga",
  "sets": [
    {
      "id": "set-1",
      "label": "Paper Set 1",
      "active": true,
      "note": "Full GS & Current Affairs",
      "questionCount": 100,
      "durationMinutes": 120
    },
    {
      "id": "set-2",
      "label": "Paper Set 2",
      "active": true,
      "note": "Bihar Special + Polity",
      "questionCount": 100,
      "durationMinutes": 120
    },
    {
      "id": "set-3",
      "label": "Paper Set 3",
      "active": false,
      "note": "Unlocking Soon",
      "questionCount": 100,
      "durationMinutes": 120
    }
  ]
}
```

> **Note**: Exams without multiple paper sets return a single active default set (`id: "default"`).

---

## 2. Fetch Questions for a Paper Set

- **Method & Path**: `GET /api/exams/:slug/sets/:setId/questions`
- **Path Parameters**:
  - `slug` (`string`, required): Exam route slug.
  - `setId` (`string`, required): Paper set identifier (e.g., `set-1`, `default`).
- **Important Security Rule**: This endpoint **MUST NOT** return `correctIndex`, `answer`, or `explanation` fields before submission.
- **Success Response (`200 OK`)**:

```json
{
  "slug": "bihar-daroga",
  "setId": "set-1",
  "title": "Bihar Daroga (SI) Prelims Mock Test",
  "durationMinutes": 120,
  "positiveMarks": 2,
  "negativeMarks": 0.2,
  "passPercentage": 60,
  "sectionalTimers": null,
  "questions": [
    {
      "id": "bd-1",
      "section": "General Studies & Bihar GK",
      "questionEn": "Who presided over the 1922 Gaya Session of the Indian National Congress?",
      "questionHi": "भारतीय राष्ट्रीय कांग्रेस के 1922 के गया अधिवेशन की अध्यक्षता किसने की थी?",
      "optionsEn": ["Rajendra Prasad", "Chittaranjan Das", "Motilal Nehru", "Mazharul Haque"],
      "optionsHi": ["राजेंद्र प्रसाद", "चित्तरंजन दास", "मोतीलाल नेहरू", "मजहरुल हक"],
      "passageEn": null,
      "passageHi": null
    }
  ]
}
```

> For `ssccgl`, `sectionalTimers` is an array such as:
> `[{ "id": "Mathematics", "label": "Mathematics", "minutes": 15 }, ...]`

---

## 3. Submit Test Attempt for Evaluation

- **Method & Path**: `POST /api/exams/:slug/sets/:setId/submit`
- **Path Parameters**:
  - `slug` (`string`, required)
  - `setId` (`string`, required)
- **Request Body**:

```json
{
  "answers": {
    "bd-1": 1,
    "bd-2": 0
  },
  "markedForReview": ["bd-3"],
  "timeSpentSeconds": 1845,
  "language": "hi",
  "studentName": "Amit Kumar"
}
```

- **Success Response (`200 OK`)**:

```json
{
  "slug": "bihar-daroga",
  "setId": "set-1",
  "submittedAt": "2026-11-29T16:30:00.000Z",
  "timeSpentSeconds": 1845,
  "summary": {
    "totalQuestions": 100,
    "attempted": 75,
    "correct": 64,
    "wrong": 11,
    "unattempted": 25,
    "score": 125.8,
    "maxMarks": 200,
    "percentage": 62.9,
    "accuracy": 85.3,
    "passed": true,
    "passPercentage": 60
  },
  "sectionBreakdown": [
    {
      "section": "General Studies & Bihar GK",
      "total": 25,
      "correct": 18,
      "wrong": 3,
      "unattempted": 4,
      "score": 35.4,
      "maxMarks": 50,
      "accuracy": 85.7
    }
  ],
  "solutions": [
    {
      "id": "bd-1",
      "section": "General Studies & Bihar GK",
      "questionEn": "Who presided over the 1922 Gaya Session of the Indian National Congress?",
      "questionHi": "भारतीय राष्ट्रीय कांग्रेस के 1922 के गया अधिवेशन की अध्यक्षता किसने की थी?",
      "optionsEn": ["Rajendra Prasad", "Chittaranjan Das", "Motilal Nehru", "Mazharul Haque"],
      "optionsHi": ["राजेंद्र प्रसाद", "चित्तरंजन दास", "मोतीलाल नेहरू", "मजहरुल हक"],
      "userAnswerIndex": 1,
      "correctIndex": 1,
      "isCorrect": true,
      "explanationEn": "Deshbandhu Chittaranjan Das presided over the 37th session of the INC held at Gaya in December 1922.",
      "explanationHi": "देशबंधु चित्तरंजन दास ने दिसंबर 1922 में गया में आयोजित कांग्रेस के 37वें अधिवेशन की अध्यक्षता की थी।"
    }
  ]
}
```

---

## 4. Fetch Sample Question for Preview / Coming-Soon Exams

- **Method & Path**: `GET /api/exams/:slug/sample-question`
- **Path Parameters**:
  - `slug` (`string`, required): e.g., `upsc`, `neet`, `bssc`, `bihar-ctet`, or `featured-preview`.
- **Success Response (`200 OK`)**:

```json
{
  "slug": "upsc",
  "question": "With reference to the Constitution of India, which Schedule allocates seats in the Council of States (Rajya Sabha) to the States and Union Territories?",
  "questionHi": "भारत के संविधान के संदर्भ में, कौन-सी अनुसूची राज्यों और केंद्र शासित प्रदेशों को राज्यसभा में सीटें आवंटित करती है?",
  "options": ["Third Schedule", "Fourth Schedule", "Fifth Schedule", "Seventh Schedule"],
  "optionsHi": ["तीसरी अनुसूची", "चौथी अनुसूची", "पाँचवीं अनुसूची", "सातवीं अनुसूची"],
  "correctIndex": 1,
  "explanation": "The Fourth Schedule of the Indian Constitution deals with the allocation of seats in the Rajya Sabha.",
  "explanationHi": "भारतीय संविधान की चौथी अनुसूची राज्यसभा में सीटों के आवंटन से संबंधित है।"
}
```

---

## 5. Join Upcoming Exam Waitlist

- **Method & Path**: `POST /api/waitlist`
- **Request Body**:

```json
{
  "examSlug": "upsc",
  "email": "aspirant@example.com",
  "phone": "+91 9876543210",
  "name": "Priya Singh"
}
```

- **Success Response (`201 Created`)**:

```json
{
  "status": "subscribed",
  "examSlug": "upsc",
  "message": "You are on the notification list for UPSC CSE 10+ Years PYQ Series."
}
```

---

## 6. Submit Contact / Support Inquiry

- **Method & Path**: `POST /api/contact`
- **Request Body**:

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "phone": "+91 9876543210",
  "topic": "Question Report",
  "message": "Question #14 in Bihar Police Set 1 needs Hindi translation review."
}
```

- **Success Response (`201 Created`)**:

```json
{
  "ticketId": "MT-2026-0419",
  "status": "received",
  "message": "Your inquiry has been logged. Our support desk replies within 24 hours (or <2 min on WhatsApp)."
}
```

---

## 7. Login User (`POST /api/auth/login`)

- **Method & Path**: `POST /api/auth/login`
- **Request Body** (supports either Phone/Email + OTP or Email/Phone + Password):

```json
{
  "mode": "otp",
  "identifier": "+919876543210",
  "otp": "482910"
}
```

Or password mode:

```json
{
  "mode": "password",
  "identifier": "aspirant@example.com",
  "password": "user-password"
}
```

- **Success Response (`200 OK`)**:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "usr_1042",
    "name": "Amit Kumar",
    "email": "aspirant@example.com",
    "phone": "+919876543210",
    "targetExam": "Bihar Daroga / SSC CGL"
  }
}
```

- **Error Responses**: `400 VALIDATION_ERROR`, `401 INVALID_CREDENTIALS` / `INVALID_OTP`.

---

## 8. Sign Up User (`POST /api/auth/signup`)

- **Method & Path**: `POST /api/auth/signup`
- **Request Body**:

```json
{
  "name": "Priya Singh",
  "email": "priya@example.com",
  "phone": "+919876543210",
  "targetExam": "BSEB Class 12 / SSC",
  "password": "strong-password"
}
```

- **Success Response (`201 Created`)**:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "usr_1043",
    "name": "Priya Singh",
    "email": "priya@example.com",
    "phone": "+919876543210",
    "targetExam": "BSEB Class 12 / SSC"
  }
}
```

- **Error Responses**: `400 VALIDATION_ERROR`, `409 ACCOUNT_EXISTS`.

---

## 9. Request Login / Verification OTP (`POST /api/auth/send-otp`)

- **Method & Path**: `POST /api/auth/send-otp`
- **Request Body**:

```json
{
  "identifier": "+919876543210",
  "channel": "phone",
  "purpose": "login"
}
```

*(Note: `channel` may be `"phone"` or `"email"`; `purpose` may be `"login"` or `"signup"`.)*

- **Success Response (`200 OK`)**:

```json
{
  "status": "otp_sent",
  "identifier": "+919876543210",
  "expiresInSeconds": 300,
  "message": "6-digit verification code sent."
}
```

