// Generic privacy patterns shared by the hub checks. The same patterns are inlined in pattern/scripts/check-repo.mjs.
export const PRIVACY_RULES = [
  ["email address", /[A-Za-z0-9._%+-]+@(?!users\.noreply\.github\.com)[A-Za-z0-9-]+\.[A-Za-z]{2,}/],
  ["wallet address", /\b0x[a-fA-F0-9]{40}\b/],
  ["private key block", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["token-like string", /\b(gh[pousr]_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{20,}|xox[abprs]-[A-Za-z0-9-]{10,})\b/],
  ["private network address", /\b(10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/],
  ["local path", /(\/home\/[a-z0-9_-]+\/|\/Users\/[A-Za-z0-9_-]+\/|C:\\Users\\)/],
  ["internal host name", /\b[a-z0-9-]+\.(local|lan|internal|ts\.net)\b/],
];
