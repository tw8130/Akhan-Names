# NCBA BOOSTA - System Architecture and Frontend Improvement Document

## 1. Executive Summary
The NCBA BOOSTA system is transitioning from a vendor-owned platform (Pezesha) to a fully internal, bank-owned platform. This strategic move eliminates the 30% profit-sharing model, avoids vendor dependencies, reduces turnaround times for bug fixes and feature releases, and gives the bank complete control over customer data, loan management, and revenue. The new system will feature a modern **React-based frontend**, an internal scorecard developed by the NCBA Data Team, and deep integration with the bank's core T24 system for comprehensive loan and payment management.

## 2. Frontend Improvement Recommendations (React)
Based on the current pain points and blockers, the new React frontend must implement the following improvements:

### 2.1. CRB Status Handling
**Current Blocker:** A CRB issue results in an outright rejection of the loan application, though the limit stays visible, causing confusion.
**Recommendation:**
- The UI should keep the assigned loan limit visible.
- If a user has a negative CRB status, the "Apply for Loan" action should be disabled (grayed out).
- A prominent, clear flag or banner (e.g., in red or amber) must be displayed on the dashboard indicating that funds cannot be drawn due to a CRB issue, along with actionable steps on how to resolve it.

### 2.2. Revolving Credit / Partial Limit Utilization
**Current Blocker:** If a user applies for a partial amount (e.g., 1M from a 5M limit), the system blocks them from accessing the remaining balance until a new application is made from scratch.
**Recommendation:**
- Implement a true **Revolving Line of Credit** UI.
- The dashboard should clearly display:
  - **Total Approved Limit** (e.g., KES 5,000,000)
  - **Utilized Amount** (e.g., KES 1,000,000)
  - **Available Limit** (e.g., KES 4,000,000)
- Customers can take multiple tranches of loans up to their Available Limit. As they repay their outstanding balance, the Available Limit should dynamically update in real-time, allowing continuous borrowing without re-applying.

### 2.3. Multi-Anchor Capability
**Current Blocker:** Retailers associated with multiple anchors cannot get or utilize limits for both.
**Recommendation:**
- Implement a **Master Limit** system. The bank assigns one overarching master limit to the retailer based on their overall profile.
- During the loan application flow, introduce an **"Anchor Selection"** step. The retailer selects which specific anchor the current loan drawdown is intended for.
- The frontend will pass the selected Anchor ID to the backend, which will disburse the funds directly to that specific Anchor's account while deducting the amount from the master limit.

### 2.4. MPESA STK Push Retry Mechanism
**Current Blocker:** Entering a wrong MPESA PIN forces the user back to the "Pay Loan" button, creating a poor user experience.
**Recommendation:**
- The frontend should establish an active listener (e.g., via WebSockets or polling) while the STK push is active.
- If a failed transaction callback is received (due to incorrect PIN, timeout, or insufficient funds), the UI should display a "Transaction Failed" modal.
- Provide a **"Retry MPESA Prompt"** button directly within the modal, allowing the user up to 2 retries to trigger a new STK push without having to navigate back through the payment flow.

### 2.5. Automated Limit Revision & Digital Consent (Alert Management)
**Current Blocker:** Manual consent forms are required for limit revisions, necessitating physical visits by CPAs.
**Recommendation:**
- Build an **In-App Notification and Consent Management** module.
- When the backend scorecard revises a limit upwards, a push notification and in-app alert are triggered.
- The retailer can open the alert, review the new limit and the associated Terms & Conditions, and provide a digital signature or OTP verification to accept the new limit instantly. This eliminates physical paperwork and CPA visits.

---

## 3. Detailed System Architecture

To decouple from Pezesha and bring the system in-house, the architecture will be structured as follows:

### 3.1. Core Components
1. **Customer Frontend (React):** Web and Mobile-responsive React application handling customer onboarding, loan applications, repayments, and limit consent.
2. **API Gateway / Middleware:** Handles authentication, routing, and payload validation before sending requests to internal banking services.
3. **NCBA Internal Database:** A secure, on-premise database storing customer profiles, KYC data, master limits, and active loan states.
4. **NCBA Scorecard Engine:** Developed by the internal Data Team. It consumes data from the internal DB, transactional history, and external APIs (CRB, KRA) to dynamically generate and revise customer limits.
5. **Loan Management System (LMS):** An internal module built tightly into (or alongside) the Core Banking System. It manages the lifecycle of the loan.
6. **T24 Core Banking System:** Handles all heavy financial lifting:
   - Disbursements (Routing funds directly to Anchor accounts).
   - Payments & Collections (Integrating with MPESA).
   - Ledger entries (Loan value, generated revenue, insurance, etc.).

### 3.2. Architecture Diagram (Mermaid.js)

```mermaid
flowchart TD
    subgraph Frontend [Customer Interface]
        ReactApp[React Web/Mobile App]
    end

    subgraph Middleware [Integration Layer]
        APIGateway[NCBA API Gateway]
    end

    subgraph Data_Intelligence [Scoring & Intelligence]
        Scorecard[NCBA Scorecard Engine\n(Internal Data Team)]
        ExtAPIs[External APIs: CRB, KRA, IPRS]
    end

    subgraph Core_Banking [Backend & Financials]
        InternalDB[(NCBA Internal Database\nCustomer, Limits, Logs)]
        LMS[Internal LMS\nLoan Lifecycle Management]
        T24[T24 Core Banking System\nPayments, Disbursement, Ledger]
    end

    subgraph Partners [Ecosystem]
        Anchor[Anchor Bank Account]
        MPESA[MPESA API]
    end

    %% Flow interactions
    ReactApp <-->|HTTPS/REST| APIGateway
    APIGateway <--> InternalDB
    APIGateway <--> LMS
    APIGateway <--> Scorecard

    Scorecard -->|Check CRB/KYC| ExtAPIs
    Scorecard -->|Update Limits| InternalDB

    LMS <--> T24

    T24 -->|Disburse Funds| Anchor
    T24 <-->|STK Push / Paybill| MPESA
    APIGateway <-->|STK Retry Callbacks| MPESA

    %% Labels
    classDef frontend fill:#61dafb,stroke:#333,stroke-width:2px;
    classDef core fill:#e74c3c,stroke:#333,stroke-width:2px,color:#fff;
    classDef data fill:#f39c12,stroke:#333,stroke-width:2px,color:#fff;

    class ReactApp frontend;
    class T24,LMS core;
    class Scorecard data;
```

## 4. Conclusion
By migrating the NCBA BOOSTA platform to a fully internal ecosystem, the bank regains 100% of the revenue while significantly improving operational efficiency. The proposed React frontend enhancements address all current operational blockers—such as rigid limit utilization, multi-anchor constraints, and manual consent processes—resulting in a seamless, scalable, and highly performant product for NCBA's ecosystem of retailers and distributors.
