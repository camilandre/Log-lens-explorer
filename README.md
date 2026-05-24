# ⚡️ Log-lens Explorer

> A high-performance, minimalist log observability platform designed for real-time debugging and system analysis.

## 📖 Overview
Log-lens Explorer is a frontend-heavy operations tool built to handle massive streams of log data without compromising browser performance. It features a dark-themed, minimalist UI focused on developer ergonomics, real-time data ingestion, and deep visual analytics.

## ✨ Core Use Cases
* **Real-Time Log Tailing:** Seamlessly stream and display thousands of incoming logs per minute without DOM freezing or browser lag.
* **Deep JSON Inspection:** Click on any log entry to explore its nested metadata in a beautifully formatted, collapsible JSON tree.
* **Rapid Fault Isolation:** Filter massive datasets instantly by Service, Log Level (`error`, `warn`, `info`), and Date Range using a Spotlight-style search.
* **System Analytics (Home Dashboard):** Visualize system health through hourly/daily log aggregation charts and access frequently used "Saved Queries" for rapid debugging.

## 🏗️ Architecture & Technical Decisions

### 1. The Mock-First Strategy (Dependency Inversion)
To ensure frontend development moves at maximum velocity without backend blockers, this application uses a Dependency Inversion pattern for data fetching. 
* Data is handled by a generic `LogService` interface.
* Currently, it uses a `MockLogAdapter` that generates stochastic, realistic server logs. 
* Transitioning to a production API only requires injecting an `HttpLogAdapter`—**zero visual components need to be refactored.**

### 2. Rendering Engine: Virtual Scrolling
Rendering thousands of DOM nodes for log lines is a performance anti-pattern. This project uses **Virtual Scrolling** (via TanStack Virtual) to only render the ~40 log lines currently visible in the user's viewport, ensuring 60fps scrolling regardless of the dataset size.

### 3. Tech Stack
* **Framework:** React 19 + TypeScript
* **State Management:** Zustand (for lightweight, unopinionated global state)
* **Styling:** Tailwind CSS + custom dark mode palette
* **Data Visualization:** Recharts (for the Home analytics dashboard)

## 💻 Tech Stack

The repository's `package.json` may not yet include some libraries referenced above. Fill in the fields below and I'll update the project accordingly.

- `zustand`, `tailwindcss` 
- Desired React version: `19`
- Package manager: `pnpm`

## Framework Selection: Why React over Vue/Angular?
While this project could be built with any modern framework, React was chosen for three specific reasons:
1. **Ecosystem for Data-Intensive UIs:** The React ecosystem provides battle-tested, headless libraries specifically designed for heavy data grids and virtualization (like TanStack Virtual), which are crucial for rendering massive log streams.
2. **Predictable State Management:** Real-time log tailing combined with complex active filters requires a highly predictable, immutable state flow. React's unidirectional data flow, paired with Zustand, keeps the rendering cycle clean and debuggable.
3. **Adaptability:** As an engineer with a strong background in Vue and Lit Elements, building this complex architecture in React demonstrates framework agnosticism and the ability to adapt to the industry's most widely adopted ecosystem.


## 🗺️ Roadmap
- [ ] **Phase 1:** Define strict TypeScript contracts and the `MockLogAdapter`.
- [ ] **Phase 2:** Build the Core Log Viewer (Virtual Scroller + JSON Tree).
- [ ] **Phase 3:** Develop the Spotlight Search and Filtering engine.
- [ ] **Phase 4:** Build the Home Dashboard with aggregation charts and Saved Queries.
- [ ] **Phase 5:** Implement Authentication/Connection screen.