# Changelog
## 0.4.4 (2025-29-04)
### Adjustments
#### General
- Removed messages page. Not interested in implementing it anymore.

#### Header
- Removed bell (notifications) from header
- Swapped the ChangeLang globe side, making it consistent with all the application

#### Footer
- Removed messages icon from footer, swapping it out for the bell (notifications)

## 0.4.3 (2025-29-04)
### Features
#### Security
- Added cookie-based authentication
- Removed most of the local storage usage
- Now relies much more on the backend for authentication, making it more secure

#### General
- Added languages for new pages (admin, forbidden)

## 0.4.2 (2025-25-04)
### Fixes
#### Reviews
- Reviews now are properly allowed to have no text

## 0.4.1 (2025-22-04)
### Fixes
#### Screenshots
- Now also includes username and -review in screenshot file

## 0.4.0 (2025-22-04)
### Features
#### General
- Added share post button
- Share post downloads a review card to your device, making it easy to post anywhere

## 0.3.1 (2025-22-04)
### Fixes
#### Internationalization
- Now dates are correctly displayed on the right language.

#### Profile
- Fixed profile edition backend route

## 0.3.0 (2025-22-04)
### Features
#### General
- All site is now properly translated in both english or portuguese

## 0.2.1 (2025-22-04)
### Features
#### General
- Now displays the username on the post url

## 0.2.0 (2025-21-04)
### Features
#### General
- Added notifications

## 0.1.0 (2025-19-04)
### Features
#### General
- Added current tab indicator
- Added responsive design, now supporting bigger screens
- Added return button to post page, redirecting to feed or profile
- Now post cards and individual posts support whitespace

#### Profile
- Added bio item to profile
- Now displays the correct username on the profile page

#### Reviews
- Added edit review function
- Now colors stars on hover
- Posts now redirect to spotify link for album when clicked

### Fixes
#### Feed
- Fixed an issue where feed date was always set to today
