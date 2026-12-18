# Web Growth WhatsApp Automation Workflow Architecture

## Overview
Complete workflow ecosystem with 16 active workflows that handle the entire customer journey from first message to conversation closure, with proper CRM stage synchronization and human handoff capabilities.

---

## Workflow Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    CUSTOMER SENDS MESSAGE                        │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│  WG — NEW MESSAGE AUTO-REPLY (NEW_MESSAGE trigger)              │
│  • Immediate acknowledgment                                     │
│  • Sets expectations for response time                          │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│  WG — MASTER INTAKE ROUTER (CONVERSATION_OPENED trigger)        │
│  • Sends welcome message                                        │
│  • Asks service selection question                              │
│  • Routes based on answer → adds WG_ROUTE_* tags               │
└────────────────────────────┬────────────────────────────────────┘
                             │
                ┌────────────┴────────────┐
                │                         │
                ▼                         ▼
    ┌───────────────────────┐   ┌──────────────────────┐
    │ Service Workflows     │   │ General Enquiry      │
    │ (TAG_ADDED triggers)  │   │ (WG_ROUTE_OTHER)     │
    └───────────┬───────────┘   └──────────┬───────────┘
                │                          │
                ▼                          │
    ┌───────────────────────┐             │
    │ • Business Website    │             │
    │ • Website Redesign    │             │
    │ • Landing Page        │             │
    │ • Ecommerce           │             │
    │ • SEO & Growth        │             │
    │ • Maintenance         │             │
    │ • Automation & CRM    │             │
    │ • Pricing & Packages  │             │
    │ • Existing Client     │             │
    └───────────┬───────────┘             │
                │                         │
                ▼                         │
    ┌───────────────────────┐             │
    │ Qualification Flow    │             │
    │ • Asks 5-6 questions  │             │
    │ • Adds WG_LEAD tag    │             │
    │ • Sets CRM: QUALIFIED │             │
    │ • Adds internal note  │             │
    └───────────┬───────────┘             │
                │                         │
                ▼                         │
    ┌───────────────────────┐             │
    │ Next Step Question    │             │
    │ • Request quote       │             │
    │ • See portfolio       │             │
    │ • Talk to person      │             │
    └───────────┬───────────┘             │
                │                         │
        ┌───────┴────────┬───────────────┐
        │                │               │
        ▼                ▼               ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Request      │ │ Talk to      │ │ See          │
│ Quote        │ │ Person       │ │ Portfolio    │
└──────┬───────┘ └──────┬───────┘ └──────┬───────┘
       │                │                │
       ▼                │                │
┌──────────────┐        │                │
│ CRM: QUOTE_  │        │                │
│ REQUESTED    │        │                │
│ + HOT_LEAD   │        │                │
│ tag          │        │                │
└──────┬───────┘        │                │
       │                │                │
       ▼                ▼                │
┌──────────────┐ ┌──────────────┐        │
│ WG — QUOTE   │ │ WG — HUMAN   │        │
│ FOLLOW-UP    │ │ HANDOFF      │        │
│ (CRM_STAGE_  │ │ (TAG_ADDED:  │        │
│ CHANGED)     │ │ HUMAN_       │        │
└──────────────┘ │ REQUESTED)   │        │
                 └──────┬───────┘        │
                        │                │
                        ▼                │
                 ┌──────────────┐        │
                 │ CRM: HUMAN_  │        │
                 │ HANDOFF      │        │
                 │ + notify team│        │
                 └──────────────┘        │
                                         │
       ┌─────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────────────────────────────┐
│  WG — CONVERSATION CLOSING (KEYWORD trigger)                    │
│  Triggers on: "bye", "goodbye", "thanks", "that is all", etc.   │
│  • Sends closing message                                        │
│  • Sets CRM: CLOSED                                             │
│  • Adds follow-up note                                          │
└─────────────────────────────────────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────────────────────────────┐
│  WG — NO REPLY FOLLOW-UP (NO_CUSTOMER_REPLY trigger)            │
│  • Two-touch follow-up sequence                                 │
│  • Checks for customer response before sending                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## CRM Stage Lifecycle

### Stage Progression
1. **NEW** → Initial contact, no qualification yet
2. **QUALIFIED** → Completed service qualification questions
3. **QUOTE_REQUESTED** → Customer requested quotation (HOT_LEAD)
4. **HUMAN_HANDOFF** → Customer wants to speak with team member
5. **CLOSED** → Conversation ended by customer

### Stage Transitions
- `NEW` → `QUALIFIED`: After completing service qualification flow
- `QUALIFIED` → `QUOTE_REQUESTED`: When customer selects "Request quotation"
- `QUALIFIED` → `HUMAN_HANDOFF`: When customer selects "Talk to person"
- Any stage → `CLOSED`: When customer indicates conversation is complete

---

## Tag System

### Routing Tags (Added by MASTER INTAKE ROUTER)
- `WG_ROUTE_WEBSITE` - Business website inquiry
- `WG_ROUTE_REDESIGN` - Website redesign inquiry
- `WG_ROUTE_LANDING` - Landing page inquiry
- `WG_ROUTE_ECOMMERCE` - Ecommerce store inquiry
- `WG_ROUTE_SEO` - SEO & growth inquiry
- `WG_ROUTE_MAINTENANCE` - Maintenance/fixes inquiry
- `WG_ROUTE_AUTOMATION` - Automation/CRM inquiry
- `WG_ROUTE_PRICING` - Pricing/packages inquiry
- `WG_ROUTE_SUPPORT` - Existing client support
- `WG_ROUTE_OTHER` - General enquiry

### Lead Status Tags
- `WG_LEAD` - Qualified lead (added after qualification flow)
- `HOT_LEAD` - High priority (added when quote requested)
- `HUMAN_REQUESTED` - Customer wants human assistance

### Interest Tags (Added by service workflows)
- `Interest: Website Design`
- `Interest: Website Redesign`
- `Interest: Landing Page`
- `Interest: Ecommerce`
- `Interest: SEO`
- `Interest: Maintenance`
- `Interest: Automation`
- `Interest: Pricing`

---

## Workflow Details

### 1. WG — NEW MESSAGE AUTO-REPLY
**Trigger:** NEW_MESSAGE  
**Purpose:** Immediate acknowledgment  
**Actions:**
- Sends welcome message with expectations
- Sets stage to NEW (implicit)

### 2. WG — MASTER INTAKE ROUTER
**Trigger:** CONVERSATION_OPENED  
**Purpose:** Route customer to appropriate service flow  
**Actions:**
- Sends personalized welcome
- Asks service selection question (10 options)
- Routes based on answer → adds WG_ROUTE_* tag

### 3. Service Workflows (9 workflows)
**Trigger:** TAG_ADDED (each listens for specific WG_ROUTE_* tag)  
**Purpose:** Qualify leads and gather requirements  
**Actions:**
- Removes routing tag
- Adds interest tag
- Sends service-specific pricing/info
- Asks 5-6 qualification questions
- Adds WG_LEAD tag
- Sets CRM stage to QUALIFIED
- Adds internal note with all answers
- Asks next step (quote/portfolio/human)

### 4. WG — QUOTE FOLLOW-UP
**Trigger:** CRM_STAGE_CHANGED (stage = QUOTE_REQUESTED)  
**Purpose:** Follow up on quote requests  
**Actions:**
- Sends check-in message
- Adds internal note about follow-up

### 5. WG — HUMAN HANDOFF
**Trigger:** TAG_ADDED (tag = HUMAN_REQUESTED)  
**Purpose:** Notify team and set expectations  
**Actions:**
- Sends notification message
- Adds internal note for team
- Sets CRM stage to HUMAN_HANDOFF

### 6. WG — CONVERSATION CLOSING
**Trigger:** KEYWORD (bye, goodbye, thanks, etc.)  
**Purpose:** Properly close conversation  
**Actions:**
- Sends closing message
- Sets CRM stage to CLOSED
- Adds follow-up note

### 7. WG — NO REPLY FOLLOW-UP
**Trigger:** NO_CUSTOMER_REPLY  
**Purpose:** Two-touch follow-up sequence  
**Actions:**
- Checks for customer response
- Sends follow-up messages if no response

---

## Conversation Lifecycle States

### Open Conversations
- Customer can send messages
- Workflows are active and responding
- CRM stage updates occur automatically

### Closed Conversations
- Triggered by customer saying goodbye/thanks
- CRM stage set to CLOSED
- Follow-up scheduled for 7 days if no response

### Human Handoff
- Customer requested human assistance
- Team notified via internal note
- CRM stage set to HUMAN_HANDOFF
- Awaiting team member response

---

## Testing the Workflow System

### Test Scenario 1: New Lead - Business Website
1. Send "Hello" to WhatsApp number
2. Auto-reply should acknowledge
3. Master intake router asks service question
4. Select "Business website"
5. Complete qualification questions
6. Select "Request quotation"
7. Should receive quote confirmation + HOT_LEAD tag

### Test Scenario 2: Human Handoff
1. Go through any service qualification flow
2. Select "Talk to person"
3. Should receive handoff notification
4. Team should be notified internally

### Test Scenario 3: Conversation Closing
1. After any interaction, send "Thanks, that's all"
2. Should receive closing message
3. CRM stage should update to CLOSED

---

## Monitoring & Analytics

### Key Metrics to Track
- Response time (auto-reply should be instant)
- Qualification completion rate
- Quote request conversion rate
- Human handoff frequency
- Conversation closure rate

### Dashboard Views
- Workflow runs: `/admin/whatsapp/automations/?section=workflows`
- Analytics: `/admin/whatsapp/analytics/`
- Conversations: `/admin/whatsapp/conversations/`

---

## Maintenance Notes

### Adding New Service Workflows
1. Create new workflow with TAG_ADDED trigger
2. Listen for new WG_ROUTE_* tag
3. Follow qualification flow pattern
4. Update MASTER INTAKE ROUTER to add new routing tag

### Modifying Qualification Questions
1. Edit the service workflow actions
2. Update ASK_QUESTION steps
3. Test with real conversation flow

### Updating CRM Stages
1. Check available stages in database
2. Update UPDATE_CRM_STAGE actions
3. Ensure stage transitions make sense

---

## Troubleshooting

### Workflow Not Triggering
1. Check workflow status is ACTIVE
2. Verify trigger configuration is correct
3. Check webhook is receiving events
4. Review automation runs for errors

### Wrong CRM Stage
1. Verify UPDATE_CRM_STAGE action value
2. Check stage exists in database
3. Review workflow execution order

### Duplicate Messages
1. Check for overlapping triggers
2. Review condition configurations
3. Ensure tags are being removed after use

---

## Summary

This workflow system provides:
- ✅ Immediate response to all new messages
- ✅ Intelligent routing based on service selection
- ✅ Comprehensive lead qualification
- ✅ Proper CRM stage synchronization
- ✅ Human handoff capability
- ✅ Professional conversation closure
- ✅ Follow-up sequences for engaged leads
- ✅ Complete audit trail via internal notes

All 16 workflows are ACTIVE and properly connected to handle the complete customer journey.