import { useEffect, useState } from 'react'
import { defaultContent, mergeContent } from '../data/portfolioContent.js'
import {
  isSupabaseConfigured,
  removePortfolioImage,
  supabase,
  uploadPortfolioImage,
} from '../lib/supabase.js'

const sections = ['Overview', 'Site content', 'Projects', 'Blog', 'Skills']

function isAdmin(user) {
  return user?.app_metadata?.role === 'admin'
}

function AdminSignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setBusy(true)

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password })

    setBusy(false)
    if (signInError) {
      setError(signInError.message)
    }
  }

  return (
    <main className="admin-login">
      <a className="admin-back-link" href="/">← Back to portfolio</a>
      <div className="admin-login-card">
        <span className="admin-eyebrow">CODEWITHGHOST / ADMIN</span>
        <h1>Welcome back.</h1>
        <p>Sign in with the administrator account for your Supabase project.</p>
        {error && <p className="admin-message is-error" role="alert">{error}</p>}
        <form onSubmit={handleSubmit}>
          <label htmlFor="admin-email">Email address</label>
          <input id="admin-email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
          <button className="admin-primary-button" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        </form>
      </div>
    </main>
  )
}

function SetupRequired() {
  return (
    <main className="admin-login">
      <a className="admin-back-link" href="/">← Back to portfolio</a>
      <div className="admin-login-card">
        <span className="admin-eyebrow">ONE-TIME SETUP</span>
        <h1>Connect Supabase.</h1>
        <p>This deployment does not have the Supabase environment variables. Local <code>.env.local</code> values are not included when you deploy.</p>
        <ol className="admin-setup-list">
          <li>Create a Supabase project and run <code>supabase/schema.sql</code> in its SQL Editor to set up content and image storage.</li>
          <li>In Vercel, open <strong>Project Settings → Environment Variables</strong>. Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> using your Supabase project values. Enable them for Preview and Production. For local development, put these values in <code>.env.local</code>.</li>
          <li>Create your admin user and set its trusted <code>app_metadata.role</code> to <code>admin</code>.</li>
          <li>Redeploy the Vercel project so the variables are included in the build, then open <code>/admin</code> again.</li>
        </ol>
      </div>
    </main>
  )
}

function ImageUploadField({ imageUrl, onUpload, disabled, label = 'Project image' }) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  async function handleChange(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setError('')
    setUploading(true)
    try {
      await onUpload(file)
    } catch (uploadError) {
      setError(uploadError.message || 'Image upload failed.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="admin-image-field">
      {imageUrl && <img className="admin-image-preview" src={imageUrl} alt="" />}
      <label className="admin-image-picker">
        <span>{uploading ? 'Uploading image…' : imageUrl ? 'Replace image' : label}</span>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
          onChange={handleChange}
          disabled={disabled || uploading}
        />
      </label>
      <small>JPG, PNG, WebP, GIF, or AVIF · max 5 MB</small>
      {error && <p className="admin-message is-error" role="alert">{error}</p>}
    </div>
  )
}

function ProjectForm({ onAdd, busy, error }) {
  const [repositoryUrl, setRepositoryUrl] = useState('')
  const [project, setProject] = useState({
    name: '',
    description: '',
    url: '',
    demoUrl: '',
    language: '',
    topics: '',
  })
  const [importing, setImporting] = useState(false)
  const [importError, setImportError] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [imageError, setImageError] = useState('')
  const [uploadingImage, setUploadingImage] = useState(false)

  async function importRepository(event) {
    event.preventDefault()
    setImportError('')

    let parsedUrl
    try {
      parsedUrl = new URL(repositoryUrl)
    } catch {
      setImportError('Enter a valid public GitHub repository URL.')
      return
    }

    const pathParts = parsedUrl.pathname.split('/').filter(Boolean)
    if (parsedUrl.hostname !== 'github.com' || pathParts.length < 2) {
      setImportError('Use a repository URL in the format https://github.com/owner/repository.')
      return
    }

    setImporting(true)
    try {
      const repositoryName = pathParts[1].replace(/\.git$/i, '')
      const response = await fetch(`https://api.github.com/repos/${encodeURIComponent(pathParts[0])}/${encodeURIComponent(repositoryName)}`)
      if (!response.ok) {
        throw new Error(response.status === 404 ? 'That public repository could not be found.' : `GitHub returned an error (${response.status}).`)
      }

      const repository = await response.json()
      setProject({
        name: repository.name,
        description: repository.description ?? '',
        url: repository.html_url,
        demoUrl: repository.homepage ?? '',
        language: repository.language ?? '',
        topics: Array.isArray(repository.topics) ? repository.topics.join(', ') : '',
      })
    } catch (requestError) {
      setImportError(requestError.message || 'Could not import that repository.')
    } finally {
      setImporting(false)
    }
  }

  async function addProject(event) {
    event.preventDefault()
    const id = project.url.match(/github\.com\/([^/]+\/[^/]+)/i)?.[1]?.toLowerCase() ?? crypto.randomUUID()
    setImageError('')
    setUploadingImage(Boolean(imageFile))

    try {
      const image = imageFile ? await uploadPortfolioImage(imageFile, 'projects') : {}
      const result = await onAdd({
        ...project,
        ...image,
        id,
        topics: project.topics.split(',').map((topic) => topic.trim()).filter(Boolean),
        stars: null,
      })

      if (result) {
        setProject({ name: '', description: '', url: '', demoUrl: '', language: '', topics: '' })
        setRepositoryUrl('')
        setImageFile(null)
      } else if (image.imagePath) {
        await removePortfolioImage(image.imagePath)
      }
    } catch (uploadError) {
      setImageError(uploadError.message || 'Could not add project image.')
    } finally {
      setUploadingImage(false)
    }
  }

  return (
    <div className="admin-project-add">
      <h3>Add a featured project</h3>
      <form className="admin-import-form" onSubmit={importRepository}>
        <label htmlFor="github-repository">Import from GitHub</label>
        <div className="admin-inline-fields">
          <input id="github-repository" type="url" placeholder="https://github.com/owner/repository" value={repositoryUrl} onChange={(event) => setRepositoryUrl(event.target.value)} required />
          <button className="admin-secondary-button" type="submit" disabled={importing}>{importing ? 'Importing…' : 'Import details'}</button>
        </div>
        {importError && <p className="admin-message is-error" role="alert">{importError}</p>}
      </form>
      <form className="admin-edit-form" onSubmit={addProject}>
        <div className="admin-form-grid">
          <label>Project name<input value={project.name} onChange={(event) => setProject({ ...project, name: event.target.value })} required /></label>
          <label>Language / category<input value={project.language} onChange={(event) => setProject({ ...project, language: event.target.value })} /></label>
          <label>Repository URL<input type="url" value={project.url} onChange={(event) => setProject({ ...project, url: event.target.value })} /></label>
          <label>Live demo URL<input type="url" value={project.demoUrl} onChange={(event) => setProject({ ...project, demoUrl: event.target.value })} /></label>
          <label className="admin-field-wide">Description<textarea rows="2" value={project.description} onChange={(event) => setProject({ ...project, description: event.target.value })} /></label>
          <label className="admin-field-wide">Technologies (comma separated)<input value={project.topics} onChange={(event) => setProject({ ...project, topics: event.target.value })} /></label>
          <label className="admin-field-wide">Project image<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={(event) => setImageFile(event.target.files?.[0] ?? null)} /></label>
        </div>
        {error && <p className="admin-message is-error" role="alert">{error}</p>}
        {imageFile && <p className="admin-upload-filename">Selected: {imageFile.name}</p>}
        {imageError && <p className="admin-message is-error" role="alert">{imageError}</p>}
        <button className="admin-primary-button" type="submit" disabled={busy || uploadingImage || !project.name.trim()}>{uploadingImage ? 'Uploading…' : busy ? 'Saving…' : 'Add featured project'}</button>
      </form>
    </div>
  )
}

function BlogPostForm({ post, onSave, onCancel, busy, error }) {
  const [form, setForm] = useState(() => post ?? {
    title: '',
    excerpt: '',
    body: '',
    datePublished: new Date().toISOString().slice(0, 10),
    published: false,
    imageUrl: '',
    imagePath: '',
  })
  const [imageFile, setImageFile] = useState(null)
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)

  function updateField(event) {
    const { name, value, checked, type } = event.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  async function submitPost(event) {
    event.preventDefault()
    setFormError('')
    setSaving(true)

    try {
      const image = imageFile ? await uploadPortfolioImage(imageFile, 'blog') : {}
      const saved = await onSave({
        ...form,
        ...image,
        id: form.id ?? crypto.randomUUID(),
      })
      if (!saved && image.imagePath) {
        await removePortfolioImage(image.imagePath)
        setFormError('The image uploaded, but the post could not be saved.')
      }
    } catch (saveError) {
      setFormError(saveError.message || 'Could not save this post.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="admin-edit-form admin-blog-form" onSubmit={submitPost}>
      <div className="admin-form-grid">
        <label className="admin-field-wide">Post title<input name="title" value={form.title} onChange={updateField} required /></label>
        <label>Publication date<input name="datePublished" type="date" value={form.datePublished} onChange={updateField} required /></label>
        <label className="admin-publish-toggle"><input name="published" type="checkbox" checked={form.published} onChange={updateField} /> Publish on the website</label>
        <label className="admin-field-wide">Short introduction<textarea name="excerpt" rows="2" value={form.excerpt} onChange={updateField} /></label>
        <label className="admin-field-wide">Post content<textarea name="body" rows="8" value={form.body} onChange={updateField} required /></label>
        <div className="admin-field-wide admin-blog-image">
          <span className="admin-field-label">Cover image (optional)</span>
          {(imageFile || form.imageUrl) && (
            form.imageUrl && <img className="admin-image-preview admin-blog-image-preview" src={form.imageUrl} alt="Post cover preview" />
          )}
          <label className="admin-image-picker">
            <span>{imageFile ? imageFile.name : 'Choose cover image'}</span>
            <input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={(event) => setImageFile(event.target.files?.[0] ?? null)} />
          </label>
          {form.imageUrl && <button className="admin-remove-image" type="button" onClick={() => setForm({ ...form, imageUrl: '', imagePath: '' })}>Remove current cover</button>}
          <small>JPG, PNG, WebP, GIF, or AVIF · max 5 MB</small>
        </div>
      </div>
      {(error || formError) && <p className="admin-message is-error" role="alert">{formError || error}</p>}
      <div className="admin-form-actions">
        <button className="admin-primary-button" type="submit" disabled={busy || saving}>{saving || busy ? 'Saving…' : post ? 'Save post' : 'Create post'}</button>
        <button className="admin-secondary-button" type="button" onClick={onCancel} disabled={saving}>Cancel</button>
      </div>
    </form>
  )
}

function AdminDashboard({ user, onSignOut, content, onSave, saveState }) {
  const [activeSection, setActiveSection] = useState('Overview')
  const [draft, setDraft] = useState(content)
  const [newSkill, setNewSkill] = useState('')
  const [editingPost, setEditingPost] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function saveDraft(nextDraft = draft) {
    setError('')
    setBusy(true)
    try {
      await onSave(nextDraft)
      return true
    } catch (saveError) {
      setError(saveError.message || 'Could not save your changes.')
      return false
    } finally {
      setBusy(false)
    }
  }

  async function removeProject(index) {
    const project = draft.projects[index]
    const nextDraft = { ...draft, projects: draft.projects.filter((_, projectIndex) => projectIndex !== index) }
    setDraft(nextDraft)
    if (await saveDraft(nextDraft) && project.imagePath) {
      try {
        await removePortfolioImage(project.imagePath)
      } catch (cleanupError) {
        setError(`Project removed, but its image could not be deleted: ${cleanupError.message}`)
      }
    }
  }

  async function addProject(project) {
    const nextDraft = { ...draft, projects: [...draft.projects, project] }
    setDraft(nextDraft)
    return saveDraft(nextDraft)
  }

  async function updateProjectImage(index, file) {
    const project = draft.projects[index]
    const image = await uploadPortfolioImage(file, 'projects')
    const nextDraft = {
      ...draft,
      projects: draft.projects.map((item, projectIndex) => projectIndex === index ? { ...item, ...image } : item),
    }
    setDraft(nextDraft)
    if (!await saveDraft(nextDraft)) {
      await removePortfolioImage(image.imagePath)
      throw new Error('The image uploaded, but the project changes could not be saved.')
    }

    if (project.imagePath) {
      try {
        await removePortfolioImage(project.imagePath)
      } catch (cleanupError) {
        setError(`Project image updated, but the previous image could not be deleted: ${cleanupError.message}`)
      }
    }
  }

  async function saveBlogPost(post) {
    const previousPost = draft.blog.find((item) => item.id === post.id)
    const nextBlog = previousPost
      ? draft.blog.map((item) => item.id === post.id ? post : item)
      : [post, ...draft.blog]
    const nextDraft = { ...draft, blog: nextBlog }
    setDraft(nextDraft)
    const saved = await saveDraft(nextDraft)

    if (saved && previousPost?.imagePath && previousPost.imagePath !== post.imagePath) {
      try {
        await removePortfolioImage(previousPost.imagePath)
      } catch (cleanupError) {
        setError(`Post saved, but the previous cover image could not be deleted: ${cleanupError.message}`)
      }
    }

    if (saved) {
      setEditingPost(null)
    }

    return saved
  }

  async function toggleBlogPost(post) {
    const nextDraft = {
      ...draft,
      blog: draft.blog.map((item) => item.id === post.id ? { ...item, published: !item.published } : item),
    }
    setDraft(nextDraft)
    await saveDraft(nextDraft)
  }

  async function removeBlogPost(post) {
    const nextDraft = { ...draft, blog: draft.blog.filter((item) => item.id !== post.id) }
    setDraft(nextDraft)
    if (await saveDraft(nextDraft) && post.imagePath) {
      try {
        await removePortfolioImage(post.imagePath)
      } catch (cleanupError) {
        setError(`Post removed, but its cover image could not be deleted: ${cleanupError.message}`)
      }
    }
  }

  async function addSkill(event) {
    event.preventDefault()
    const name = newSkill.trim()
    if (!name || draft.skills.some((skill) => skill.toLowerCase() === name.toLowerCase())) {
      return
    }

    const nextDraft = { ...draft, skills: [...draft.skills, name] }
    setDraft(nextDraft)
    setNewSkill('')
    await saveDraft(nextDraft)
  }

  async function removeSkill(index) {
    const nextDraft = { ...draft, skills: draft.skills.filter((_, skillIndex) => skillIndex !== index) }
    setDraft(nextDraft)
    await saveDraft(nextDraft)
  }

  function updateField(event) {
    setDraft({ ...draft, [event.target.name]: event.target.value })
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/"><span className="brand-mark">&lt;/&gt;</span> CodeWithGhost</a>
        <span className="admin-sidebar-label">WORKSPACE</span>
        <nav aria-label="Admin sections">
          {sections.map((section, index) => (
            <button className={activeSection === section ? 'is-selected' : ''} type="button" key={section} onClick={() => setActiveSection(section)}>
              <span className="admin-nav-icon">{['◈', '✎', '▧', '▤', '✳'][index]}</span>{section}
            </button>
          ))}
        </nav>
        <a className="admin-sidebar-site" href="/">↗ View live site</a>
      </aside>
      <main className="admin-main">
        <header className="admin-topbar">
          <div><span className="admin-eyebrow">PORTFOLIO / {activeSection.toUpperCase()}</span><h1>{activeSection === 'Overview' ? 'Dashboard' : activeSection}</h1></div>
          <div className="admin-account"><span>{user.email}</span><button className="admin-secondary-button" type="button" onClick={onSignOut}>Sign out</button></div>
        </header>
        <div className="admin-content">
          {saveState === 'saved' && <p className="admin-message is-success" role="status">Changes saved and published.</p>}
          {error && <p className="admin-message is-error" role="alert">{error}</p>}
          {activeSection === 'Overview' && (
            <>
              <div className="admin-welcome"><div><span className="admin-eyebrow">YOUR PORTFOLIO, AT A GLANCE</span><h2>Make it yours.</h2><p>Update your site content, showcase projects from GitHub, and keep your skills current.</p></div><span className="admin-welcome-mark">✳</span></div>
              <div className="admin-stat-grid">
                <article><span>FEATURED PROJECTS</span><strong>{draft.projects.length.toString().padStart(2, '0')}</strong><button type="button" onClick={() => setActiveSection('Projects')}>Manage projects ↗</button></article>
                <article><span>BLOG POSTS</span><strong>{draft.blog.length.toString().padStart(2, '0')}</strong><button type="button" onClick={() => setActiveSection('Blog')}>Manage posts ↗</button></article>
                <article><span>SKILLS</span><strong>{draft.skills.length.toString().padStart(2, '0')}</strong><button type="button" onClick={() => setActiveSection('Skills')}>Manage skills ↗</button></article>
                <article><span>CONTENT STATUS</span><strong className="admin-live-status">Live</strong><small>Connected to Supabase</small></article>
              </div>
              <section className="admin-panel admin-quick-actions"><div><span className="admin-eyebrow">QUICK ACTIONS</span><h3>What would you like to update?</h3></div><button type="button" onClick={() => setActiveSection('Projects')}>＋ Add a project</button><button type="button" onClick={() => setActiveSection('Blog')}>＋ Write a post</button><button type="button" onClick={() => setActiveSection('Skills')}>＋ Add a skill</button><button type="button" onClick={() => setActiveSection('Site content')}>✎ Edit site content</button></section>
            </>
          )}
          {activeSection === 'Site content' && (
            <section className="admin-panel">
              <div className="admin-panel-heading"><div><span className="admin-eyebrow">MAKE IT SOUND LIKE YOU</span><h2>Site content</h2><p>Edit the main text visitors see on your portfolio.</p></div></div>
              <form className="admin-edit-form" onSubmit={(event) => { event.preventDefault(); saveDraft() }}>
                <div className="admin-form-grid">
                  <label>Site name<input name="siteName" value={draft.siteName} onChange={updateField} required /></label>
                  <label>Name in introduction<input name="heroName" value={draft.heroName} onChange={updateField} required /></label>
                  <label className="admin-field-wide">Homepage headline<input name="heroHeadline" value={draft.heroHeadline} onChange={updateField} required /></label>
                  <label className="admin-field-wide">Homepage introduction<textarea name="heroDescription" rows="3" value={draft.heroDescription} onChange={updateField} required /></label>
                  <label className="admin-field-wide">About heading<input name="aboutHeading" value={draft.aboutHeading} onChange={updateField} required /></label>
                  <label className="admin-field-wide">About paragraph<textarea name="aboutDescription" rows="3" value={draft.aboutDescription} onChange={updateField} required /></label>
                  <label>Contact email<input name="contactEmail" type="email" value={draft.contactEmail} onChange={updateField} required /></label>
                </div>
                <button className="admin-primary-button" type="submit" disabled={busy}>{busy ? 'Publishing…' : 'Save and publish'}</button>
              </form>
            </section>
          )}
          {activeSection === 'Projects' && (
            <section className="admin-panel">
              <div className="admin-panel-heading"><div><span className="admin-eyebrow">YOUR WORK, OUT IN THE WORLD</span><h2>Featured projects <span className="admin-count">{draft.projects.length}</span></h2><p>Import any public GitHub repository, then edit its details before adding it.</p></div></div>
              <div className="admin-project-list">
                {draft.projects.map((project, index) => (
                  <article className="admin-project-row" key={`${project.id}-${index}`}>
                    <span className="admin-project-number">{(index + 1).toString().padStart(2, '0')}</span>
                    <div className="admin-project-details"><strong>{project.name}</strong><span>{project.language || project.url || 'Portfolio project'}</span><p>{project.description}</p></div>
                    <ImageUploadField imageUrl={project.imageUrl} onUpload={(file) => updateProjectImage(index, file)} disabled={busy} label="Add image" />
                    <div className="admin-project-actions">{project.url && <a href={project.url} target="_blank" rel="noreferrer">GitHub ↗</a>}<button type="button" onClick={() => removeProject(index)} aria-label={`Remove ${project.name}`}>Remove</button></div>
                  </article>
                ))}
                {draft.projects.length === 0 && <p className="admin-empty">No featured projects yet. Add one using a GitHub URL below.</p>}
              </div>
              <ProjectForm onAdd={addProject} busy={busy} error={error} />
            </section>
          )}
          {activeSection === 'Blog' && (
            <section className="admin-panel">
              <div className="admin-panel-heading admin-blog-heading">
                <div><span className="admin-eyebrow">WRITE, EDIT, PUBLISH</span><h2>Blog <span className="admin-count">{draft.blog.length}</span></h2><p>Create posts for the new public blog section. Drafts stay private until published.</p></div>
                <button className="admin-primary-button" type="button" onClick={() => setEditingPost('new')} disabled={busy}>＋ New post</button>
              </div>
              {editingPost && (
                <BlogPostForm
                  key={editingPost === 'new' ? 'new-post' : editingPost.id}
                  post={editingPost === 'new' ? null : editingPost}
                  onSave={saveBlogPost}
                  onCancel={() => setEditingPost(null)}
                  busy={busy}
                  error={error}
                />
              )}
              <div className="admin-blog-list">
                {draft.blog.map((post) => (
                  <article className="admin-blog-row" key={post.id}>
                    {post.imageUrl
                      ? <img className="admin-blog-thumbnail" src={post.imageUrl} alt="" />
                      : <span className="admin-blog-thumbnail admin-blog-thumbnail-empty">✎</span>}
                    <div className="admin-blog-details">
                      <strong>{post.title}</strong>
                      <span className={post.published ? 'admin-post-status is-published' : 'admin-post-status'}>{post.published ? 'Published' : 'Draft'}</span>
                      <p>{post.excerpt || post.body}</p>
                    </div>
                    <div className="admin-project-actions">
                      <button type="button" onClick={() => setEditingPost(post)}>Edit</button>
                      <button type="button" onClick={() => toggleBlogPost(post)} disabled={busy}>{post.published ? 'Unpublish' : 'Publish'}</button>
                      <button type="button" onClick={() => removeBlogPost(post)} disabled={busy}>Delete</button>
                    </div>
                  </article>
                ))}
                {draft.blog.length === 0 && !editingPost && <p className="admin-empty">No posts yet. Start writing your first blog post.</p>}
              </div>
            </section>
          )}
          {activeSection === 'Skills' && (
            <section className="admin-panel">
              <div className="admin-panel-heading"><div><span className="admin-eyebrow">YOUR TOOLKIT</span><h2>Skills <span className="admin-count">{draft.skills.length}</span></h2><p>Add or remove skills shown in the portfolio.</p></div></div>
              <div className="admin-skill-list">{draft.skills.map((skill, index) => <div className="admin-skill-row" key={`${skill}-${index}`}><span className="admin-skill-icon">{skill.slice(0, 2).toUpperCase()}</span><span>{skill}</span><button type="button" onClick={() => removeSkill(index)} aria-label={`Remove ${skill}`}>Remove</button></div>)}</div>
              <form className="admin-skill-form" onSubmit={addSkill}><label htmlFor="new-skill">Add a skill</label><div className="admin-inline-fields"><input id="new-skill" value={newSkill} onChange={(event) => setNewSkill(event.target.value)} placeholder="e.g. TypeScript" required /><button className="admin-primary-button" type="submit" disabled={busy}>Add skill</button></div></form>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

export default function AdminPage({ content, onSave, saveState }) {
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured)
  const [authError, setAuthError] = useState('')

  useEffect(() => {
    if (!supabase) {
      return undefined
    }

    let active = true
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return
      if (error) setAuthError(error.message)
      const sessionUser = data.session?.user ?? null
      setUser(sessionUser)
      setAuthLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) {
        setUser(session?.user ?? null)
        setAuthError('')
      }
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  async function signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) setAuthError(error.message)
  }

  if (!isSupabaseConfigured) return <SetupRequired />
  if (authLoading) return <main className="admin-login"><p>Checking admin access…</p></main>
  if (authError) return <main className="admin-login"><p className="admin-message is-error" role="alert">{authError}</p><a className="admin-back-link" href="/">← Back to portfolio</a></main>
  if (!user) return <AdminSignIn />
  if (!isAdmin(user)) {
    return (
      <main className="admin-login">
        <div className="admin-login-card">
          <span className="admin-eyebrow">ACCESS RESTRICTED</span><h1>Not an administrator.</h1>
          <p>This account does not have the trusted admin role. Set <code>app_metadata.role</code> to <code>admin</code> for this user in the Supabase dashboard.</p>
          <button className="admin-secondary-button" type="button" onClick={signOut}>Sign out</button>
        </div>
      </main>
    )
  }

  return <AdminDashboard user={user} onSignOut={signOut} content={mergeContent(content ?? defaultContent)} onSave={onSave} saveState={saveState} />
}
