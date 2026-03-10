import React, { useState, useEffect, useMemo } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  ClipboardCheck, 
  ChevronRight, 
  LayoutDashboard, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  MinusCircle, 
  PlayCircle,
  Menu,
  Plus,
  Upload,
  Download,
  X,
  PlusCircle,
  ChevronLeft,
  Trash2,
  Filter,
  Search
} from 'lucide-react';

// --- Types & Constants ---
const TEST_STATUSES = {
  PASS: { label: 'PASS', color: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: CheckCircle2 },
  FAIL: { label: 'FAIL', color: 'bg-red-100 text-red-700 border-red-200', icon: XCircle },
  PARTIAL: { label: 'PARTIAL', color: 'bg-amber-100 text-amber-700 border-amber-200', icon: AlertCircle },
  SKIP: { label: 'SKIP', color: 'bg-slate-100 text-slate-700 border-slate-200', icon: MinusCircle },
  PENDING: { label: 'PENDING', color: 'bg-blue-50 text-blue-600 border-blue-100', icon: PlayCircle }
};

const INITIAL_SECTIONS = [
  {
    "id": "auth",
    "title": "Authentication & Registration",
    "features": [
      { "id": "1.1", "name": "User registration", "steps": "Register with email/password", "expected": "Account created, redirected to app" },
      { "id": "1.2", "name": "Invite code registration", "steps": "Register using invite code (ARENA2024, ESPORTS, VIP, MODERATOR, ADMIN)", "expected": "Account created with appropriate role" },
      { "id": "1.3", "name": "Email login", "steps": "Login with valid credentials", "expected": "Logged in, token stored" },
      { "id": "1.4", "name": "Invalid login", "steps": "Login with wrong password", "expected": "Error message shown" },
      { "id": "1.5", "name": "Logout", "steps": "Click logout", "expected": "Session cleared, redirected to login" },
      { "id": "1.6", "name": "Token refresh", "steps": "Stay logged in past token expiry", "expected": "Token auto-refreshes, no interruption" },
      { "id": "1.7", "name": "Protected routes", "steps": "Access authenticated page while logged out", "expected": "Redirected to login" }
    ]
  },
  {
    "id": "profiles",
    "title": "User Profiles & Settings",
    "features": [
      { "id": "2.1", "name": "View profile", "steps": "Navigate to profile page", "expected": "Profile info, stats, game profiles displayed" },
      { "id": "2.2", "name": "Edit profile info", "steps": "Update name, phone, location, socials", "expected": "Changes saved and reflected" },
      { "id": "2.3", "name": "Upload avatar", "steps": "Change profile picture", "expected": "Avatar updated across the app" },
      { "id": "2.4", "name": "Add game profile", "steps": "Link EA FC Mobile / COD Mobile / eFootball account", "expected": "Game profile saved with in-game ID" },
      { "id": "2.5", "name": "Edit game profile", "steps": "Update in-game username or ID", "expected": "Changes saved" },
      { "id": "2.6", "name": "View match history", "steps": "Check recent and upcoming matches on profile", "expected": "Matches listed correctly" }
    ]
  },
  {
    "id": "kyc",
    "title": "KYC Verification",
    "features": [
      { "id": "3.1", "name": "Identity document upload", "steps": "Upload passport/ID/license", "expected": "Document submitted for review" },
      { "id": "3.2", "name": "Selfie verification", "steps": "Upload selfie for identity match", "expected": "Selfie submitted" },
      { "id": "3.3", "name": "Telegram verification", "steps": "Link Telegram community membership", "expected": "Verified status shown" },
      { "id": "3.4", "name": "Game ID verification", "steps": "Verify in-game ID", "expected": "Game ID marked as verified" },
      { "id": "3.5", "name": "KYC status display", "steps": "Check KYC status on settings page", "expected": "Correct status shown (pending/verified/rejected)" }
    ]
  },
  {
    "id": "wallet-balances",
    "title": "Wallet - Balances & Display",
    "features": [
      { "id": "4.1.1", "name": "View wallet", "steps": "Open wallet page", "expected": "Cash, tickets, points, pending balances shown" },
      { "id": "4.1.2", "name": "Transaction history", "steps": "View past transactions", "expected": "All transactions listed with type and amount" }
    ]
  },
  {
    "id": "wallet-deposits",
    "title": "Wallet - Deposits & Purchases",
    "features": [
      { "id": "4.2.1", "name": "Deposit cash", "steps": "Add cash to wallet", "expected": "Balance updated" },
      { "id": "4.2.2", "name": "Purchase tickets", "steps": "Buy tickets ($2 each)", "expected": "Ticket balance increased, cash deducted" }
    ]
  },
  {
    "id": "wallet-withdrawals",
    "title": "Wallet - Withdrawals",
    "features": [
      { "id": "4.3.1", "name": "Request withdrawal", "steps": "Submit withdrawal with payment method", "expected": "Request created in pending state" },
      { "id": "4.3.2", "name": "Insufficient balance", "steps": "Request more than available", "expected": "Error shown, request blocked" },
      { "id": "4.3.3", "name": "Admin approve withdrawal", "steps": "Admin approves a pending withdrawal", "expected": "Status updated, balance deducted" },
      { "id": "4.3.4", "name": "Admin reject withdrawal", "steps": "Admin rejects a pending withdrawal", "expected": "Status updated, balance restored" }
    ]
  },
  {
    "id": "wallet-payment-methods",
    "title": "Wallet - Payment Methods",
    "features": [
      { "id": "4.4.1", "name": "Add bank account", "steps": "Enter bank details", "expected": "Payment method saved" },
      { "id": "4.4.2", "name": "Add crypto wallet", "steps": "Enter crypto address (BTC/ETH/USDT/etc.)", "expected": "Wallet saved" },
      { "id": "4.4.3", "name": "Set primary method", "steps": "Mark a payment method as primary", "expected": "Primary indicator shown" },
      { "id": "4.4.4", "name": "Remove payment method", "steps": "Delete a saved method", "expected": "Method removed from list" }
    ]
  },
  {
    "id": "tournament-creation",
    "title": "Tournament Creation",
    "features": [
      { "id": "5.1.1", "name": "Create solo tournament", "steps": "Fill form: game, tier, level, dates, rules", "expected": "Tournament created in draft/registration" },
      { "id": "5.1.2", "name": "Create team tournament", "steps": "Set team size (2v2, 3v3, etc.)", "expected": "Team tournament created" },
      { "id": "5.1.3", "name": "Set tier & entry fee", "steps": "Select tier 1-8 or custom", "expected": "Correct ticket cost calculated" },
      { "id": "5.1.4", "name": "Set level (participants)", "steps": "Select level 1-7 (2-128 players)", "expected": "Participant limit enforced" },
      { "id": "5.1.5", "name": "Set location restriction", "steps": "Restrict to continent/region/country", "expected": "Only eligible players can join" },
      { "id": "5.1.6", "name": "Set prize distribution", "steps": "Configure 1st/2nd/3rd prize split", "expected": "Prize pool displayed correctly" },
      { "id": "5.1.7", "name": "Set schedule mode", "steps": "Choose Both Agree / First Pick / Moderator Assign", "expected": "Mode applied to tournament" },
      { "id": "5.1.8", "name": "Add stream URL", "steps": "Set a stream link", "expected": "URL shown on tournament page" },
      { "id": "5.1.9", "name": "Assign moderator", "steps": "Assign moderator to tournament", "expected": "Moderator can manage the event" }
    ]
  },
  {
    "id": "tournament-lifecycle",
    "title": "Tournament Lifecycle",
    "features": [
      { "id": "5.2.1", "name": "Draft -> Registration", "steps": "Open registration for draft tournament", "expected": "Status changes, players can join" },
      { "id": "5.2.2", "name": "Registration -> In Progress", "steps": "Start tournament after enough participants", "expected": "Bracket generated, matches begin" },
      { "id": "5.2.3", "name": "In Progress -> Completed", "steps": "All matches finish", "expected": "Winner declared, prizes distributed" },
      { "id": "5.2.4", "name": "Cancel tournament", "steps": "Cancel an active tournament", "expected": "Refunds issued, status updated" }
    ]
  },
  {
    "id": "tournament-browsing",
    "title": "Tournament Browsing",
    "features": [
      { "id": "5.3.1", "name": "Browse tournaments", "steps": "Open events page", "expected": "Tournament list displayed" },
      { "id": "5.3.2", "name": "Filter by game", "steps": "Select a specific game", "expected": "Only matching tournaments shown" },
      { "id": "5.3.3", "name": "Filter by status", "steps": "Filter registration/in-progress/completed", "expected": "Correct tournaments shown" },
      { "id": "5.3.4", "name": "Search by name", "steps": "Type tournament name", "expected": "Matching results shown" },
      { "id": "5.3.5", "name": "Pagination", "steps": "Navigate through multiple pages", "expected": "Pages load correctly" }
    ]
  },
  {
    "id": "tournament-registration",
    "title": "Tournament Registration",
    "features": [
      { "id": "6.1", "name": "Join tournament (solo)", "steps": "Click join, pay ticket entry fee", "expected": "Registered, tickets deducted" },
      { "id": "6.2", "name": "Join tournament (team)", "steps": "Register team for team tournament", "expected": "Team registered, captain's tickets deducted" },
      { "id": "6.3", "name": "Join with insufficient tickets", "steps": "Try to join without enough tickets", "expected": "Error shown, blocked from joining" },
      { "id": "6.4", "name": "Leave tournament", "steps": "Unregister before start", "expected": "Removed from participants, tickets refunded" },
      { "id": "6.5", "name": "Registration limit", "steps": "Try to join a full tournament", "expected": "Error shown, cannot register" },
      { "id": "6.6", "name": "Location restriction", "steps": "Player outside allowed region tries to join", "expected": "Blocked with appropriate message" }
    ]
  },
  {
    "id": "bracket-system",
    "title": "Bracket System",
    "features": [
      { "id": "7.1", "name": "Bracket generation", "steps": "Moderator generates bracket from participants", "expected": "Bracket tree created with all rounds" },
      { "id": "7.2", "name": "Bracket visualization", "steps": "View bracket on tournament page", "expected": "Tree rendered with all nodes and connections" },
      { "id": "7.3", "name": "Seeding display", "steps": "Check participant seeding", "expected": "Seeds shown correctly in bracket" },
      { "id": "7.4", "name": "Round labels", "steps": "View round names", "expected": "Finals, Semi-Finals, Quarter-Finals, Round N" },
      { "id": "7.5", "name": "Node click (player)", "steps": "Click own match node", "expected": "Match result flow dialog opens" },
      { "id": "7.6", "name": "Node click (moderator)", "steps": "Click any match node as moderator", "expected": "Moderator controls shown" },
      { "id": "7.7", "name": "Winner advancement", "steps": "Winner of a match advances", "expected": "Next round node updated with winner" },
      { "id": "7.8", "name": "Bye handling", "steps": "Odd number of participants", "expected": "Bye assigned, player auto-advances" }
    ]
  },
  {
    "id": "match-upload",
    "title": "Match Result Flow - Upload Window",
    "features": [
      { "id": "8.1.1", "name": "Upload screenshot", "steps": "Select and upload result screenshot", "expected": "Image preview shown, uploaded to server" },
      { "id": "8.1.2", "name": "Submit scores", "steps": "Enter self score and opponent score", "expected": "Scores saved" },
      { "id": "8.1.3", "name": "Submit match info", "steps": "Enter room/league/group ID", "expected": "Match info saved" },
      { "id": "8.1.4", "name": "Update submission", "steps": "Change scores or screenshot before deadline", "expected": "Updated data saved" },
      { "id": "8.1.5", "name": "Upload deadline countdown", "steps": "Watch timer count down", "expected": "Timer shows remaining time accurately" },
      { "id": "8.1.6", "name": "Upload after deadline", "steps": "Try to upload past the deadline", "expected": "Upload blocked with error" }
    ]
  },
  {
    "id": "match-verification",
    "title": "Match Result Flow - Waiting & Verification",
    "features": [
      { "id": "8.2.1", "name": "Waiting for opponent", "steps": "Upload result, opponent hasn't uploaded", "expected": "Waiting state displayed" },
      { "id": "8.2.2", "name": "Both uploaded - scores match", "steps": "Both players submit matching scores", "expected": "Auto-verification, winner advanced" },
      { "id": "8.2.3", "name": "Both uploaded - scores mismatch", "steps": "Both players submit conflicting scores", "expected": "Dispute/review state triggered" },
      { "id": "8.2.4", "name": "Grace period", "steps": "Upload near deadline", "expected": "90-second grace period enforced" },
      { "id": "8.2.5", "name": "Refresh node data", "steps": "Click refresh button", "expected": "Latest data fetched and displayed" }
    ]
  },
  {
    "id": "match-review",
    "title": "Match Result Flow - Score Comparison & Review",
    "features": [
      { "id": "8.3.1", "name": "Score comparison view", "steps": "Both uploaded, view comparison", "expected": "Your claim vs opponent claim displayed" },
      { "id": "8.3.2", "name": "Screenshot comparison", "steps": "View both screenshots side by side", "expected": "Both screenshots visible" },
      { "id": "8.3.3", "name": "Verify as winner", "steps": "Click accept/verify when you won", "expected": "Match verified, advanced to next round" },
      { "id": "8.3.4", "name": "Accept loss", "steps": "Click accept when you lost", "expected": "Match verified, opponent advances" }
    ]
  },
  {
    "id": "match-verified",
    "title": "Match Result Flow - Verified State",
    "features": [
      { "id": "8.4.1", "name": "Victory display", "steps": "View completed match you won", "expected": "Victory! with green styling, correct scores" },
      { "id": "8.4.2", "name": "Defeat display", "steps": "View completed match you lost", "expected": "Defeat with gray styling, correct scores" },
      { "id": "8.4.3", "name": "Score attribution", "steps": "Check score labels", "expected": "You and opponent name correctly labeled" }
    ]
  },
  {
    "id": "disputes",
    "title": "Dispute System",
    "features": [
      { "id": "9.1", "name": "File dispute", "steps": "Submit dispute with reason (10+ chars)", "expected": "Dispute created, status changes to disputed" },
      { "id": "9.2", "name": "Upload dispute evidence", "steps": "Attach screenshot evidence to dispute", "expected": "Evidence screenshot uploaded" },
      { "id": "9.3", "name": "Dispute reason validation", "steps": "Submit with < 10 characters", "expected": "Error: minimum length required" },
      { "id": "9.4", "name": "Dispute status display", "steps": "View active dispute", "expected": "Match Disputed card shown" },
      { "id": "9.5", "name": "Moderator resolve dispute", "steps": "Moderator picks winner and provides reason", "expected": "Dispute resolved, winner advanced" },
      { "id": "9.6", "name": "Moderator dismiss dispute", "steps": "Moderator dismisses frivolous dispute", "expected": "Original result upheld" }
    ]
  },
  {
    "id": "moderator-onboarding",
    "title": "Moderator Onboarding",
    "features": [
      { "id": "10.1.1", "name": "Moderator KYC - identity", "steps": "Upload ID document", "expected": "Document submitted for verification" },
      { "id": "10.1.2", "name": "Moderator KYC - location", "steps": "Submit country, city, address", "expected": "Location verified" },
      { "id": "10.1.3", "name": "Moderator KYC - game accounts", "steps": "Link game IDs", "expected": "Game accounts verified" },
      { "id": "10.1.4", "name": "Moderator KYC - EA League", "steps": "Link EA Mobile League account", "expected": "League account verified" },
      { "id": "10.1.5", "name": "Co-moderator linking", "steps": "Assign a co-moderator", "expected": "Co-moderator linked" }
    ]
  },
  {
    "id": "moderator-dashboard",
    "title": "Moderator Dashboard",
    "features": [
      { "id": "10.2.1", "name": "View dashboard", "steps": "Open moderator dashboard", "expected": "Stats, pending matches, recent matches shown" },
      { "id": "10.2.2", "name": "Pending matches queue", "steps": "Check pending matches", "expected": "Unresolved matches listed" },
      { "id": "10.2.3", "name": "Moderator stats", "steps": "View total matches, monthly matches, earnings", "expected": "Correct stats displayed" }
    ]
  },
  {
    "id": "match-moderation",
    "title": "Match Moderation",
    "features": [
      { "id": "10.3.1", "name": "View result comparison", "steps": "Open a pending match", "expected": "Both players' submissions shown side by side" },
      { "id": "10.3.2", "name": "Set global match info", "steps": "Set room/league info for entire tournament", "expected": "Info applied to all nodes" },
      { "id": "10.3.3", "name": "Set node-specific match info", "steps": "Override match info for a single node", "expected": "Info applied to that node only" },
      { "id": "10.3.4", "name": "Manually advance winner", "steps": "Pick winner and submit", "expected": "Winner advanced to next round" },
      { "id": "10.3.5", "name": "Issue penalty", "steps": "Warn/disqualify a player", "expected": "Penalty recorded" },
      { "id": "10.3.6", "name": "Manual score override", "steps": "Override submitted scores", "expected": "New scores applied" }
    ]
  },
  {
    "id": "teams",
    "title": "Team Management",
    "features": [
      { "id": "11.1", "name": "Create team", "steps": "Enter team name and tag", "expected": "Team created, user is captain" },
      { "id": "11.2", "name": "Invite member", "steps": "Send invite to another user", "expected": "Invite sent" },
      { "id": "11.3", "name": "Accept team invite", "steps": "Invitee accepts", "expected": "Member added to team" },
      { "id": "11.4", "name": "Remove member", "steps": "Captain removes a member", "expected": "Member removed from roster" },
      { "id": "11.5", "name": "View team stats", "steps": "Check team wins/losses/win%", "expected": "Stats displayed correctly" },
      { "id": "11.6", "name": "Register team for tournament", "steps": "Captain registers team for team event", "expected": "Team entered, tickets deducted" }
    ]
  },
  {
    "id": "referrals",
    "title": "Referral System",
    "features": [
      { "id": "12.1", "name": "View referral code", "steps": "Check profile/referral section", "expected": "Unique referral code displayed" },
      { "id": "12.2", "name": "Copy referral link", "steps": "Click copy button", "expected": "Link copied to clipboard" },
      { "id": "12.3", "name": "Register via referral", "steps": "New user signs up with referral code", "expected": "Referral tracked, referrer gets 10 points" },
      { "id": "12.4", "name": "Tournament entry bonus", "steps": "Referred user joins tournament", "expected": "Referrer gets 5 points" },
      { "id": "12.5", "name": "Performance bonus", "steps": "Referred user places in tournament", "expected": "Referrer gets cash bonus" },
      { "id": "12.6", "name": "Points to cash conversion", "steps": "Convert 1000+ points to cash", "expected": "Cash balance updated (100pts = $1)" },
      { "id": "12.7", "name": "Points to tickets conversion", "steps": "Convert points to tickets", "expected": "Ticket balance updated" },
      { "id": "12.8", "name": "Referral stats display", "steps": "View total points, cash, active referrals", "expected": "All stats shown correctly" }
    ]
  },
  {
    "id": "admin",
    "title": "Admin Features",
    "features": [
      { "id": "13.1", "name": "Approve user registration", "steps": "Admin approves pending user", "expected": "User gains full access" },
      { "id": "13.2", "name": "Reject user registration", "steps": "Admin rejects pending user", "expected": "User notified of rejection" },
      { "id": "13.3", "name": "Change user role", "steps": "Assign user/moderator/admin role", "expected": "Role updated, permissions change" },
      { "id": "13.4", "name": "View pending users", "steps": "Check admin user list", "expected": "Pending registrations shown" },
      { "id": "13.5", "name": "Approve withdrawal", "steps": "Approve pending withdrawal request", "expected": "Withdrawal processed" },
      { "id": "13.6", "name": "Reject withdrawal", "steps": "Reject pending withdrawal request", "expected": "Withdrawal denied, balance restored" }
    ]
  },
  {
    "id": "public-pages",
    "title": "Public Pages & Navigation",
    "features": [
      { "id": "14.1", "name": "Home page", "steps": "Visit landing page", "expected": "Hero, games, features, how-it-works sections shown" },
      { "id": "14.2", "name": "Games page", "steps": "Browse available games", "expected": "Game cards with descriptions and stats" },
      { "id": "14.3", "name": "Rules page", "steps": "View game rules", "expected": "Game-specific rules displayed" },
      { "id": "14.4", "name": "Community page", "steps": "View leaderboard and top players", "expected": "Leaderboard with player rankings" },
      { "id": "14.5", "name": "Player search", "steps": "Search for a player by name", "expected": "Matching players shown" },
      { "id": "14.6", "name": "Tournament detail page", "steps": "Click into a tournament", "expected": "Full event info, bracket, participants, prizes" }
    ]
  },
  {
    "id": "realtime",
    "title": "Real-Time Features",
    "features": [
      { "id": "15.1", "name": "Live match updates", "steps": "Opponent uploads result during your session", "expected": "Node updates without manual refresh" },
      { "id": "15.2", "name": "Tournament status updates", "steps": "Tournament status changes", "expected": "UI reflects new status in real time" },
      { "id": "15.3", "name": "Match lobby chat", "steps": "Send message in match lobby", "expected": "Message appears for both participants" },
      { "id": "15.4", "name": "Connection recovery", "steps": "Lose and regain internet connection", "expected": "Socket reconnects, state restored" }
    ]
  },
  {
    "id": "ui-ux",
    "title": "UI/UX & Responsiveness",
    "features": [
      { "id": "16.1", "name": "Mobile layout", "steps": "Use app on mobile device", "expected": "All pages usable, no overflow/clipping" },
      { "id": "16.2", "name": "Tablet layout", "steps": "Use app on tablet", "expected": "Proper responsive layout" },
      { "id": "16.3", "name": "Desktop layout", "steps": "Use app on desktop", "expected": "Full layout with sidebars/panels" },
      { "id": "16.4", "name": "Loading states", "steps": "Trigger data fetches", "expected": "Spinners/skeletons shown during load" },
      { "id": "16.5", "name": "Error states", "steps": "Trigger an API error", "expected": "User-friendly error message shown" },
      { "id": "16.6", "name": "Empty states", "steps": "View pages with no data", "expected": "Helpful empty state messages" },
      { "id": "16.7", "name": "Toast notifications", "steps": "Trigger success/error actions", "expected": "Toast appears with correct message" }
    ]
  },
  {
    "id": "edge-cases",
    "title": "Edge Cases & Error Handling",
    "features": [
      { "id": "17.1", "name": "Double submission", "steps": "Click submit twice rapidly", "expected": "Only one submission processed" },
      { "id": "17.2", "name": "Expired token", "steps": "Let session expire, perform action", "expected": "Token refreshes or redirects to login" },
      { "id": "17.3", "name": "Concurrent match updates", "steps": "Both players submit at the same time", "expected": "Both submissions recorded correctly" },
      { "id": "17.4", "name": "Network failure mid-upload", "steps": "Lose connection during screenshot upload", "expected": "Error shown, can retry" },
      { "id": "17.5", "name": "Browser back/forward", "steps": "Navigate with browser buttons", "expected": "App state remains consistent" },
      { "id": "17.6", "name": "Reload during match flow", "steps": "Refresh page mid-match", "expected": "Correct state restored from server" }
    ]
  },
  {
    "id": "e2e-solo-tournament",
    "title": "E2E: Complete Solo Tournament Flow",
    "features": [
      { "id": "E2E-1.1", "name": "Create tournament", "steps": "Admin creates solo tournament (EA FC, Tier 2, Level 2 = 4 players)", "expected": "Tournament in registration" },
      { "id": "E2E-1.2", "name": "Player registration", "steps": "4 players register and pay ticket entry", "expected": "All registered, tickets deducted" },
      { "id": "E2E-1.3", "name": "Start tournament", "steps": "Admin starts tournament, bracket generated", "expected": "4-player single elimination bracket visible" },
      { "id": "E2E-1.4", "name": "Semi-final 1 (matching scores)", "steps": "Both players upload matching scores", "expected": "Winner auto-advanced to final" },
      { "id": "E2E-1.5", "name": "Semi-final 2 (conflicting scores)", "steps": "Both players upload conflicting scores", "expected": "Dispute triggered" },
      { "id": "E2E-1.6", "name": "Dispute resolution", "steps": "Moderator resolves dispute", "expected": "Winner advanced to final" },
      { "id": "E2E-1.7", "name": "Final match", "steps": "Both players upload, verify", "expected": "Tournament winner declared" },
      { "id": "E2E-1.8", "name": "Prize distribution", "steps": "Check winner's wallet", "expected": "Winner receives prize, balances updated" }
    ]
  },
  {
    "id": "e2e-team-tournament",
    "title": "E2E: Complete Team Tournament Flow",
    "features": [
      { "id": "E2E-2.1", "name": "Create team tournament", "steps": "Create team tournament (COD Mobile, 5v5, Level 2)", "expected": "Tournament in registration" },
      { "id": "E2E-2.2", "name": "Team registration", "steps": "Team captains register their teams", "expected": "Teams entered, tickets deducted" },
      { "id": "E2E-2.3", "name": "Bracket generation", "steps": "Generate bracket", "expected": "Team bracket visible" },
      { "id": "E2E-2.4", "name": "Match play & upload", "steps": "Teams play and upload results", "expected": "Results recorded" },
      { "id": "E2E-2.5", "name": "Match resolution", "steps": "Matches verified/resolved", "expected": "Winners advance through bracket" },
      { "id": "E2E-2.6", "name": "Tournament completion", "steps": "All matches complete", "expected": "Winning team gets prizes" }
    ]
  },
  {
    "id": "e2e-wallet",
    "title": "E2E: Wallet Full Cycle",
    "features": [
      { "id": "E2E-3.1", "name": "Deposit cash", "steps": "New user deposits cash", "expected": "Cash balance increases" },
      { "id": "E2E-3.2", "name": "Buy tickets", "steps": "User buys tickets", "expected": "Tickets increase, cash decreases" },
      { "id": "E2E-3.3", "name": "Enter tournament", "steps": "User enters tournament", "expected": "Tickets deducted" },
      { "id": "E2E-3.4", "name": "Win prize", "steps": "User wins tournament", "expected": "Prize added to balance" },
      { "id": "E2E-3.5", "name": "Request withdrawal", "steps": "User requests withdrawal", "expected": "Pending withdrawal created" },
      { "id": "E2E-3.6", "name": "Approve withdrawal", "steps": "Admin approves withdrawal", "expected": "Cash sent, balance deducted" }
    ]
  },
  {
    "id": "e2e-referral",
    "title": "E2E: Referral Full Cycle",
    "features": [
      { "id": "E2E-4.1", "name": "Get referral code", "steps": "User A copies referral code", "expected": "Code available" },
      { "id": "E2E-4.2", "name": "Referred signup", "steps": "User B registers with User A's code", "expected": "User A gets 10 points" },
      { "id": "E2E-4.3", "name": "Tournament entry bonus", "steps": "User B joins a tournament", "expected": "User A gets 5 points" },
      { "id": "E2E-4.4", "name": "Performance bonus", "steps": "User B wins tournament", "expected": "User A gets cash bonus" },
      { "id": "E2E-4.5", "name": "Convert points", "steps": "User A converts points to tickets", "expected": "Tickets added, points deducted" }
    ]
  }
];

// --- State Management ---
const useTestStore = create(
  persist(
    (set, get) => ({
      sections: INITIAL_SECTIONS,
      testData: {}, 
      
      addSection: (title) => set((state) => ({
        sections: [...state.sections, { id: crypto.randomUUID(), title, features: [] }]
      })),

      addFeature: (sectionId, feature) => set((state) => ({
        sections: state.sections.map(s => s.id === sectionId 
          ? { ...s, features: [...s.features, { ...feature, id: feature.id || `${s.features.length + 1}.${Date.now().toString().slice(-3)}` }] } 
          : s)
      })),

      updateStatus: (featureId, status) => set((state) => ({
        testData: {
          ...state.testData,
          [featureId]: { ...(state.testData[featureId] || {}), status, date: new Date().toISOString() }
        }
      })),

      updateNotes: (featureId, notes) => set((state) => ({
        testData: {
          ...state.testData,
          [featureId]: { ...(state.testData[featureId] || {}), notes, date: new Date().toISOString() }
        }
      })),

      importStructure: (newSections) => set((state) => ({
        sections: [...state.sections, ...newSections]
      })),

      resetAll: () => set({ testData: {}, sections: INITIAL_SECTIONS }),
    }),
    { name: 'arena-qa-v2' }
  )
);

// --- UI Components ---
const ProgressBar = ({ total, completed, color = "bg-blue-600" }) => {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return (
    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
      <div className={`${color} h-full transition-all duration-500 ease-out`} style={{ width: `${percentage}%` }} />
    </div>
  );
};

const FeatureCard = ({ feature }) => {
  const { testData, updateStatus, updateNotes } = useTestStore();
  const data = testData[feature.id] || { status: 'PENDING', notes: '' };
  const [showNotes, setShowNotes] = useState(false);

  const cycleStatus = () => {
    const statuses = Object.keys(TEST_STATUSES);
    const currentIndex = statuses.indexOf(data.status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    updateStatus(feature.id, nextStatus);
  };

  const config = TEST_STATUSES[data.status] || TEST_STATUSES.PENDING;
  const Icon = config.icon;

  return (
    <div className={`p-4 rounded-xl border transition-all ${data.status !== 'PENDING' ? 'bg-white shadow-sm border-slate-200' : 'bg-slate-50/50 border-slate-100'}`}>
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 shrink-0">{feature.id}</span>
            <h4 className="font-semibold text-slate-800 text-sm md:text-base">{feature.name}</h4>
          </div>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed mt-1"><span className="font-semibold text-slate-700">Steps:</span> {feature.steps}</p>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed"><span className="font-semibold text-slate-700">Expected:</span> {feature.expected}</p>
        </div>
        <div className="flex flex-row md:flex-col items-center md:items-end gap-3 shrink-0">
          <button onClick={cycleStatus} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold border transition-all hover:scale-105 active:scale-95 ${config.color}`}>
            <Icon size={14} /> {config.label}
          </button>
          <button onClick={() => setShowNotes(!showNotes)} className="text-[10px] text-blue-600 font-medium hover:underline whitespace-nowrap">
            {data.notes ? 'View Notes' : '+ Add Note'}
          </button>
        </div>
      </div>
      {showNotes && (
        <div className="mt-3 animate-in slide-in-from-top-1 duration-200">
          <textarea
            className="w-full p-2.5 text-xs border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 bg-slate-50"
            placeholder="Write test observations, screenshots links, or error logs..."
            value={data.notes}
            onChange={(e) => updateNotes(feature.id, e.target.value)}
            rows={3}
          />
        </div>
      )}
    </div>
  );
};

export default function QAT() {
  const { sections, testData, addSection, addFeature, resetAll, importStructure } = useTestStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [importModal, setImportModal] = useState(false);
  const [featureModal, setFeatureModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Local state for modals
  const [jsonInput, setJsonInput] = useState('');
  const [newSectionName, setNewSectionName] = useState('');
  const [newFeature, setNewFeature] = useState({ name: '', steps: '', expected: '' });

  // Sidebar responsiveness
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) setSidebarOpen(false);
      else setSidebarOpen(true);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const stats = useMemo(() => {
    const allFeatures = sections.flatMap(s => s.features);
    const total = allFeatures.length;
    const completed = allFeatures.filter(f => testData[f.id]?.status && testData[f.id].status !== 'PENDING').length;
    const passed = allFeatures.filter(f => testData[f.id]?.status === 'PASS').length;
    const failed = allFeatures.filter(f => testData[f.id]?.status === 'FAIL').length;
    return { total, completed, passed, failed };
  }, [sections, testData]);

  const filteredSections = useMemo(() => {
    if (!searchQuery) return sections;
    return sections.filter(s => 
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.features.some(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [sections, searchQuery]);

  // --- Export Functionality ---
  const handleExport = () => {
    try {
      // 1. Generate Filename: tstTrkYYYYMMDD.HHMM.json
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      
      const fileName = `tstTrk${year}${month}${day}.${hours}${minutes}.json`;

      // 2. Prepare Data (Current suites/sections)
      const jsonString = JSON.stringify(sections, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      // 3. Trigger Download
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      
      // 4. Cleanup
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      const toImport = Array.isArray(parsed) ? parsed : [parsed];
      importStructure(toImport);
      setJsonInput('');
      setImportModal(false);
    } catch (e) {
      alert("Invalid JSON format.");
    }
  };

  const handleAddSection = (e) => {
    if (e) e.preventDefault();
    if (!newSectionName.trim()) return;
    addSection(newSectionName.trim());
    setNewSectionName('');
  };

  const handleAddFeatureSubmit = (e) => {
    e.preventDefault();
    if (!newFeature.name.trim()) return;
    addFeature(activeTab, {
      ...newFeature,
      steps: newFeature.steps || 'N/A',
      expected: newFeature.expected || 'N/A'
    });
    setNewFeature({ name: '', steps: '', expected: '' });
    setFeatureModal(false);
  };

  const activeSection = sections.find(s => s.id === activeTab);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900 overflow-hidden relative">
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 transition-opacity lg:hidden ${sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside 
        className={`fixed lg:relative inset-y-0 left-0 z-40 bg-white border-r border-slate-200 transition-all duration-300 ease-in-out h-full overflow-hidden
          ${sidebarOpen ? 'w-72 translate-x-0' : 'w-0 -translate-x-full lg:translate-x-0'}`}
      >
        <div className="w-72 h-full flex flex-col p-4">
          <div className="flex items-center justify-between mb-6 px-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-600 rounded-lg text-white shadow-lg shadow-blue-100 flex-shrink-0"><ClipboardCheck size={20} /></div>
              <h1 className="font-bold text-lg tracking-tight text-slate-800 whitespace-nowrap">Arena QA</h1>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Sidebar Search */}
          <div className="px-2 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text" 
                placeholder="Find tests..." 
                className="w-full pl-9 pr-4 py-2 bg-slate-100 border-none rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto pr-2 custom-scrollbar">
            <button 
              onClick={() => { setActiveTab('dashboard'); if (window.innerWidth < 1024) setSidebarOpen(false); }} 
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === 'dashboard' ? 'bg-blue-50 text-blue-700 shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <LayoutDashboard size={18} /> Dashboard
            </button>
            
            <div className="pt-6 pb-2 px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">Suites</div>
            {filteredSections.map(s => (
              <button 
                key={s.id} 
                onClick={() => { setActiveTab(s.id); if (window.innerWidth < 1024) setSidebarOpen(false); }} 
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all group ${activeTab === s.id ? 'bg-blue-50 text-blue-700 shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                <span className="truncate max-w-[180px]">{s.title}</span>
                <span className="text-[10px] opacity-40 group-hover:opacity-100">{s.features.length}</span>
              </button>
            ))}

            <div className="mt-4 px-2">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="New suite..." 
                  className="w-full pl-3 pr-10 py-2 text-xs border border-slate-200 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50/50 transition-all bg-slate-50/50"
                  value={newSectionName}
                  onChange={(e) => setNewSectionName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddSection()}
                />
                <button 
                  onClick={handleAddSection}
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 text-blue-500 hover:bg-blue-50 rounded-md transition-colors"
                >
                  <PlusCircle size={18} />
                </button>
              </div>
            </div>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-20 flex-shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)} 
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors flex items-center justify-center text-slate-600 active:scale-95"
            >
              {sidebarOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
            </button>
            <div className="hidden md:flex items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 bg-blue-50 text-blue-600 rounded-full border border-blue-100 uppercase tracking-wide">Esports Arena Platform</span>
              <span className="text-xs text-slate-400 font-medium tracking-tight">Version 2.4.0-qa</span>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
             <button onClick={handleExport} className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all" title="Export Current JSON">
               <Download size={18} />
             </button>
             <button onClick={() => setImportModal(true)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Bulk Import JSON">
               <Upload size={18} />
             </button>
             <button onClick={() => { if(confirm("This will clear all progress. Continue?")) resetAll(); }} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Wipe Progress">
               <Trash2 size={18} />
             </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-10 custom-scrollbar">
          <div className="max-w-4xl mx-auto w-full">
            {activeTab === 'dashboard' ? (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="flex flex-col gap-1 mb-8">
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Main Dashboard</h2>
                  <p className="text-slate-500 font-medium">Tracking {stats.total} total tests across {sections.length} suites.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-blue-200 transition-all group">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Overall Completion</p>
                    <p className="text-3xl font-black text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">{Math.round((stats.completed / stats.total) * 100 || 0)}%</p>
                    <ProgressBar total={stats.total} completed={stats.completed} />
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm border-l-4 border-l-emerald-500">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Passed Features</p>
                    <p className="text-3xl font-black text-emerald-600">{stats.passed}</p>
                    <p className="text-xs text-slate-400 mt-2 font-medium italic">Ready for production</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm border-l-4 border-l-red-500">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Failed / Blocked</p>
                    <p className="text-3xl font-black text-red-600">{stats.failed}</p>
                    <p className="text-xs text-slate-400 mt-2 font-medium italic">Action required</p>
                  </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2"><Filter size={16} className="text-slate-400" /> Suite Progress Breakdown</h3>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">{sections.length} Active Suites</span>
                  </div>
                  <div className="p-6 space-y-5">
                     {sections.map(s => (
                       <div key={s.id} onClick={() => setActiveTab(s.id)} className="flex items-center gap-4 group cursor-pointer hover:bg-slate-50 p-2 rounded-xl transition-colors">
                          <div className="flex-1">
                             <div className="flex justify-between items-end mb-1.5">
                               <span className="text-sm font-bold text-slate-700 truncate group-hover:text-blue-600 transition-colors">{s.title}</span>
                               <span className="text-[10px] font-mono font-bold text-slate-400">
                                {s.features.filter(f => testData[f.id]?.status && testData[f.id].status !== 'PENDING').length}/{s.features.length}
                               </span>
                             </div>
                             <ProgressBar total={s.features.length} completed={s.features.filter(f => testData[f.id]?.status && testData[f.id].status !== 'PENDING').length} color={s.features.some(f => testData[f.id]?.status === 'FAIL') ? 'bg-red-500' : 'bg-blue-600'} />
                          </div>
                       </div>
                     ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="animate-in slide-in-from-bottom-4 duration-500">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-b border-slate-200 pb-8">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest">
                      <ChevronRight size={14} /> Test Suite
                    </div>
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight">{activeSection?.title || "Section"}</h2>
                    <p className="text-slate-500 font-medium">Validation of {activeSection?.features.length || 0} critical user flows</p>
                  </div>
                  <button 
                    onClick={() => setFeatureModal(true)}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-bold hover:bg-slate-800 hover:shadow-xl hover:-translate-y-0.5 transition-all shadow-lg shadow-slate-200"
                  >
                    <Plus size={16} /> New Feature Case
                  </button>
                </div>

                <div className="space-y-5 pb-20">
                  {activeSection?.features.map(f => (
                    <FeatureCard key={f.id} feature={f} />
                  ))}
                  {activeSection?.features.length === 0 && (
                    <div className="py-24 text-center border-2 border-dashed border-slate-200 rounded-3xl text-slate-400 bg-white/50">
                      <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Plus size={32} />
                      </div>
                      <p className="font-bold text-slate-600">This suite is empty</p>
                      <p className="text-sm">Click "New Feature Case" to start building your test suite.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Feature Modal */}
      {featureModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <form onSubmit={handleAddFeatureSubmit}>
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-bold text-lg text-slate-800">Add Test Feature</h3>
                <button type="button" onClick={() => setFeatureModal(false)} className="p-2 hover:bg-white hover:shadow-sm rounded-full text-slate-400 transition-all"><X size={20} /></button>
              </div>
              <div className="p-6 space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Feature Title</label>
                  <input required className="w-full p-3.5 text-sm border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all" placeholder="e.g. Email Password Login" value={newFeature.name} onChange={e => setNewFeature({...newFeature, name: e.target.value})} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Execution Steps</label>
                  <textarea className="w-full p-3.5 text-sm border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all" placeholder="Step 1: Go to... Step 2: Click..." rows={2} value={newFeature.steps} onChange={e => setNewFeature({...newFeature, steps: e.target.value})} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expected Outcome</label>
                  <textarea className="w-full p-3.5 text-sm border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all" placeholder="The system should..." rows={2} value={newFeature.expected} onChange={e => setNewFeature({...newFeature, expected: e.target.value})} />
                </div>
              </div>
              <div className="p-6 bg-slate-50 flex gap-3">
                <button type="button" onClick={() => setFeatureModal(false)} className="flex-1 py-3 text-sm font-bold text-slate-500 hover:bg-slate-200/50 rounded-2xl transition-all">Cancel</button>
                <button type="submit" className="flex-1 py-3 text-sm font-bold bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all">Save Case</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Import Modal */}
      {importModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-lg text-slate-800">Bulk Import System</h3>
              <button onClick={() => setImportModal(false)} className="p-2 hover:bg-white hover:shadow-sm rounded-full text-slate-400 transition-all"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl text-[11px] text-blue-700 leading-relaxed font-medium">
                Paste a JSON array of sections. Each section should have a <code className="bg-white px-1 rounded">title</code> and a <code className="bg-white px-1 rounded">features</code> array.
              </div>
              <textarea 
                className="w-full h-72 p-4 text-[11px] font-mono bg-slate-900 text-emerald-400 border-none rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 custom-scrollbar shadow-inner"
                placeholder='[ { "title": "New Suite", "features": [ { "name": "Verify Login", "steps": "...", "expected": "..." } ] } ]'
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
              />
              <div className="flex gap-3 pt-2">
                <button onClick={() => setImportModal(false)} className="flex-1 py-4 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-2xl transition-all border border-slate-200">Cancel</button>
                <button onClick={handleImport} className="flex-1 py-4 text-sm font-bold bg-blue-600 text-white rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all">Import Database</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </div>
  );
}