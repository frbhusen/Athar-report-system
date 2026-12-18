/*
 * أثر Report Hub - accounts.
 * One account per section. Passwords are stored as SHA-256 hashes (hex), never plain text.
 * To change a password: open tools/hash.html in a browser, type the new password,
 * and paste the resulting hash into the "hash" field below.
 *
 * NOTE: front-end-only login is NOT real security. Anyone can read this file.
 * It only keeps the sections separate for convenience.
 */
window.ATHAR_CONFIG = {
  appName: 'أثر Report Hub',
  accounts: [
    { section: 'media', email: 'media@athar.local', hash: 'd5ba81699c977f055e765121459878da09dc55b963a0097687f24a564dcb4e9d' },
    { section: 'logistics', email: 'logistics@athar.local', hash: '9c8f51920a8c2e04b1a50a27fd598454dfdee17973d152697067e88c0e3c6bc5' },
    { section: 'executive', email: 'executive@athar.local', hash: '9e560c94baad700839899508d5007d49444d3bdddcd8b7b7eae771db8ee10c4a' },
    { section: 'finance', email: 'finance@athar.local', hash: 'e5e5dff7f14a6ec6890741efc3faa3abcce84fdd604e410f9a15913715eb98f0' },
    { section: 'tech', email: 'tech@athar.local', hash: 'e3c4288694bce8c7969a028518c9a2d5bf8c05bf7fb4053dc519d8d410c7f784' },
    { section: 'hr', email: 'hr@athar.local', hash: '2b2f330bd0602db2631c96c74b6cfade00896682b437169fbacd6f8f22b5013e' },
    { section: 'coordinator', email: 'coordinator@athar.local', hash: 'e26053b3ba3ea5e15bc0563dbbebacbf36fc568066a418dee9ce15942737f185' },
  ],
};
