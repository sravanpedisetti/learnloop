# LearnLoop — Adaptive AI Personal Tutor

**Homingo Hackathon Submission | Track C3: A Tutor for Every Learner**

> *"The best way to learn has always been a great personal tutor, and almost nobody has one."*

**Live Demo:** [https://learnloop-azure.vercel.app](https://learnloop-azure.vercel.app)  
**Demo Video:** [https://youtu.be/7U7m55G0_48?si=_EEAxNQceECv0YjS](https://youtu.be/7U7m55G0_48?si=_EEAxNQceECv0YjS)

---

## The Problem
Most learning apps keep students busy with static quizzes and generic videos—they do not pinpoint *where* a learner is stuck, adapt to their level in real time, or prove that actual understanding happened.

## Our Solution: The 4-Stage Learning Loop
**LearnLoop** is an adaptive, multilingual AI tutor powered by the Google Gemini API that diagnoses knowledge gaps, teaches visually using the student's own interests, enforces mastery with dynamic difficulty scaling, and verifies understanding through teach-back.

1. **Diagnose (Real-Time Adaptive Toughness Engine)**
   - Serves progressive diagnostic questions one at a time across 4 difficulty tiers (`Foundation → Core → Applied → Mastery`).
   - Adjusts toughness dynamically after every answer, provides instant micro-insights, and calculates a **Before Score**, **Starting Level**, and specific **Knowledge Gaps**.
2. **Explain (Visual, Multilingual & Interest-Personalized)**
   - Teaches diagnosed gaps using custom analogies tailored to the student's chosen interest (Cricket, Gaming, Movies & Anime, Space, Music, Cooking, Football, or custom).
   - Generates inline **SVG Concept Maps** and color-coded learning blocks (*Core Idea*, *Personalized Analogy*, *Step-by-Step Breakdown*, *Golden Rule*, and *Common Trap*).
   - Supports on-the-fly language switching (**English, Malayalam, Hindi, Telugu, Tamil, Hinglish, Kannada, Spanish**), an always-available **Ask a Doubt** box, and **Read Aloud (TTS)**.
3. **Check (Mastery Gate + Auto Level Drop-Down)**
   - Tests the learner with fresh questions and only advances once they demonstrate understanding.
   - Includes a **Hint** toggle and **automatic difficulty drop-down**: if a learner struggles at a higher tier, LearnLoop steps down a level with a targeted mini-explanation to strengthen their foundation first.
4. **Teach-Back & Proof of Learning**
   - Uses the Feynman Technique: the learner explains the concept in their own words.
   - If misconceptions remain, LearnLoop highlights **"Where You Mistook the Concept"** so they can fix it immediately.
   - Unlocks a printable **Verified Progress Card** comparing **Before % → After %**, alongside **XP**, **Streaks**, and a **My Notes** bookmark drawer.

---

**Team Members details**:
Team leader: Pedisetti Sravan
Team mate: Manvith Naik
## Architecture & Project Structure

```text
hackathon_project/
├── index.html        # Modular single-file frontend (UI, adaptive state machine, SVG renderer)
├── api/
│   └── gemini.js     # Vercel serverless proxy that securely routes requests to Gemini API
└── README.md         # Project documentation

