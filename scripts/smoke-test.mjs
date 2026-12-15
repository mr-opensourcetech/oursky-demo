// Verifies the running demo end to end: seeded content, sign-in, and local chat.
// Usage: DEMO_ORIGIN=<the https origin the backend was started with> node scripts/smoke-test.mjs
const base = process.env.DEMO_URL || 'http://127.0.0.1:3000'
const origin = process.env.DEMO_ORIGIN || base
const failures = []
const check = (name, ok, detail = '') => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` (${detail})` : ''}`); if (!ok) failures.push(name) }
const call = async (path, opts = {}) => { const r = await fetch(base + path, opts); const t = await r.text(); try { return {status: r.status, body: JSON.parse(t)} } catch { return {status: r.status, body: null} } }

const status = (await call('/demo/status')).body
check('backend ready', status?.ready === true)
check('15 users, 100 posts, 42 replies', status?.users === 15 && status?.posts === 100 && status?.replies === 42, JSON.stringify(status))

const login = await call('/demo/login', {method: 'POST', headers: {origin, 'content-type': 'application/json'}, body: JSON.stringify({handle: 'alex.test'})})
check('test user signs in', login.status === 200 && !!login.body?.accessJwt)
const auth = {authorization: `Bearer ${login.body?.accessJwt}`}

const feed = await call('/xrpc/app.bsky.feed.getTimeline?limit=30', {headers: auth})
const texts = (feed.body?.feed || []).map(i => i.post.record.text)
check('home feed has posts', texts.length > 10, `${texts.length} posts`)
check('posts have no date prefix', texts.every(t => !/^\d{4} · /.test(t)))

const explore = await call('/xrpc/app.bsky.actor.searchActors?q=darwin&limit=5', {headers: auth})
check('people search finds Darwin', (explore.body?.actors || []).some(a => /darwin/i.test(a.displayName || a.handle)))

const convos = await call('/xrpc/chat.bsky.convo.listConvos', {headers: auth})
check('Alex has direct-message conversations', (convos.body?.convos || []).length >= 6, `${convos.body?.convos?.length} convos`)
const first = convos.body?.convos?.[0]
const sent = await call('/xrpc/chat.bsky.convo.sendMessage', {method: 'POST', headers: {...auth, 'content-type': 'application/json'}, body: JSON.stringify({convoId: first?.id, message: {text: 'smoke test'}})})
check('can send a direct message', sent.status === 200 && sent.body?.text === 'smoke test')
const log = await call(`/xrpc/chat.bsky.convo.getLog?cursor=${first?.rev}`, {headers: auth})
check('new message appears in chat log', (log.body?.logs || []).length >= 1)

// Oursky Light: username + password signup, login, posting, and DM
const lightUsername = `light${Date.now().toString(36).slice(-6)}`
const lightPassword = 'oursky-light-password'
const signup = await call('/oursky/signup', {
  method: 'POST',
  headers: {origin, 'content-type': 'application/json'},
  body: JSON.stringify({username: lightUsername, password: lightPassword, displayName: 'Light Tester'}),
})
check('Oursky Light user can sign up', signup.status === 201 && signup.body?.handle === `${lightUsername}.test` && !!signup.body?.accessJwt, JSON.stringify(signup.body?.error || signup.body?.handle))

const dupSignup = await call('/oursky/signup', {
  method: 'POST',
  headers: {origin, 'content-type': 'application/json'},
  body: JSON.stringify({username: lightUsername, password: lightPassword}),
})
check('duplicate username rejected', dupSignup.status === 409)

const badLogin = await call('/oursky/login', {
  method: 'POST',
  headers: {origin, 'content-type': 'application/json'},
  body: JSON.stringify({username: lightUsername, password: 'wrong-password'}),
})
check('wrong password rejected', badLogin.status === 401)

const lightLogin = await call('/oursky/login', {
  method: 'POST',
  headers: {origin, 'content-type': 'application/json'},
  body: JSON.stringify({username: lightUsername, password: lightPassword}),
})
check('Oursky Light user can sign in with username and password', lightLogin.status === 200 && !!lightLogin.body?.accessJwt)

const lightAuth = {authorization: `Bearer ${lightLogin.body?.accessJwt}`}
const lightFeed = await call('/xrpc/app.bsky.feed.getTimeline?limit=15', {headers: lightAuth})
check('new user home feed has starter posts', (lightFeed.body?.feed || []).length >= 5, `${lightFeed.body?.feed?.length} posts`)

const createdPost = await call('/xrpc/com.atproto.repo.createRecord', {
  method: 'POST',
  headers: {...lightAuth, 'content-type': 'application/json'},
  body: JSON.stringify({
    repo: lightLogin.body?.did,
    collection: 'app.bsky.feed.post',
    record: {$type: 'app.bsky.feed.post', text: 'Hello from Oursky Light!', createdAt: new Date().toISOString()},
  }),
})
check('new user can create a post', createdPost.status === 200 && !!createdPost.body?.uri)

const newConvo = await call(`/xrpc/chat.bsky.convo.getConvoForMembers?members=${encodeURIComponent(login.body?.did)}`, {headers: lightAuth})
check('new user can open a DM with seeded user', newConvo.status === 200 && !!newConvo.body?.convo?.id)

if (failures.length) { console.error(`\n${failures.length} check(s) failed`); process.exit(1) }
console.log('\nAll checks passed')
