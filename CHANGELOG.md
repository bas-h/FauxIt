# Changelog

All notable changes to FauxIt will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2025-11-04

### Added
- **Auto-populate entire form feature**: New context menu option "Populate entire form with FauxIt" that fills all fields in a form with a single click
- Live progress tracking during form population showing "Populating field X of Y..."
- Summary notification displaying results after form population (e.g., "10 of 12 fields filled, 2 skipped")
- Error resilience - continues populating remaining fields even if some fail
- Automatic detection of parent form when right-clicking anywhere inside a form

### Changed
- Context menu now shows both options: individual field population and entire form population
- Password fields are automatically skipped during form auto-population for security

### Technical Details
- Added `handlePopulateForm()` function to sequentially populate all fillable fields in a form
- Added form tracking via `lastContextMenuForm` variable
- Fields are populated sequentially to avoid overwhelming the AI API
- Failed fields are logged to console for debugging purposes

## [1.0.0] - Initial Release

### Added
- AI-powered fake data generation using Chrome's built-in Gemini Nano model
- Right-click context menu for individual form field population
- Support for 15+ field types including:
  - Personal information (firstName, lastName, fullName, email, phone)
  - Address fields (streetAddress, city, state, zipCode, country)
  - Professional information (company, jobTitle)
  - Web fields (url, username)
  - Generic fields (date, number, text)
- Intelligent field type inference based on field attributes, labels, and placeholders
- Automatic AI model download with progress tracking
- Framework compatibility (React, Vue, Angular, vanilla JS)
- Security feature: Password fields are never auto-populated
- Toast notifications for user feedback
- Works on all websites with form fields
- Local processing - no data sent to external servers

### Security
- All AI processing happens locally using Chrome's built-in AI
- No external API calls or data transmission
- Password fields are explicitly excluded from auto-population
- No user data tracking or telemetry
