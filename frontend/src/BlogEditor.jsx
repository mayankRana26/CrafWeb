import { isArticleImage } from '../../shared/article-image.js'
import { useEffect, useRef, useState } from 'react'
import { Editor } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Highlight from '@tiptap/extension-highlight'
import TextAlign from '@tiptap/extension-text-align'
import { TableKit } from '@tiptap/extension-table'
import {
  ArrowLeft,
  Eye,
  PanelRight,
  Ellipsis,
  X,
  Undo2,
  Redo2,
  Bold,
  Italic,
  Link2,
  Highlighter,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Plus,
  ChevronDown,
  List,
  ListOrdered,
  Quote,
  ImagePlus,
  Minus,
  Maximize2,
  Minimize2,
  Underline,
  Search,
  Table2,
  Trash2,
  Check,
  Upload,
  Pencil,
  Moon,
  Sun,
  ExternalLink,
  Heading2,
  Code2,
} from 'lucide-react'
import { api } from './api.js'

const fields = [
  'title',
  'slug',
  'summary',
  'image',
  'imageAlt',
  'category',
  'author',
  'tags',
  'metaTitle',
  'description',
  'answer',
]
const urlPrefix = 'https://crafweb.com/blog/'
const slugify = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 100)
    .replace(/^-|-$/g, '')
const renderBody = async (content, format) =>
  (await api('admin/preview', 'POST', { content, format })).html
function IconButton({ label, icon: Icon, active, click, disabled }) {
  return (
    <button
      type="button"
      className="be-icon"
      aria-label={label}
      title={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={click}
    >
      <Icon size={17} />
    </button>
  )
}

function Toolbar({
  editor: e,
  menu,
  popup,
  choose,
  full,
  expand,
  find,
  refresh,
}) {
  const chain = () => e.chain().focus()
  const act = (fn) => {
    popup('')
    fn()
    refresh()
  }
  const addBlock = (fn) =>
    act(() => {
      if (e.state.selection.$from.nodeBefore?.text?.endsWith('/')) {
        const pos = e.state.selection.from
        e.commands.deleteRange({ from: pos - 1, to: pos })
      }
      fn()
    })
  const insert = [
    [ImagePlus, 'Image', () => choose()],
    [Heading2, 'Heading', () => chain().setHeading({ level: 2 }).run()],
    [List, 'Bullet list', () => chain().toggleBulletList().run()],
    [ListOrdered, 'Numbered list', () => chain().toggleOrderedList().run()],
    [Quote, 'Quote', () => chain().toggleBlockquote().run()],
    [
      Table2,
      'Table',
      () =>
        chain().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(),
    ],
    [Minus, 'Divider', () => chain().setHorizontalRule().run()],
    [Code2, 'Code block', () => chain().toggleCodeBlock().run()],
    ...(e.isActive('table')
      ? [
          [Plus, 'Add row', () => chain().addRowAfter().run()],
          [Plus, 'Add column', () => chain().addColumnAfter().run()],
          [Trash2, 'Delete table', () => chain().deleteTable().run()],
        ]
      : []),
  ]
  function link() {
    const raw = window.prompt(
      'Link address (leave blank to remove)',
      e.getAttributes('link').href || 'https://',
    )
    if (raw === null) return
    const href = raw.trim()
    const action = chain().extendMarkRange('link')
    if (!href) return action.unsetLink().run()
    if (!/^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(href))
      return window.alert('Use an HTTPS URL, email link or website path.')
    if (e.state.selection.empty && !e.isActive('link'))
      return action
        .insertContent({
          type: 'text',
          text: href,
          marks: [{ type: 'link', attrs: { href } }],
        })
        .run()
    action.setLink({ href }).run()
  }
  const heading = e.getAttributes('heading').level || 0
  return (
    <div className="be-tools" role="toolbar" aria-label="Article formatting">
      <IconButton
        icon={Undo2}
        label="Undo"
        disabled={!e.can().undo()}
        click={() => chain().undo().run()}
      />
      <IconButton
        icon={Redo2}
        label="Redo"
        disabled={!e.can().redo()}
        click={() => chain().redo().run()}
      />
      <i />
      <select
        aria-label="Text style"
        value={heading}
        onChange={(ev) => {
          const level = +ev.target.value
          level
            ? chain().setHeading({ level }).run()
            : chain().setParagraph().run()
        }}
      >
        <option value="0">Text</option>
        {[2, 3, 4].map((i) => (
          <option value={i} key={i}>
            Heading {i}
          </option>
        ))}
      </select>
      <i />
      {[
        [Bold, 'Bold', 'bold', 'toggleBold'],
        [Italic, 'Italic', 'italic', 'toggleItalic'],
        [Underline, 'Underline', 'underline', 'toggleUnderline'],
        [Link2, 'Link', 'link'],
        [Highlighter, 'Highlight', 'highlight', 'toggleHighlight'],
      ].map(([icon, label, mark, method]) => (
        <IconButton
          key={mark}
          label={label}
          icon={icon}
          active={e.isActive(mark)}
          click={() => act(method ? () => chain()[method]().run() : link)}
        />
      ))}
      <div className="be-anchor">
        <IconButton
          label="Alignment"
          icon={
            e.isActive({ textAlign: 'center' })
              ? AlignCenter
              : e.isActive({ textAlign: 'right' })
                ? AlignRight
                : AlignLeft
          }
          click={() => popup(menu === 'align' ? '' : 'align')}
        />
        {menu === 'align' && (
          <div className="be-menu">
            {[
              [AlignLeft, 'left'],
              [AlignCenter, 'center'],
              [AlignRight, 'right'],
            ].map(([Icon, v]) => (
              <button
                key={v}
                onClick={() => act(() => chain().setTextAlign(v).run())}
              >
                <Icon size={16} />
                Align {v}
              </button>
            ))}
          </div>
        )}
      </div>
      <i />
      <div className="be-anchor">
        <button
          className="be-insert"
          aria-expanded={menu === 'insert'}
          onMouseDown={(ev) => ev.preventDefault()}
          onClick={() => popup(menu === 'insert' ? '' : 'insert')}
        >
          <Plus size={16} />
          Insert <ChevronDown size={14} />
        </button>
        {menu === 'insert' && (
          <div className="be-menu">
            {insert.map(([I, label, fn]) => (
              <button key={label} onClick={() => addBlock(fn)}>
                <I size={16} />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
      <IconButton
        icon={ImagePlus}
        label="Insert image"
        click={() => choose()}
      />
      <span className="be-space" />
      <IconButton icon={Search} label="Find in post" click={find} />
      <IconButton
        icon={full ? Minimize2 : Maximize2}
        label={full ? 'Exit focus mode' : 'Focus mode'}
        click={expand}
      />
    </div>
  )
}

function Settings({
  tab,
  changeTab,
  v,
  put,
  pick,
  busy,
  checks,
  live,
  hide,
  suggestions,
}) {
  const field = (key, label, placeholder, lines = 0, max = 250) => {
    const Input = lines ? 'textarea' : 'input'
    return (
      <label>
        {label}
        <Input
          value={v[key]}
          rows={lines || undefined}
          placeholder={placeholder}
          maxLength={max}
          onChange={(e) => put(key, e.target.value)}
        />
      </label>
    )
  }
  const changeFaq = (i, k, val) =>
    put(
      'faqs',
      v.faqs.map((f, n) => (n === i ? { ...f, [k]: val } : f)),
    )
  const missing = checks.filter(([ok]) => !ok)
  return (
    <div className="be-settings">
      <div className="be-tabs">
        {['Post', 'SEO', 'AI & answers'].map((name) => (
          <button
            key={name}
            aria-pressed={tab === name}
            onClick={() => changeTab(name)}
          >
            {name}
            {name === 'SEO' && (
              <span className={missing.length ? '' : 'good'}>
                {missing.length || <Check size={12} />}
              </span>
            )}
          </button>
        ))}
        <IconButton icon={X} label="Close settings" click={hide} />
      </div>
      <div className="be-options">
        {tab === 'Post' ? (
          <>
            <h3>Publishing</h3>
            <p>
              {live
                ? 'Published. Your saved post is live.'
                : 'Draft. Not visible on the site yet.'}
            </p>
            {Object.entries({
              featured: 'Feature on the blog home',
              trending: 'Show in trending',
              pinned: 'Pin to the top of lists',
            }).map(([k, label]) => (
              <label key={k} className="be-check">
                <input
                  type="checkbox"
                  checked={v[k]}
                  onChange={(e) => put(k, e.target.checked)}
                />
                {label}
              </label>
            ))}
            <h3>Organise</h3>
            <label>
              Author
              <input
                list="author-names"
                placeholder="CrafWeb Team"
                value={v.author}
                maxLength={100}
                onChange={(e) => put('author', e.target.value)}
              />
            </label>
            <datalist id="author-names">
              {suggestions.authors.map((a) => (
                <option value={a} key={a} />
              ))}
            </datalist>
            <label>
              Category
              <input
                value={v.category}
                maxLength={100}
                placeholder="Search or create category…"
                list="post-categories"
                onChange={(e) => put('category', e.target.value)}
              />
            </label>
            <datalist id="post-categories">
              {suggestions.categories.map((a) => (
                <option value={a} key={a} />
              ))}
            </datalist>
            {field('tags', 'Tags', 'Separate tags with commas')}
            <h3>Images</h3>
            <label>Featured image</label>
            {v.image ? (
              <div className="be-cover">
                <img alt={v.imageAlt} src={v.image} />
                <div>
                  <button disabled={busy} onClick={pick}>
                    <Upload size={15} />
                    Replace
                  </button>
                  <button
                    onClick={() => {
                      put('image', '')
                      put('imageAlt', '')
                    }}
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <button className="be-zone" disabled={busy} onClick={pick}>
                <ImagePlus size={24} /> Upload featured image{' '}
                <small>JPG, PNG or WebP · Up to 4 MB</small>
              </button>
            )}
            {field('imageAlt', 'Alt text', 'Describe the featured image')}
            {field('image', 'Image URL', 'https://…', 0, 2048)}
          </>
        ) : tab === 'SEO' ? (
          <>
            <h3>Search preview</h3>
            <div className="be-snippet">
              <small>
                {urlPrefix}
                {v.slug || 'post-url'}
              </small>
              <strong>
                {v.metaTitle || v.title || 'Post title'}
                {!v.metaTitle && ' | CrafWeb'}
              </strong>
              <p>
                {v.description ||
                  v.summary ||
                  'Add a short description to preview your search result.'}
              </p>
            </div>
            {field('metaTitle', 'SEO title', 'Defaults to post title')}
            <small>{(v.metaTitle || v.title).length} characters</small>
            {field(
              'description',
              'Meta description',
              'Defaults to short description',
              4,
            )}
            <small>{(v.description || v.summary).length} characters</small>
            <h3>Post checklist</h3>
            {checks.map(([ok, label]) => (
              <div className="be-audit" key={label}>
                <span className={ok ? 'good' : ''}>
                  {ok ? <Check size={13} /> : <Minus size={13} />}
                </span>
                {label}
              </div>
            ))}
          </>
        ) : (
          <>
            <h3>AI & answers</h3>
            <p>
              Write a concise answer for readers and search engines. It appears
              above the article.
            </p>
            {field(
              'answer',
              'Quick answer',
              'What should a reader know first?',
              4,
              1500,
            )}
            <h3>Frequently asked questions</h3>
            {v.faqs.map((f, i) => (
              <div className="be-faq" key={i}>
                <label>
                  Question {i + 1}
                  <input
                    maxLength={250}
                    value={f.question}
                    onChange={(e) => changeFaq(i, 'question', e.target.value)}
                  />
                </label>
                <label>
                  Answer
                  <textarea
                    rows="3"
                    maxLength={1500}
                    value={f.answer}
                    onChange={(e) => changeFaq(i, 'answer', e.target.value)}
                  />
                </label>
                <button
                  onClick={() =>
                    put(
                      'faqs',
                      v.faqs.filter((_, n) => n !== i),
                    )
                  }
                >
                  <Trash2 size={14} />
                  Remove question
                </button>
              </div>
            ))}
            {v.faqs.length < 12 && (
              <button
                className="be-pill"
                onClick={() =>
                  put('faqs', [...v.faqs, { question: '', answer: '' }])
                }
              >
                <Plus size={16} />
                Add question
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default function BlogEditor({ record: r, close, done, onError }) {
  const [v, set] = useState(() => ({
    ...Object.fromEntries(fields.map((k) => [k, r[k] || ''])),
    author: r.author || 'CrafWeb Team',
    faqs: r.faqs || [],
    pinned: !!r.pinned,
    featured: !!r.featured,
    trending: !!r.trending,
  }))
  const [editor, ready] = useState(null),
    [menu, popup] = useState(''),
    [notice, note] = useState(''),
    [error, show] = useState(''),
    [busy, wait] = useState(false)
  const [tab, changeTab] = useState('Post'),
    [sidebar, toggle] = useState(() => window.innerWidth > 900),
    [full, focus] = useState(false),
    [dark, theme] = useState(false)
  const [preview, view] = useState(null),
    [ask, confirm] = useState(''),
    [query, search] = useState(''),
    [, redraw] = useState(0)
  const [suggestions, suggest] = useState({
    authors: ['CrafWeb Team'],
    categories: ['Studio', 'Web design', 'Coding academy', 'Course guide'],
  })
  const dialog = useRef(null),
    mount = useRef(null),
    picker = useRef(null),
    dirty = useRef(false),
    manual = useRef(!!r._id),
    changedBody = useRef(false),
    onUpload = useRef(null),
    target = useRef(null)
  const live = r.status === 'Published'
  const update = () => redraw((n) => n + 1)
  const touch = () => {
    dirty.current = true
    note('Unsaved changes')
  }
  const put = (k, value) => {
    touch()
    if (k === 'slug') manual.current = !!value
    set((p) => ({
      ...p,
      [k]: value,
      ...(k === 'title' && !manual.current ? { slug: slugify(value) } : {}),
    }))
  }
  const exit = () => {
    if (!busy && (!dirty.current || window.confirm('Discard unsaved changes?')))
      close()
  }
  function failure(e) {
    show(e.message)
    if (e.status === 401) onError(e)
  }
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    const before = (e) => {
      if (dirty.current) {
        e.preventDefault()
        e.returnValue = ''
      }
    }
    window.addEventListener('beforeunload', before)
    let cancelled = false,
      instance
    api('admin/blog-options')
      .then((d) => {
        if (!cancelled) suggest(d)
      })
      .catch(() => {})
    async function start() {
      const html = r.content ? await renderBody(r.content, r.format) : ''
      if (cancelled) return
      instance = new Editor({
        element: mount.current,
        content: html,
        injectCSS: false,
        extensions: [
          StarterKit.configure({
            heading: { levels: [2, 3, 4] },
            link: { openOnClick: false },
          }),
          Highlight,
          Image,
          TextAlign.configure({ types: ['heading', 'paragraph'] }),
          TableKit,
        ],
        editorProps: {
          attributes: {
            'aria-label': 'Article body',
            role: 'textbox',
            'aria-multiline': 'true',
            spellcheck: 'true',
          },
          transformPastedHTML: (html) => {
            const fragment = document.createElement('template')
            fragment.innerHTML = html
            let removed = false
            for (const image of fragment.content.querySelectorAll('img')) {
              if (!isArticleImage(image.getAttribute('src'))) {
                image.remove()
                removed = true
              }
            }
            if (removed)
              show(
                'External images were skipped. Upload them using Insert image.',
              )
            return fragment.innerHTML
          },
          handlePaste: (_, ev) => {
            const files = Array.from(ev.clipboardData?.files || [])
            if (!files.length) return false
            onUpload.current(files, false)
            return true
          },
          handleDrop: (view, ev, _slice, moved) => {
            if (moved || !ev.dataTransfer.files.length) return false
            const at = view.posAtCoords({ left: ev.clientX, top: ev.clientY })
            if (at) instance.commands.setTextSelection(at.pos)
            onUpload.current(Array.from(ev.dataTransfer.files), false)
            return true
          },
          handleKeyDown: (_, e) => {
            if (
              e.key === '/' &&
              !e.ctrlKey &&
              !e.metaKey &&
              instance.state.selection.$from.parentOffset === 0
            )
              popup('insert')
            else popup('')
            return false
          },
        },
        onUpdate: () => {
          changedBody.current = true
          touch()
          update()
        },
        onSelectionUpdate: update,
      })
      ready(instance)
    }
    start().catch(failure)
    return () => {
      cancelled = true
      instance?.destroy()
      el.close()
      window.removeEventListener('beforeunload', before)
    }
  }, [])
  const pick = (cover) => {
    if (!editor || busy) return
    target.current = { cover, pos: editor.state.selection.from }
    picker.current.multiple = !cover
    picker.current.click()
  }
  async function upload(files, cover, pos) {
    if (!editor || busy || !files.length) return
    wait(true)
    show('')
    try {
      let at = pos ?? editor.state.selection.from
      for (const file of files) {
        if (
          !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
          file.size > 4194304
        )
          throw Error('Use a JPG, PNG or WebP file up to 4 MB.')
        note('Uploading image…')
        const { url } = await api('admin/media', 'POST', file)
        if (cover) put('image', url)
        else {
          editor
            .chain()
            .focus()
            .insertContentAt(at, [
              { type: 'image', attrs: { src: url, alt: '' } },
              { type: 'paragraph' },
            ])
            .run()
          at = editor.state.selection.from
        }
      }
    } catch (e) {
      failure(e)
    } finally {
      wait(false)
      note(dirty.current ? 'Unsaved changes' : '')
    }
  }
  onUpload.current = upload
  function body() {
    return !changedBody.current && r.content
      ? { content: r.content, format: r.format || 'markdown' }
      : { content: editor.getHTML(), format: 'rich' }
  }
  async function previewPost() {
    if (preview !== null) {
      view(null)
      return
    }
    wait(true)
    show('')
    try {
      const { content, format } = body()
      view(await renderBody(content, format))
    } catch (e) {
      failure(e)
    } finally {
      wait(false)
    }
  }
  const text = editor?.getText() || ''
  const checks = [
    [v.title.trim(), 'Post title'],
    [/^[a-z0-9]+(-[a-z0-9]+)*$/.test(v.slug), 'Readable URL'],
    [v.summary.trim(), 'Short description'],
    [
      (v.metaTitle || v.title).length > 0 &&
        (v.metaTitle || v.title).length <= 60,
      'SEO title within 60 characters',
    ],
    [
      (v.description || v.summary).length > 0 &&
        (v.description || v.summary).length <= 160,
      'Description within 160 characters',
    ],
    [v.image, 'Featured image'],
    [v.imageAlt.trim(), 'Image alt text'],
    [text.trim(), 'Article text'],
    [v.category.trim(), 'Category'],
  ]
  async function save(action) {
    confirm('')
    show('')
    popup('')
    const deleting = action === 'delete',
      publish = action === 'Published'
    if (!deleting) {
      if (!v.title.trim()) return show('Add a post title first.')
      if (v.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(v.slug))
        return show(
          'Use lowercase English letters, numbers and single hyphens in the URL.',
        )
      if (publish && !v.slug)
        return show('Add a short English URL below the title.')
      if (publish && editor.isEmpty)
        return show('Write your article before publishing.')
      if (v.faqs.some((f) => !f.question.trim() || !f.answer.trim())) {
        toggle(true)
        changeTab('AI & answers')
        return show('Complete or remove the empty questions.')
      }
    }
    wait(true)
    try {
      const payload = {
        ...v,
        ...body(),
        status: action,
        slug: v.slug || 'post-' + Date.now(),
        summary: v.summary.trim() || text.trim().slice(0, 155) || v.title,
        author: v.author.trim() || 'CrafWeb Team',
        category: v.category.trim() || 'Studio',
      }
      await api(
        'admin/blogs' + (r._id ? '/' + r._id : ''),
        deleting ? 'DELETE' : r._id ? 'PATCH' : 'POST',
        deleting ? undefined : payload,
        r.__v,
      )
      dirty.current = false
      done(
        'blogs',
        deleting ? 'Post deleted' : publish ? 'Post published' : 'Draft saved',
      )
    } catch (e) {
      failure(e)
    } finally {
      wait(false)
    }
  }
  function findNext() {
    if (!query) return
    const hits = []
    editor.state.doc.descendants((node, pos) => {
      if (node.isText) {
        let start = 0,
          i
        while (
          (i = node.text.toLowerCase().indexOf(query.toLowerCase(), start)) >= 0
        ) {
          hits.push(pos + i)
          start = i + query.length
        }
      }
    })
    if (!hits.length) return show('No matches in this article.')
    show('')
    const from = hits.find((i) => i >= editor.state.selection.to) ?? hits[0]
    editor
      .chain()
      .focus()
      .setTextSelection({ from, to: from + query.length })
      .scrollIntoView()
      .run()
  }
  const blocked = !editor || busy
  return (
    <dialog
      className={
        'blog-editor' + (dark ? ' be-dark' : '') + (full ? ' be-full' : '')
      }
      aria-label={r._id ? 'Edit post' : 'New post'}
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault()
        if (ask) confirm('')
        else if (menu) popup('')
        else if (preview !== null) view(null)
        else exit()
      }}
      onMouseDown={(e) => {
        if (!e.target.closest('.be-anchor,.be-find')) popup('')
      }}
    >
      <input
        hidden
        type="file"
        accept="image/jpeg,image/png,image/webp"
        aria-label="Choose image"
        ref={picker}
        onChange={(e) => {
          const files = Array.from(e.target.files)
          e.target.value = ''
          upload(files, target.current.cover, target.current.pos)
        }}
      />
      <div className="be-top">
        <IconButton
          icon={ArrowLeft}
          label="Back to posts"
          click={exit}
          disabled={busy}
        />
        <div className="be-caption">
          <strong>{r._id ? 'Edit post' : 'New post'}</strong>
          <span>{live ? 'Published' : 'Draft'}</span>
          <small>
            {notice ||
              (live
                ? 'Your saved post is live.'
                : 'Saved as a draft when you click Save.')}
          </small>
        </div>
        <div className="be-space" />
        <IconButton
          icon={dark ? Sun : Moon}
          label="Toggle theme"
          click={() => theme(!dark)}
        />
        <IconButton
          icon={preview !== null ? Pencil : Eye}
          label={preview !== null ? 'Edit article' : 'Preview post'}
          active={preview !== null}
          disabled={blocked}
          click={previewPost}
        />
        <IconButton
          icon={PanelRight}
          label="Post settings"
          active={sidebar && !full}
          click={() => {
            focus(false)
            toggle(!sidebar || full)
          }}
        />
        <div className="be-anchor">
          <IconButton
            icon={Ellipsis}
            label="More options"
            click={() => popup(menu === 'more' ? '' : 'more')}
          />
          {menu === 'more' && (
            <div className="be-menu">
              <button
                onClick={() => {
                  popup('')
                  theme(!dark)
                }}
              >
                {dark ? 'Light' : 'Dark'} theme
              </button>
              {live && (
                <a target="_blank" rel="noreferrer" href={'/blog/' + r.slug}>
                  View live post <ExternalLink size={14} />
                </a>
              )}
              {live && (
                <button
                  onClick={() => {
                    popup('')
                    confirm('Draft')
                  }}
                >
                  Move to draft
                </button>
              )}
              {r._id && (
                <button
                  onClick={() => {
                    popup('')
                    confirm('delete')
                  }}
                >
                  <Trash2 size={15} />
                  Delete post
                </button>
              )}
              <span>
                {text.trim().split(/\s+/).filter(Boolean).length} words
              </span>
            </div>
          )}
        </div>
        {!live && (
          <button
            className="be-pill"
            disabled={blocked}
            onClick={() => save('Draft')}
          >
            Save draft
          </button>
        )}
        <button
          className="be-pill primary"
          disabled={blocked}
          onClick={() => confirm('Published')}
        >
          {live ? 'Update' : 'Publish…'}
        </button>
      </div>
      {error && (
        <div role="alert" className="be-error">
          {error}
          <button onClick={() => show('')} aria-label="Dismiss">
            <X size={16} />
          </button>
        </div>
      )}
      <div className="be-work">
        <div className="be-canvas" hidden={preview !== null}>
          <div className="be-page">
            <textarea
              rows={1}
              className="be-title"
              aria-label="Post title"
              placeholder="Post title"
              value={v.title}
              maxLength={250}
              onChange={(e) => put('title', e.target.value)}
            />
            <div className="be-url">
              {urlPrefix}
              <input
                aria-label="Post URL"
                placeholder="post-url"
                maxLength={110}
                value={v.slug}
                onChange={(e) =>
                  put('slug', e.target.value.toLowerCase().replace(/\s+/g, '-'))
                }
              />
            </div>
            <textarea
              className="be-lead"
              placeholder="Add a short description. It appears on post cards and in Google when no meta description is set."
              aria-label="Short description"
              rows={2}
              maxLength={6000}
              value={v.summary}
              onChange={(e) => put('summary', e.target.value)}
            />
          </div>
          {editor && (
            <Toolbar
              editor={editor}
              menu={menu}
              popup={popup}
              full={full}
              expand={() => {
                focus(!full)
                popup('')
              }}
              choose={() => pick(false)}
              refresh={update}
              find={() => popup(menu === 'find' ? '' : 'find')}
            />
          )}
          {menu === 'find' && (
            <div className="be-find">
              <input
                autoFocus
                aria-label="Find text"
                value={query}
                placeholder="Find in article"
                onChange={(e) => search(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') findNext()
                }}
              />
              <button onClick={findNext}>Find next</button>
            </div>
          )}
          {editor?.isActive('image') && (
            <div className="be-find">
              <input
                aria-label="Inline image alt text"
                placeholder="Describe this image"
                value={editor.getAttributes('image').alt || ''}
                onChange={(e) =>
                  editor.commands.updateAttributes('image', {
                    alt: e.target.value,
                  })
                }
              />
              <button
                onClick={() => editor.chain().focus().deleteSelection().run()}
              >
                Remove image
              </button>
            </div>
          )}
          <div className="be-page be-body prose" ref={mount} />
        </div>
        {preview !== null && (
          <div className="be-preview">
            <div className="be-page prose">
              <div className="be-byline">
                Preview · {v.category || 'Studio'} ·{' '}
                {v.author || 'CrafWeb Team'}
              </div>
              <h1>{v.title || 'Post title'}</h1>
              <p>{v.summary || text.slice(0, 155)}</p>
              {v.image && <img src={v.image} alt={v.imageAlt} />}
              {v.answer && (
                <div className="post-answer">
                  <strong>Quick answer</strong>
                  <p>{v.answer}</p>
                </div>
              )}
              <div dangerouslySetInnerHTML={{ __html: preview }} />
              {v.faqs.map((f, i) => (
                <details key={i}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        )}
        {sidebar && !full && (
          <Settings
            {...{ v, put, tab, changeTab, checks, busy, live, suggestions }}
            pick={() => pick(true)}
            hide={() => toggle(false)}
          />
        )}
      </div>
      {ask && (
        <div className="be-overlay">
          <div role="alertdialog" aria-label="Confirm post action">
            <h2>
              {ask === 'delete'
                ? 'Delete permanently?'
                : ask === 'Draft'
                  ? 'Move to draft?'
                  : live
                    ? 'Publish changes?'
                    : 'Publish this post?'}
            </h2>
            <p>
              {ask === 'delete'
                ? 'This action cannot be undone.'
                : ask === 'Draft'
                  ? 'This post will be removed from your public blog.'
                  : urlPrefix + (v.slug || 'post-url')}
            </p>
            <div>
              <button className="be-pill" onClick={() => confirm('')}>
                Cancel
              </button>
              <button
                className="be-pill primary"
                disabled={blocked}
                onClick={() => save(ask)}
              >
                {ask === 'delete'
                  ? 'Delete'
                  : ask === 'Draft'
                    ? 'Move to draft'
                    : live
                      ? 'Update now'
                      : 'Publish now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
