import React from 'react';
import { BackendSpecSection } from '../types';

export const Architecture: React.FC = () => {
  const specs: BackendSpecSection[] = [
    {
      title: '1. Architecture & Stack Choice',
      content: 'We have selected **Option A: Python + FastAPI**.',
      code: `Justification:
1. AI Ecosystem: Python is the native language of AI (Google Gen AI SDK, LangChain, PyTorch).
2. Automation Tools: Best-in-class libraries for scraping and mobile automation (Playwright, Appium Python Client) which are core to "mobile farming".
3. Concurrency: FastAPI's async/await is essential for managing multiple concurrent ADB (Android Debug Bridge) connections to emulators without blocking I/O.
4. Data Handling: Pydantic offers superior data validation for messy scraped job data.`,
      language: 'markdown'
    },
    {
      title: '2. Proposed Folder Structure',
      content: 'A clean, modular structure designed for a single service MVP that can scale.',
      code: `backend/
├── app/
│   ├── api/
│   │   ├── v1/
│   │   │   ├── endpoints/
│   │   │   │   ├── auth.py
│   │   │   │   ├── users.py
│   │   │   │   ├── jobs.py
│   │   │   │   └── admin.py
│   │   │   └── api.py
│   ├── core/
│   │   ├── config.py
│   │   └── security.py
│   ├── db/
│   │   ├── base.py
│   │   └── session.py
│   ├── models/        # SQLAlchemy Models
│   ├── schemas/       # Pydantic Schemas
│   ├── services/
│   │   ├── ai_service.py      # Gemini Integration
│   │   └── automation_service.py # Headless/ADB Logic
│   └── worker.py      # Celery/Arq entry point
├── tests/
├── alembic/           # Migrations
├── requirements.txt
└── main.py`,
      language: 'text'
    },
    {
      title: '3. Database Schema (PostgreSQL)',
      content: 'SQLAlchemy models defining the core entities. Includes support for Mobile Farming via `admin_devices`.',
      code: `
from sqlalchemy import Column, String, Integer, ForeignKey, DateTime, Text, Boolean, JSON, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID
import uuid

class User(Base):
    __tablename__ = "users"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_active = Column(Boolean, default=True)
    profile = relationship("UserProfile", back_populates="user", uselist=False)
    connected_accounts = relationship("ConnectedAccount", back_populates="user")

class UserProfile(Base):
    __tablename__ = "user_profiles"
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), primary_key=True)
    roles = Column(JSON) # ["Backend Engineer", "SRE"]
    skills = Column(JSON) # ["Python", "AWS", "Kubernetes"]
    experience_years = Column(Integer)
    resume_text = Column(Text)

class ConnectedAccount(Base):
    __tablename__ = "connected_accounts"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    provider = Column(String) # 'linkedin', 'indeed'
    credentials = Column(JSON) # Encrypted tokens/cookies
    last_synced = Column(DateTime)

class Application(Base):
    __tablename__ = "applications"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    job_title = Column(String)
    company = Column(String)
    job_url = Column(String, unique=True)
    status = Column(String) # 'applied', 'interview', 'offer', 'rejected'
    created_at = Column(DateTime)

class OutreachAction(Base):
    __tablename__ = "outreach_actions"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"))
    type = Column(String) # 'dm', 'comment', 'connection_request'
    target_url = Column(String)
    content = Column(Text)
    status = Column(String) # 'pending', 'sent', 'failed'

class AdminDevice(Base):
    """Tracks physical Android devices/emulators for mobile farming"""
    __tablename__ = "admin_devices"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    device_serial = Column(String, unique=True) # ADB serial
    status = Column(String) # 'idle', 'busy', 'offline'
    current_task_id = Column(String, nullable=True)
      `,
      language: 'python'
    },
    {
      title: '4. REST API Endpoints',
      content: 'Key endpoints for the frontend and admin dashboard.',
      code: `
# Authentication
POST /api/v1/auth/signup
POST /api/v1/auth/login -> { access_token }

# User Profile
GET /api/v1/profile/me
PUT /api/v1/profile/me (Update skills, roles)

# Automation Configuration
POST /api/v1/connect/{provider} (Securely store LinkedIn cookies)
GET /api/v1/dashboard/stats (Aggregated metrics)

# Tasks (Custom Answer Queue)
GET /api/v1/tasks (List pending answers)
POST /api/v1/tasks/{id}/polish (Call Gemini AI)
POST /api/v1/tasks/{id}/submit (Save final answer)

# Admin / Farming
GET /api/v1/admin/devices (View emulator farm status)
POST /api/v1/admin/trigger-scan (Manually trigger a scan for a user)
      `,
      language: 'text'
    },
    {
      title: '5. Implementation: Create Application',
      content: 'Endpoint to manually log an application (or used by the scraper).',
      code: `
# app/api/v1/endpoints/applications.py

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.api import deps
from app.schemas import ApplicationCreate, Application
from app.models import Application as ApplicationModel

router = APIRouter()

@router.post("/", response_model=Application)
def create_application(
    *,
    db: Session = Depends(deps.get_db),
    application_in: ApplicationCreate,
    current_user: User = Depends(deps.get_current_active_user),
):
    """
    Log a new job application.
    """
    # Check for duplicate
    existing = db.query(ApplicationModel).filter(
        ApplicationModel.job_url == application_in.job_url,
        ApplicationModel.user_id == current_user.id
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="Already applied to this job")

    app_obj = ApplicationModel(
        **application_in.dict(),
        user_id=current_user.id,
        status="applied"
    )
    db.add(app_obj)
    db.commit()
    db.refresh(app_obj)
    return app_obj
      `,
      language: 'python'
    },
    {
      title: '6. Implementation: Background Worker',
      content: 'Celery task that pulls a user, grabs an available farming device, and runs the scan.',
      code: `
# app/worker.py
from celery import Celery
from app.services.automation import AutomationService
from app.services.device_manager import DeviceManager
from app.db.session import SessionLocal

celery = Celery("jobpilot", broker="redis://localhost:6379/0")

@celery.task(name="scan_linkedin_jobs")
def scan_linkedin_jobs(user_id: str):
    db = SessionLocal()
    try:
        user = db.query(User).get(user_id)
        if not user.connected_accounts:
            return "No connected accounts"

        # 1. Lease an Android Device/Emulator
        device = DeviceManager.lease_device()
        if not device:
            # Retry later
            scan_linkedin_jobs.retry(countdown=300)

        # 2. Run Automation
        service = AutomationService(device_serial=device.serial)
        service.login(user.connected_accounts[0].credentials)
        
        new_jobs = service.search_jobs(keywords=user.profile.roles)
        
        # 3. Process Results
        for job in new_jobs:
            # AI Check: Is this job actually good?
            if GeminiService.evaluate_job_match(job.description, user.profile):
                # Apply or Log
                service.easy_apply(job)
                log_application(db, user, job)
                
    finally:
        if device:
            DeviceManager.release_device(device.id)
        db.close()
      `,
      language: 'python'
    },
    {
      title: '7. AI Integration (Gemini)',
      content: 'Python service examples for calling the LLM.',
      code: `
# app/services/ai_service.py
import os
from google import genai
from app.core.config import settings

client = genai.Client(api_key=settings.API_KEY)

def generate_recruiter_dm(user_profile, job_role, company):
    prompt = f"""
    Write a LinkedIn DM to a recruiter at {company} for a {job_role} position.
    
    Candidate Context:
    - Experience: {user_profile.experience_years} years
    - Skills: {', '.join(user_profile.skills)}
    
    Tone: Professional, senior, concise (under 300 chars).
    Action: Asking for a quick chat about the role.
    """
    
    response = client.models.generate_content(
        model="gemini-2.5-flash", 
        contents=prompt
    )
    return response.text

def polish_answer(draft_answer, question):
    prompt = f"""
    You are an expert career coach. Rewrite the following interview answer to be 
    impactful, using the STAR method. Target audience: Senior Hiring Managers.
    
    Question: {question}
    Draft: {draft_answer}
    """
    
    response = client.models.generate_content(
        model="gemini-2.5-flash", 
        contents=prompt
    )
    return response.text
      `,
      language: 'python'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Backend Specification</h1>
        <p className="text-slate-500 mt-2 text-lg">
          MVP Technical Design Document for JobPilot AI.
        </p>
      </div>

      <div className="space-y-12">
        {specs.map((section, idx) => (
          <section key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
              <h2 className="text-xl font-bold text-slate-800">{section.title}</h2>
            </div>
            <div className="p-6">
              <p className="text-slate-700 mb-6 leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
              {section.code && (
                <div className="relative group">
                  <div className="absolute top-0 right-0 px-3 py-1 bg-slate-700 text-slate-300 text-xs rounded-bl-lg rounded-tr-lg font-mono">
                    {section.language || 'text'}
                  </div>
                  <pre className="bg-slate-900 text-slate-50 p-6 rounded-lg overflow-x-auto text-sm font-mono leading-relaxed">
                    <code>{section.code.trim()}</code>
                  </pre>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};