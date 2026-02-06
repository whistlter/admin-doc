---
sidebar_position: 2
---

# User Journeys

Key workflows from the admin's perspective.

## Journey 1: Handling a Policy Violation (User)

**Scenario**: An admin receives a report that a user is posting inappropriate content.

```
1. Admin logs into dashboard
2. Navigates to /users
3. Searches for the reported user by name or email
4. Clicks "View" to see user profile and community memberships
5. Reviews the user's communities and activity
6. Decides to block the user:
   a. Returns to user list
   b. Clicks action menu → "Suspend User"
   c. Confirms in the dialog
7. User is blocked -- they can no longer access the platform
8. Action is logged in activity logs
```

**If the user appeals successfully:**
```
1. Admin finds the blocked user (filter by "Blocked" status)
2. Clicks action menu → "Activate User"
3. Confirms activation
4. User regains platform access
```

## Journey 2: Creating a New Community

**Scenario**: The product team wants to launch a themed community.

```
1. Admin logs in and navigates to /community
2. Clicks "Create community" button
3. Side panel opens with the form:
   - Enters community name
   - Writes a description
   - Selects a category (Technology, Business, Lifestyle, Education)
   - Uploads a cover image (JPG/PNG, max 2MB)
   - Sets visibility (Public or Private)
   - Assigns an owner from the users list
4. Clicks "Create Community"
5. Community appears in the list, ready for users to join
```

## Journey 3: Managing a Problematic Community

**Scenario**: A community is generating excessive reports.

```
1. Admin navigates to /community
2. Searches for or filters to find the community
3. Clicks "View" to see community details
4. Reviews:
   - Overview tab: community settings and info
   - Members tab: who's in the community
   - Posts tab: content being posted
5. Decision A - Suspend temporarily:
   a. Returns to list → action menu → "Suspend Community"
   b. Members can no longer post or join
   c. Existing content remains visible
6. Decision B - Delete permanently:
   a. Action menu → "Delete community"
   b. Confirms deletion
   c. All posts, comments, and member data removed
```

## Journey 4: Helping a Locked-Out User

**Scenario**: A user contacts support because they forgot their password.

```
1. Admin logs in and navigates to /users
2. Searches for the user by email
3. Clicks "View" to see user detail page
4. Initiates "Reset Password" action
5. Confirms in dialog
6. System sends password reset email to the user
7. User clicks the email link and sets a new password
```

## Journey 5: Editing Community Details

**Scenario**: A community owner requests a name or image change.

```
1. Admin navigates to /community
2. Finds the community, clicks action menu → "Edit"
3. Side panel opens with pre-filled form:
   - Current name, description, visibility loaded
   - Current image shown as preview
   - Current owner selected in dropdown
4. Admin modifies the requested fields
5. If changing the image: selects a new file
6. Clicks "Update Community"
7. Changes take effect immediately
```

## Journey 6: Daily Moderation Check

**Scenario**: Admin performs a routine moderation review.

```
1. Admin logs in, views Dashboard for overview
2. Checks moderation summary for pending items
3. Navigates to /moderation
4. Reviews Overview tab for stats
5. Switches to Flagged Content tab
   - Reviews each flagged item
   - Takes action (approve, remove, escalate)
6. Switches to Review Queue tab
   - Processes pending review items
7. Returns to Dashboard to confirm counts updated
```

## Journey 7: Monitoring Platform Health

**Scenario**: Weekly platform health review.

```
1. Admin logs in to Dashboard (/)
2. Reviews stat cards:
   - Total users (growing trend?)
   - Total communities (new communities?)
   - Suspended items (any spikes?)
3. Reviews recent activity feed for anomalies
4. Checks moderation overview for any backlog
5. Navigates to /activity-logs for detailed audit trail
6. Reports findings to the team
```
