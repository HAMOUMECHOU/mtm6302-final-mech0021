
# Deadstock Log

## Project Information

- Developer: Hamou Mechou
- Course: MTM6302
- Assigned application: Deadstock Log
- My separate client project: StreamPlanner

## Overview

Deadstock Log is a responsive web application designed
to help users manage clothing inventory, track sales
and calculate financial performance.

## Live Application

https://hamoumechou.github.io/mtm6302-final-mech0021/

## Features

- Add clothing items with tags, status and financial information.
- Filter inventory by status.
- Update the status of individual items.
- Remove individual items with confirmation.
- Clear the entire archive with confirmation.
- Automatically calculate spending, revenue and net profit.
- Save and restore inventory using Local Storage.
- Display validation, success and error messages.
- Support desktop and mobile layouts.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Local Storage
- GitHub Pages

## Setup

1. Clone or download the repository.
2. Open the project folder in VS Code.
3. Open index.html using Live Server.

No additional dependencies or API keys are required.

## How to Use

1. Enter the clothing item name.
2. Select a tag and status.
3. Enter the acquisition cost and resale price in CAD.
4. Click Add Piece.
5. Use the inventory filters to organize items.
6. Update item statuses or remove items as needed.
7. Use Clear Archive to reset the inventory.

## Local Storage

Inventory data is saved automatically using the key
mtm6302-deadstock-log.

Saved items are restored when the page is refreshed.
Clear Archive removes only the application's storage key.

## Data Sources

All inventory information is entered by the user.
No external API or database is used.

## Documentation

- [Assigned Client Brief](docs/mtm6302-milestone-1-phil0473.pdf)
- [Application Plan](docs/application-plan.pdf)
- [Desktop Wireframe](docs/wireframe-desktop.png)
- [Mobile Wireframe](docs/wireframe-mobile.png)
- [Communication Log](docs/communication-log.md)
- [Milestone 3 Progress Note](docs/progress-note.md)
- [Testing Record](docs/testing-record.md)
- [Technical Summary](docs/technical-summary.md)
- [Final Reflection](docs/reflection.md)

## Known Limitations

- Data is stored in the current browser only.
- Inventory is not synchronized across devices.
- Clearing browser storage may remove saved data.
- No user accounts or cloud database are included.

## Credits

- Client concept: Kiera Philippe
- Development: Hamou Mechou
- Course: MTM6302, Algonquin College
- AI assistance: ChatGPT, for implementation guidance,
  debugging and documentation support.
