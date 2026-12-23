import { useState, useRef, useEffect } from 'react'
import {
  X,
  Trash2,
  Save,
  Upload,
  Eye,
  Heading2,
  Bold,
  Italic,
  List,
  Link2,
  Quote,
  ExternalLink,
} from 'lucide-react'
import { resources } from '../../shared/resources.js'
import { api } from './api.js'
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 100)
function Markdown({ value, update }) {
  const ref = useRef(null),
    [html, preview] = useState(null)
  function format(start, end = '') {
    const el = ref.current,
      from = el.selectionStart,
      to = el.selectionEnd
    const selected = value.slice(from, to) || 'Text'
    update(value.slice(0, from) + start + selected + end + value.slice(to))
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(
        from + start.length,
        from + start.length + selected.length,
      )
    })
  }
  return (
    <div className="wide">
      <strong>Article body *</strong>
      <div className="tools">
        {[
          [Heading2, 'Heading', '\n## '],
          [Bold, 'Bold', '**', '**'],
          [Italic, 'Italic', '*', '*'],
          [List, 'List', '\n- '],
          [Link2, 'Link', '[', '](https://)'],
          [Quote, 'Quote', '\n> '],
        ].map(([Icon, label, a, b]) => (
          <button
            type="button"
            disabled={html !== null}
            title={label}
            aria-label={label}
            key={label}
            onClick={() => format(a, b)}
          >
            <Icon size={17} />
          </button>
        ))}
        <button
          type="button"
          onClick={async () => {
            if (html !== null) preview(null)
            else
              try {
                preview(
                  (await api('admin/preview', 'POST', { content: value })).html,
                )
              } catch (e) {
                alert(e.message)
              }
          }}
        >
          <Eye size={16} />
          {html !== null ? 'Edit' : 'Preview'}
        </button>
      </div>
      {html === null ? (
        <textarea
          className="editor"
          aria-label="Article body"
          ref={ref}
          rows="13"
          required
          value={value}
          onChange={(e) => update(e.target.value)}
          placeholder="Write your article here. Use the toolbar or Markdown."
        />
      ) : (
        <div
          className="prose preview"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )}
    </div>
  )
}
export function Editor({ module: k, record: r, close, done, onError }) {
  const meta = resources[k],
    fields = Object.entries(meta.fields),
    existing = !!r._id
  const [values, set] = useState(() =>
    Object.fromEntries(
      fields.map(([key, f]) => [key, r[key] ?? f.options?.[0] ?? '']),
    ),
  )
  const [error, show] = useState(''),
    [busy, wait] = useState(false),
    [confirm, ask] = useState(false)
  const dialog = useRef(null),
    dirty = useRef(false)
  useEffect(() => {
    dialog.current.showModal()
    return () => dialog.current?.close()
  }, [])
  const cancel = () => {
    if (!dirty.current || window.confirm('Discard unsaved changes?')) close()
  }
  function update(key, value) {
    dirty.current = true
    set((v) => ({
      ...v,
      [key]: value,
      ...(key === 'title' &&
      'slug' in v &&
      !existing &&
      (!v.slug || v.slug === slugify(v.title))
        ? { slug: slugify(value) }
        : {}),
    }))
  }
  async function upload(file) {
    if (!file) return
    if (file.size > 4194304) return show('Choose an image under 4 MB.')
    show('')
    wait(true)
    try {
      update('image', (await api('admin/media', 'POST', file)).url)
    } catch (e) {
      show(e.message)
    } finally {
      wait(false)
    }
  }
  async function save(remove = false) {
    show('')
    wait(true)
    try {
      const path = 'admin/' + k + (existing ? '/' + r._id : '')
      const doc = await api(
        path,
        remove ? 'DELETE' : existing ? 'PATCH' : 'POST',
        remove ? undefined : values,
        r.__v,
      )
      done(
        k,
        remove
          ? 'Deleted successfully'
          : doc.status === 'Published'
            ? 'Published successfully'
            : 'Saved successfully',
      )
    } catch (e) {
      show(e.message)
      if (e.status === 401) onError(e)
    } finally {
      wait(false)
    }
  }
  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault()
        cancel()
      }}
      className="drawer"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!confirm) save()
        }}
      >
        <div className="between drawerhead">
          <h3>
            {existing ? 'Edit ' : 'New '}
            {meta.singular}
          </h3>
          <button type="button" aria-label="Close" onClick={cancel}>
            <X />
          </button>
        </div>
        <div className="fields">
          {k === 'reviews' && (
            <p className="wide">
              Keep the original wording, author, rating and direct link. When live
              Google reviews are enabled, these entries serve as the fallback.
            </p>
          )}
          {fields.map(([key, f]) => {
            const value = values[key],
              props = {
                name: key,
                value,
                required: f.required,
                onChange: (e) =>
                  update(
                    key,
                    f.type === 'number' && e.target.value !== ''
                      ? Number(e.target.value)
                      : e.target.value,
                  ),
              }
            if (f.type === 'editor')
              return (
                <Markdown
                  key={key}
                  value={value}
                  update={(v) => update(key, v)}
                />
              )
            return (
              <div
                key={key}
                className={
                  ['textarea', 'image', 'google', 'url'].includes(f.type)
                    ? 'wide'
                    : ''
                }
              >
                <label>
                  {f.label}
                  {f.required ? ' *' : ''}
                  {f.type === 'select' ? (
                    <select {...props}>
                      {f.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : f.type === 'textarea' ? (
                    <textarea {...props} rows={key === 'syllabus' ? 7 : 3} />
                  ) : (
                    <input
                      {...props}
                      type={
                        ['number', 'email', 'tel', 'date', 'url'].includes(
                          f.type,
                        )
                          ? f.type
                          : 'text'
                      }
                      min={f.type === 'number' ? 0 : undefined}
                      max={f.max}
                      step={f.type === 'number' ? '0.01' : undefined}
                      placeholder={
                        f.type === 'slug'
                          ? 'lowercase-words'
                          : f.type === 'url'
                            ? 'https://'
                            : ''
                      }
                    />
                  )}
                </label>
                {f.type === 'image' && (
                  <div className="row">
                    <label className="file">
                      <Upload size={16} />
                      Upload image
                      <input
                        className="sr-only"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => upload(e.target.files[0])}
                      />
                    </label>
                    {value && (
                      <img width="88" src={value} alt="Cover preview" />
                    )}
                  </div>
                )}
                {['url', 'google'].includes(f.type) &&
                  value.startsWith('https://') && (
                    <a
                      className="ext"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={value}
                    >
                      Open link <ExternalLink size={14} />
                    </a>
                  )}
              </div>
            )
          })}
          {r.history?.length > 0 && (
            <details className="wide">
              <summary>Record history</summary>
              {[...r.history].reverse().map((h) => (
                <p key={h._id}>
                  {h.action}
                  <br />
                  <small>
                    {h.by} · {new Date(h.at).toLocaleString('en-IN')}
                  </small>
                </p>
              ))}
            </details>
          )}
        </div>
        <div className="drawerfoot">
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          {confirm ? (
            <div className="row">
              <strong>Delete permanently?</strong>
              <button
                type="button"
                className="danger"
                disabled={busy}
                onClick={() => save(true)}
              >
                Yes, delete
              </button>
              <button type="button" onClick={() => ask(false)}>
                Cancel
              </button>
            </div>
          ) : (
            <div className="between">
              {existing && k !== 'settings' ? (
                <button
                  type="button"
                  className="danger"
                  onClick={() => ask(true)}
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              ) : (
                <span />
              )}
              <button className="btn" disabled={busy}>
                <Save size={16} />
                {busy ? 'Working…' : 'Save changes'}
              </button>
            </div>
          )}
        </div>
      </form>
    </dialog>
  )
}
