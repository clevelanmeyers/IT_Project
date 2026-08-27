# Hawk Eye Safety App: Planning Phase

## Project Scope

Hawk Eye is a personal and family safety dashboard. The MVP gives a user one place to view trusted-circle activity, access emergency assistance, start a walk-safe session, connect a nearby Bluetooth device, manage personal information, and review a daily safety summary.

The current implementation is a client-side Next.js prototype. Location services, alert delivery, authentication, persistent storage, and a real emergency-response integration are treated as future implementation boundaries in this plan and must be validated before production use.

## Design Proposal

### Purpose of the Project

Hawk Eye is designed to be a personal and family safety dashboard that helps people feel more secure when travelling alone, commuting, or moving through unfamiliar areas. The purpose of the project is to bring important safety actions into one clear interface instead of requiring the user to switch between a phone, messaging application, map, and wearable-device application during a stressful situation.

The system will allow a user to view the status of trusted people, manage a trusted safety circle, activate or cancel emergency assistance, start a Walk Safe monitoring session, and maintain personal and emergency information. During an active alert, a future production version should be able to share the user’s permitted location and relevant emergency information with authorised recipients. The prototype currently demonstrates these workflows with local client-side state and sample data; it does not claim to provide a live emergency-response service.

The design prioritises speed, clarity, accessibility, privacy, and reliability. The SOS action is intentionally prominent but must require deliberate activation to limit false alarms. Status information is presented at a glance, while profile and trusted-circle controls allow the user to keep important details accurate. The project will be successful when a user can understand their safety status quickly and complete the main safety workflows with minimal cognitive effort.

### Implementation Language and Technology

The application will be implemented primarily in **TypeScript** using **React** and the **Next.js App Router** framework. TypeScript is selected because static typing helps identify incorrect data structures and unsafe assumptions while the system handles sensitive information such as user profiles, trusted contacts, alerts, journeys, and location updates. It also improves maintainability as the prototype grows into a multi-module application.

React will provide the component-based user interface. The current interface uses React components and client-side state for dashboard interactions such as toggling SOS, starting Walk Safe Mode, managing circle members, editing profile details, and displaying Bluetooth status. Next.js will provide the application structure, routing, build process, and future server-side/API integration points. Styling will use CSS in the existing Next.js application, with `lucide-react` providing interface icons.

The planned production architecture will separate the presentation layer from domain logic, persistence, notification delivery, location services, and Bluetooth device adapters. A backend and database will be required for authenticated accounts, persistent trusted-circle data, alert history, consent records, and location updates. These services are outside the current client-side prototype and will be introduced only after their security, privacy, reliability, and feasibility requirements have been validated.

### SDLC Model Chosen for the Project

The project will use an **iterative and incremental Agile Software Development Life Cycle (SDLC) model**, supported by user-centred design and risk-driven prioritisation. This model is appropriate because safety workflows require usability testing, the technical integrations have uncertainty, and feedback may change how users expect SOS, trusted-circle, and Walk Safe features to behave.

Development will be divided into short increments. The first increment establishes the requirements, personas, risks, and interface structure. Later increments deliver the dashboard, SOS workflow, trusted-circle management, Walk Safe Mode, profile and medical information, Bluetooth support, and finally the backend integrations and production-quality security controls. Each increment will include design, implementation, testing, review, and a demonstrable outcome.

Agile iteration is preferable to completing the entire system in one pass because a false alarm, unclear permission, or confusing emergency state can have serious consequences. Early prototypes can be tested with representative users before the team commits to complex integrations. At the end of each iteration, feedback will be used to refine the product backlog, requirements, interface, and risk register.

The project will retain formal review gates for the academic deliverables. Requirements and feasibility must be reviewed before major development; the SRS and design models must be reviewed before backend expansion; and accessibility, security, reliability, and failure-mode testing must be completed before release. This combines Agile flexibility with the traceability and documentation expected for a safety-related academic project.

## i. Identification of Need

People travelling alone or moving through unfamiliar areas need quick access to help and a simple way to communicate their safety status to trusted contacts. Existing safety actions are often distributed across phone calls, messaging applications, maps, and wearable-device applications. This increases response time and makes it harder for a trusted contact to understand the situation.

Hawk Eye addresses this need by providing:

- A visible SOS action for an urgent incident.
- A trusted circle for family or friends.
- A live safety overview with locations and risk indicators.
- Walk Safe Mode for monitored journeys.
- Bluetooth-device connectivity as a foundation for nearby safety hardware.
- Personal and medical information that can support an emergency response.

### Problem Statement

The user needs a reliable, accessible safety dashboard that reduces the number of steps required to request help, monitor a journey, or check on trusted people while protecting sensitive location and personal data.

### Objectives

1. Reduce the time needed to activate emergency assistance.
2. Make trusted-circle status understandable at a glance.
3. Provide a monitored journey workflow with a clear start and end state.
4. Keep emergency and profile information accurate and easy to maintain.
5. Establish a modular foundation for secure backend and device integrations.

### Stakeholders

| Stakeholder | Interest |
|---|---|
| Primary user | Fast, clear personal safety actions and privacy control |
| Trusted contact | Accurate status and location during permitted sharing |
| Emergency response team | Actionable alert, location, and relevant medical context |
| Project team | Maintainable, testable, and secure software |
| Institution or assessor | Evidence of requirements analysis and software engineering practice |

## ii. Preliminary Investigation

### Current Situation

The prototype demonstrates the principal dashboard experience using local React state. It already represents the main user journeys: viewing the overview, toggling SOS, starting Walk Safe Mode, opening the trusted-circle form, editing profile data, and connecting or disconnecting a Bluetooth device where the browser supports Web Bluetooth.

### Initial Findings

- A dashboard is an appropriate primary interface because safety status must be scannable.
- SOS must be visually prominent but should require deliberate activation to reduce accidental alerts.
- The trusted circle needs a minimum viable group and a maximum manageable size.
- The application must remain useful when optional Bluetooth functionality is unavailable.
- Privacy messaging must be explicit because location and medical notes are sensitive.
- A production version needs server-side persistence and authenticated access; client-only state is insufficient for real emergency coordination.

### Investigation Questions

- What information is legally and operationally required by an emergency responder?
- Which location provider and notification channel provide acceptable availability and cost?
- Which Bluetooth devices and browser permissions are in scope?
- How should the app behave when GPS, network, battery, or notification permissions fail?
- Which users may see live locations, and how can sharing be revoked?

### Proposed Evidence-Gathering Activities

- Interview potential users and trusted contacts.
- Compare existing personal-safety workflows and response times.
- Prototype and usability-test SOS, Walk Safe, and circle-management flows.
- Test browser, mobile, GPS, notification, and Bluetooth constraints.
- Review applicable privacy, data-retention, and emergency-service requirements.

## iii. Feasibility Study

| Feasibility area | Assessment | Decision / action |
|---|---|---|
| Technical | Feasible as a responsive Next.js web application. Real-time tracking and alerts require APIs, authentication, a database, and a notification service. | Build the UI prototype first, then validate each integration with a proof of concept. |
| Operational | The workflows match common safety behaviours and can be designed for low cognitive load. False alarms and unclear permissions are operational risks. | Test with representative users and define escalation and cancellation rules. |
| Economic | A prototype has low direct cost. Production cost will include hosting, maps, messaging, monitoring, and support. | Prepare a cost model before production deployment. |
| Schedule | An MVP can be delivered in staged iterations, but emergency integrations and security testing are schedule risks. | Prioritise core flows and reserve time for integration and testing. |
| Legal and ethical | Location, contact, and medical data require consent, access control, retention rules, and transparent user communication. | Obtain institutional/legal review before collecting real data. |
| Usability and accessibility | A high-contrast, responsive dashboard is feasible. Emergency actions must work with keyboard navigation, screen readers, and touch. | Include WCAG-oriented checks in every UI iteration. |

### Feasibility Conclusion

The project is feasible as an academic MVP and demonstrator. It is not yet suitable for real emergency reliance because the current client-side prototype does not provide authenticated persistence, verified location accuracy, guaranteed alert delivery, or operational response coverage.

## iv. Project Planning

### Delivery Strategy

The project will use short, incremental iterations. Each iteration produces a demonstrable slice, receives feedback, and updates the requirements and risk register. The initial release will focus on the dashboard and simulated safety workflows; production integrations will follow only after feasibility and security validation.

### MVP Deliverables

- Responsive dashboard and navigation.
- SOS activation and cancellation states.
- Trusted-circle add, edit, and delete workflows.
- Walk Safe Mode start and stop states.
- Profile and emergency-note management.
- Optional Bluetooth connection status.
- Safety summary and operational-status feedback.
- Requirements, diagrams, test evidence, and deployment notes.

### Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| False or accidental SOS | High | Deliberate activation, confirmation/cancel path, audit trail, user testing |
| Location or network failure | High | Show stale/offline state, retry, last-known timestamp, alternate contact path |
| Unauthorised location access | High | Authentication, least privilege, consent, encryption, access logging |
| Notification delivery failure | High | Delivery acknowledgement, retries, fallback channels, clear failure state |
| Bluetooth/browser incompatibility | Medium | Feature detection and a useful disconnected experience |
| Scope expansion | Medium | Treat maps, wearables, responder integration, and analytics as separate increments |

### Quality Strategy

Requirements will be traced to acceptance tests. The team will use unit tests for state transitions, integration tests for forms and API boundaries, accessibility checks for key workflows, responsive testing on mobile and desktop, and security review before any real personal data is used.

## v. Project Scheduling (PERT Chart and Gantt Chart)

### PERT Chart

Estimates are in working days. The expected duration uses $E = (O + 4M + P) / 6$, where $O$ is optimistic, $M$ is most likely, and $P$ is pessimistic.

```mermaid
flowchart LR
    A[ A Requirements and interviews<br/>O2 M3 P5<br/>E3.2 ] --> B[ B Feasibility and risk review<br/>O2 M3 P6<br/>E3.3 ]
    B --> C[ C UX and data-model design<br/>O3 M5 P8<br/>E5.2 ]
    C --> D[ D Dashboard MVP implementation<br/>O5 M8 P12<br/>E8.2 ]
    C --> E[ E Backend and security proof of concept<br/>O5 M10 P15<br/>E10.0 ]
    D --> F[ F Integration and persistence<br/>O4 M7 P12<br/>E7.3 ]
    E --> F
    F --> G[ G Testing, accessibility, and refinement<br/>O4 M6 P10<br/>E6.3 ]
    G --> H[ H Documentation and release<br/>O2 M3 P5<br/>E3.2 ]
    classDef critical fill:#f8d7da,stroke:#a61e2b,color:#111;
    class A,B,C,E,F,G,H critical;
```

The likely critical path is A-B-C-E-F-G-H, with an expected duration of approximately 38.5 working days. D can proceed in parallel with the backend proof of concept, but integration cannot finish until both are ready. Estimates should be recalculated after requirements and the proof of concept are complete.

### Gantt Chart

```mermaid
gantt
    title Hawk Eye MVP schedule
    dateFormat  YYYY-MM-DD
    axisFormat  %d %b
    section Discovery
    Requirements and interviews       :a1, 2026-09-01, 3d
    Feasibility and risk review      :a2, after a1, 3d
    section Design
    UX and data-model design         :a3, after a2, 5d
    section Build
    Dashboard MVP implementation     :a4, after a3, 8d
    Backend and security proof       :a5, after a3, 10d
    Integration and persistence      :a6, after a5, 7d
    section Quality and release
    Testing and accessibility        :a7, after a6, 6d
    Documentation and release        :a8, after a7, 3d
```

The dates are a planning baseline, not a commitment. They should be updated when the team confirms availability, dependencies, and the academic submission date.

## vi. Software Requirements Specifications (SRS)

### 1. Purpose and Scope

The system shall provide a safety dashboard for a registered user and authorised trusted contacts. The academic MVP may use simulated data, but its interfaces should support later integration with authenticated services.

### 2. Functional Requirements

| ID | Requirement |
|---|---|
| FR-01 | The system shall display the user’s safety overview and current operational status. |
| FR-02 | The user shall be able to activate and cancel an SOS alert through a deliberate action. |
| FR-03 | The system shall show the SOS state and the information shared during an active alert. |
| FR-04 | The user shall be able to add, edit, and remove trusted-circle members within configured limits. |
| FR-05 | The system shall display trusted-circle member status, role, and permitted location information. |
| FR-06 | The user shall be able to start and stop a Walk Safe session. |
| FR-07 | The system shall show a clear unavailable or disconnected state when Bluetooth is unsupported or disconnected. |
| FR-08 | The user shall be able to update contact details and an emergency note. |
| FR-09 | The system shall validate required fields and preserve privacy-sensitive data only for authorised users. |
| FR-10 | The system shall record timestamps for safety events and location updates in the production implementation. |

### 3. Non-functional Requirements

- **Usability:** The primary safety action shall be discoverable immediately and key status information shall be scannable.
- **Accessibility:** Core flows shall support keyboard use, visible focus, semantic labels, sufficient contrast, and screen readers.
- **Performance:** The initial dashboard should become interactive quickly on a typical mobile connection; loading and stale-data states must be visible.
- **Reliability:** Alert creation shall provide success, retry, and failure feedback and shall not silently discard an event.
- **Security:** Use authenticated sessions, least-privilege access, encrypted transport and storage, validation, and audit logs.
- **Privacy:** Location sharing shall be consent-based, purpose-limited, revocable, and governed by retention rules.
- **Compatibility:** The interface shall support current major desktop and mobile browsers; Bluetooth shall be capability-detected.
- **Maintainability:** UI, domain state, persistence, notification, and device adapters should remain separable and testable.

### 4. Acceptance Criteria

A release is acceptable when a user can complete the main flows without console errors, the relevant state is visible after every action, invalid data is rejected, mobile and desktop layouts remain usable, and automated/manual tests cover the safety-critical transitions.

## vii. Software Engineering Paradigm Applied

The project applies an **iterative and incremental Agile paradigm**, supported by component-based development and user-centred design.

- Work is divided into small increments such as dashboard, SOS, trusted circle, and Walk Safe.
- Each increment has demonstrable acceptance criteria and can be tested independently.
- Feedback from users and feasibility tests can change later increments without discarding the whole product.
- React components provide a modular presentation layer, while domain rules should be kept separate as integrations are added.
- Risk-driven prioritisation places SOS, privacy, reliability, and accessibility ahead of secondary features.

A traditional staged review is retained at the planning, feasibility, SRS, and release gates so that the academic project has clear evidence and sign-off points.

## viii. Data Models and System Design Diagrams

### Context-Level Data Flow Diagram (DFD)

```mermaid
flowchart LR
    U[User] -->|profile, SOS, journey actions| S((Hawk Eye Safety System))
    T[Trusted Contact] -->|authorised status request| S
    B[Bluetooth Device] -->|device status and signals| S
    S -->|status, alerts, route feedback| U
    S -->|permitted alert and location| T
    S -->|alert payload| R[Response Team]
    S -->|read/write| D[(Safety Data Store)]
    L[Location Service] -->|location updates| S
    S -->|location request| L
```

### Control Flow: SOS

```mermaid
flowchart TD
    A([Idle]) --> B[User deliberately activates SOS]
    B --> C{Activation valid?}
    C -- No --> D[Show validation or cancellation feedback]
    D --> A
    C -- Yes --> E[Create alert and capture permitted location]
    E --> F{Alert delivered?}
    F -- No --> G[Show failure and retry/fallback option]
    G --> E
    F -- Yes --> H[Notify response team and trusted contacts]
    H --> I[Display active SOS and live status]
    I --> J{User cancels or responder closes?}
    J -- No --> I
    J -- Yes --> K[Close alert and record outcome]
    K --> A
```

### SOS State Diagram

```mermaid
stateDiagram-v2
    [*] --> Ready
    Ready --> Activating: deliberate activation
    Activating --> Active: alert accepted
    Activating --> Ready: validation/cancel
    Active --> Retrying: delivery failure
    Retrying --> Active: delivery acknowledged
    Retrying --> Failed: retries exhausted
    Failed --> Ready: user acknowledges
    Active --> Resolved: cancel or responder closes
    Resolved --> Ready: reset
```

### SOS Sequence Diagram

```mermaid
sequenceDiagram
    actor User
    participant UI as Hawk Eye UI
    participant API as Safety API
    participant Location as Location Service
    participant Notify as Notification Service
    participant Responder as Response Team

    User->>UI: Activate SOS
    UI->>API: Create alert
    API->>Location: Request permitted current location
    Location-->>API: Coordinates and timestamp
    API->>Notify: Send alert payload
    Notify->>Responder: Deliver alert
    Responder-->>Notify: Acknowledge receipt
    Notify-->>API: Delivery status
    API-->>UI: Active SOS and status
    User->>UI: Cancel SOS
    UI->>API: Close alert
    API-->>UI: Resolved state
```

### Entity Relationship Model

```mermaid
erDiagram
    USER ||--o{ CIRCLE_MEMBERSHIP : authorises
    TRUSTED_CONTACT ||--o{ CIRCLE_MEMBERSHIP : belongs_to
    USER ||--o{ SAFETY_ALERT : creates
    SAFETY_ALERT ||--o{ ALERT_RECIPIENT : notifies
    TRUSTED_CONTACT ||--o{ ALERT_RECIPIENT : receives
    USER ||--o{ JOURNEY : starts
    JOURNEY ||--o{ LOCATION_UPDATE : records
    USER ||--o{ DEVICE : registers

    USER {
        uuid user_id PK
        string name
        string phone
        string email
        string emergency_note
    }
    TRUSTED_CONTACT {
        uuid contact_id PK
        string name
        string relationship
        string phone
    }
    CIRCLE_MEMBERSHIP {
        uuid membership_id PK
        uuid user_id FK
        uuid contact_id FK
        boolean location_consent
    }
    SAFETY_ALERT {
        uuid alert_id PK
        uuid user_id FK
        string status
        datetime created_at
        datetime resolved_at
    }
    ALERT_RECIPIENT {
        uuid recipient_id PK
        uuid alert_id FK
        uuid contact_id FK
        string delivery_status
    }
    JOURNEY {
        uuid journey_id PK
        uuid user_id FK
        string status
        datetime started_at
        datetime ended_at
    }
    LOCATION_UPDATE {
        uuid update_id PK
        uuid journey_id FK
        decimal latitude
        decimal longitude
        datetime recorded_at
    }
    DEVICE {
        uuid device_id PK
        uuid user_id FK
        string device_name
        string connection_status
    }
```

### Class Diagram

```mermaid
classDiagram
    class User {
        +id: UUID
        +name: string
        +updateProfile()
        +activateSOS()
        +startJourney()
    }
    class TrustedCircle {
        +members: TrustedContact[]
        +addMember()
        +editMember()
        +removeMember()
    }
    class TrustedContact {
        +id: UUID
        +name: string
        +relationship: string
        +locationConsent: boolean
    }
    class SafetyAlert {
        +id: UUID
        +status: AlertStatus
        +createdAt: Date
        +resolve()
    }
    class Journey {
        +id: UUID
        +status: JourneyStatus
        +start()
        +stop()
    }
    class LocationService {
        +getCurrentLocation()
        +subscribeToUpdates()
    }
    class NotificationService {
        +sendAlert()
        +getDeliveryStatus()
    }

    User "1" --> "1" TrustedCircle
    TrustedCircle "1" o-- "3..6" TrustedContact
    User "1" --> "0..*" SafetyAlert
    User "1" --> "0..*" Journey
    Journey --> LocationService
    SafetyAlert --> NotificationService
```

### Use-Case Diagram

```mermaid
flowchart LR
    U[Primary User]
    T[Trusted Contact]
    R[Response Team]
    D[Bluetooth Device]
    subgraph H[Hawk Eye]
        UC1((View safety overview))
        UC2((Manage trusted circle))
        UC3((Activate or cancel SOS))
        UC4((Start or stop Walk Safe))
        UC5((Manage profile and medical note))
        UC6((Connect device))
        UC7((Receive and acknowledge alert))
    end
    U --- UC1
    U --- UC2
    U --- UC3
    U --- UC4
    U --- UC5
    U --- UC6
    T --- UC1
    R --- UC7
    D --- UC6
    UC3 -. includes .-> UC7
```

### Activity Diagram: Walk Safe

```mermaid
flowchart TD
    A([User chooses Walk Safe]) --> B[Review permissions and destination]
    B --> C{Permissions available?}
    C -- No --> D[Explain missing permission]
    D --> Z([End])
    C -- Yes --> E[Start journey session]
    E --> F[Monitor route, time, and permitted signals]
    F --> G{Arrived safely?}
    G -- No --> H{Risk or timeout detected?}
    H -- No --> F
    H -- Yes --> I[Prompt user and offer SOS]
    I --> J{User responds?}
    J -- Yes --> F
    J -- No --> K[Escalate according to policy]
    K --> Z
    G -- Yes --> L[End journey and stop sharing]
    L --> Z
```

### CRC Model

| Class | Responsibilities | Collaborators |
|---|---|---|
| User | Own profile, start safety actions, control consent | SafetyAlert, Journey, TrustedCircle |
| TrustedCircle | Manage trusted contacts and sharing permissions | User, TrustedContact |
| SafetyAlert | Track alert lifecycle and delivery state | User, NotificationService, LocationService |
| Journey | Track Walk Safe lifecycle and timeout rules | User, LocationService |
| LocationService | Obtain and timestamp location data | Journey, SafetyAlert |
| NotificationService | Deliver alerts and expose delivery status | SafetyAlert, Response Team |
| DeviceAdapter | Connect/disconnect supported Bluetooth devices | User, Journey |

### Traceability Summary

| Requirement area | Main design artefacts |
|---|---|
| SOS and emergency response | SOS control flow, state diagram, sequence diagram, SafetyAlert class |
| Trusted circle and privacy | DFD, ER model, use cases, CRC model |
| Walk Safe | Activity diagram, Journey class, LocationUpdate entity |
| Bluetooth | DFD, use case, Device class/adapter responsibility |
| Profile and medical data | ER model, User class, SRS security/privacy requirements |

## Planning Assumptions and Approval Gates

- All sample people, locations, phone numbers, and medical notes in the prototype are fictional.
- No production emergency service is implied by the prototype’s SOS label.
- The academic supervisor or product owner approves the SRS before implementation expands beyond the prototype.
- Security, privacy, accessibility, and failure-mode tests are release gates, not optional post-release work.
- The schedule, estimates, and data model must be reviewed when backend and notification providers are selected.
