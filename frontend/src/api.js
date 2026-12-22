export async function api(path, method = 'GET', body, version) {
  const file = body instanceof File
  const res = await fetch('/api/' + path, {
    method,
    headers: {
      'X-CrafWeb': '1',
      ...(!file && body ? { 'Content-Type': 'application/json' } : {}),
      ...(version != null ? { 'If-Match': String(version) } : {}),
    },
    body: file ? body : JSON.stringify(body),
  })
  const json = await res
    .json()
    .catch(() => ({ error: 'Server unavailable. Try again.' }))
  if (!res.ok || json.error)
    throw Object.assign(Error(json.error || 'Please try again.'), {
      status: res.status,
    })
  return json
}
