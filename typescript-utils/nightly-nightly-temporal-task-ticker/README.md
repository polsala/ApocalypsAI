# Nightly Temporal Task Ticker

A type-safe CLI tool to define and track temporal tasks, categorizing them as 'Echoing' (overdue), 'Imminent', or 'Stable'. Keep your temporal responsibilities in check and avoid those pesky 'Echoing' tasks!

## Features

*   **Type-Safe Task Definition**: Define tasks with names, due dates, and descriptions using TypeScript interfaces.
*   **Whimsical Status Classification**: Tasks are automatically categorized:
    *   `Echoing`: The task's due date is in the past.
    *   `Imminent`: The task is due within the next 7 days (configurable).
    *   `Stable`: The task's due date is more than 7 days in the future.
*   **Persistent Storage**: Tasks are saved to a local JSON file.
*   **CLI Interface**: Easy-to-use command-line interface for adding, removing, listing, and checking task statuses.

## Installation

1.  **Prerequisites**: Ensure you have Node.js and npm (or yarn) installed.
    You'll also need `ts-node` and `typescript` globally or locally for development/running without compilation.
    ```bash
    npm install -g ts-node typescript
    ```

2.  **Clone the repository (or navigate to this utility's directory)**:
    ```bash
    git clone https://github.com/polsala/ApocalypsAI.git
    cd ApocalypsAI/typescript-utils/nightly-temporal-task-ticker
    ```

3.  **Install dependencies**:
    ```bash
    npm install
    ```

## Usage

Run the commands using `npx ts-node src/index.ts` followed by the command and its arguments.

### 1. Add a new task

```bash
npx ts-node src/index.ts add "Prepare for temporal anomaly" "2024-12-25" "Ensure all chronometers are synchronized"
```

*   `<name>`: The name of the task (required).
*   `<dueDate>`: The due date in `YYYY-MM-DD` format (required).
*   `[description]`: An optional description for the task.

### 2. List all tasks

```bash
npx ts-node src/index.ts list
```

Example Output:
```
--- Temporal Tasks ---
ID: 1a2b3c4d-e5f6-7890-1234-567890abcdef
  Name: Prepare for temporal anomaly
  Due: 2024-12-25
  Description: Ensure all chronometers are synchronized
  Status: Stable
----------------------
ID: f0e9d8c7-b6a5-4321-fedc-ba9876543210
  Name: Fix time-loop in sector 7
  Due: 2024-04-01
  Status: Echoing
----------------------
```

### 3. Get status of a specific task

```bash
npx ts-node src/index.ts status <task_id>
```

Example:
```bash
npx ts-node src/index.ts status 1a2b3c4d-e5f6-7890-1234-567890abcdef
```
Output:
```
Task 'Prepare for temporal anomaly' (ID: 1a2b3c4d-e5f6-7890-1234-567890abcdef) status: Stable
```

### 4. Remove a task

```bash
npx ts-node src/index.ts remove <task_id>
```

Example:
```bash
npx ts-node src/index.ts remove f0e9d8c7-b6a5-4321-fedc-ba9876543210
```

## Development

### Build

To compile the TypeScript code to JavaScript:

```bash
npm run build
```

### Testing

Run the automated tests:

```bash
npm test
```
